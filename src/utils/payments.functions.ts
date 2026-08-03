import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  type StripeEnv,
  createStripeClient,
  getStripeErrorMessage,
} from "@/lib/stripe.server";
import { resolveOrCreateCustomer, getSessionUser } from "@/lib/payments.server";

type CheckoutItem = { priceId: string; quantity: number };

type CheckoutSessionResult = { clientSecret: string } | { error: string };

type PortalResult = { url: string } | { error: string };

export const createCheckoutSession = createServerFn({ method: "POST" })
  .inputValidator(
    (data: {
      items: CheckoutItem[];
      returnUrl: string;
      environment: StripeEnv;
      customerEmail?: string;
    }) => {
      if (!Array.isArray(data.items) || data.items.length === 0) {
        throw new Error("El carrito está vacío");
      }
      for (const item of data.items) {
        if (!/^[a-zA-Z0-9_-]+$/.test(item.priceId)) throw new Error("Producto no válido");
        if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10) {
          throw new Error("Cantidad no válida");
        }
      }
      return data;
    },
  )
  .handler(async ({ data }): Promise<CheckoutSessionResult> => {
    try {
      const stripe = createStripeClient(data.environment);
      const user = await getSessionUser();

      const lineItems: { price: string; quantity: number }[] = [];
      let isRecurring = false;
      let description: string | undefined;

      for (const item of data.items) {
        const prices = await stripe.prices.list({ lookup_keys: [item.priceId] });
        const price = prices.data[0];
        if (!price) throw new Error("Producto no encontrado");
        if (price.type === "recurring") isRecurring = true;
        lineItems.push({ price: price.id, quantity: item.quantity });

        if (!isRecurring && !description) {
          const productId = typeof price.product === "string" ? price.product : price.product.id;
          const product = await stripe.products.retrieve(productId);
          description = product.name;
        }
      }

      if (isRecurring && lineItems.length > 1) {
        throw new Error("La suscripción se compra por separado de los números sueltos");
      }

      const email = user?.email ?? data.customerEmail;
      const customerId =
        user || email
          ? await resolveOrCreateCustomer(stripe, {
              ...(email ? { email } : {}),
              ...(user ? { userId: user.id } : {}),
            })
          : undefined;

      const session = await stripe.checkout.sessions.create({
        line_items: lineItems,
        mode: isRecurring ? "subscription" : "payment",
        ui_mode: "embedded_page",
        return_url: data.returnUrl,
        automatic_tax: { enabled: true },
        shipping_address_collection: { allowed_countries: ["ES"] },
        ...(customerId
          ? { customer: customerId }
          : email
            ? { customer_email: email }
            : {}),
        ...(user && {
          metadata: { userId: user.id },
          ...(isRecurring && { subscription_data: { metadata: { userId: user.id } } }),
        }),
        ...(!isRecurring && description && { payment_intent_data: { description } }),
      });

      return { clientSecret: session.client_secret ?? "" };
    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });

/** Abre el portal de cliente de Stripe para gestionar o cancelar la suscripción. */
export const createPortalSession = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { returnUrl: string; environment: StripeEnv }) => data)
  .handler(async ({ data, context }): Promise<PortalResult> => {
    try {
      const stripe = createStripeClient(data.environment);
      const { data: userData } = await context.supabase.auth.getUser();
      const customerId = await resolveOrCreateCustomer(stripe, {
        userId: context.userId,
        ...(userData.user?.email ? { email: userData.user.email } : {}),
      });
      const portal = await stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: data.returnUrl,
      });
      return { url: portal.url };
    } catch (error) {
      return { error: getStripeErrorMessage(error) };
    }
  });

/** Pedidos y suscripción de la clienta identificada, para el panel "Mis pedidos". */
export const getMisPedidos = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;

    const [ordersRes, subsRes] = await Promise.all([
      supabase
        .from("orders")
        .select("id, total, currency, status, created_at, envio, order_items(titulo, cantidad, precio)")
        .eq("user_id", userId)
        .order("created_at", { ascending: false }),
      supabase
        .from("subscriptions")
        .select("status, current_period_end, cancel_at_period_end, created_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(1),
    ]);

    return {
      orders: ordersRes.data ?? [],
      subscription: subsRes.data?.[0] ?? null,
    };
  });