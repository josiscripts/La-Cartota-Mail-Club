import { createClient } from "@supabase/supabase-js";
import { type StripeEnv, createStripeClient } from "@/lib/stripe.server";

function admin() {
  return createClient(
    process.env["SUPABASE_URL"]!,
    process.env["SUPABASE_SERVICE_ROLE_KEY"]!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}

function isoFromUnix(seconds: number | null | undefined): string | null {
  return seconds ? new Date(seconds * 1000).toISOString() : null;
}

async function userIdFromEvent(
  stripe: ReturnType<typeof createStripeClient>,
  object: any,
): Promise<string | null> {
  const direct = object?.metadata?.userId;
  if (direct) return direct;
  const customerId = typeof object?.customer === "string" ? object.customer : object?.customer?.id;
  if (!customerId) return null;
  try {
    const customer = await stripe.customers.retrieve(customerId);
    if ("metadata" in customer) return (customer.metadata?.["userId"] as string) ?? null;
  } catch {
    return null;
  }
  return null;
}

/** Guarda el pedido único (números sueltos) con sus líneas y dirección de envío. */
async function guardarPedido(
  stripe: ReturnType<typeof createStripeClient>,
  session: any,
  env: StripeEnv,
) {
  const db = admin();
  const userId = await userIdFromEvent(stripe, session);
  const customerId =
    typeof session.customer === "string" ? session.customer : session.customer?.id ?? null;
  const envio = session.collected_information?.shipping_details ?? session.shipping_details ?? null;

  const { data: order, error } = await db
    .from("orders")
    .upsert(
      {
        user_id: userId,
        stripe_session_id: session.id,
        stripe_customer_id: customerId,
        email: session.customer_details?.email ?? null,
        nombre: envio?.name ?? session.customer_details?.name ?? null,
        envio,
        total: (session.amount_total ?? 0) / 100,
        currency: session.currency ?? "eur",
        status: "pagado",
        environment: env,
      },
      { onConflict: "stripe_session_id" },
    )
    .select("id")
    .single();

  if (error || !order) {
    console.error("[payments] no se pudo guardar el pedido", error);
    return;
  }

  const lineItems = await stripe.checkout.sessions.listLineItems(session.id, { limit: 20 });
  await db.from("order_items").delete().eq("order_id", order.id);
  await db.from("order_items").insert(
    lineItems.data.map((line) => ({
      order_id: order.id,
      price_id: line.price?.lookup_key ?? line.price?.id ?? null,
      titulo: line.description ?? "Edición de La Cartota",
      cantidad: line.quantity ?? 1,
      precio: (line.amount_total ?? 0) / 100,
    })),
  );
}

/** Crea o actualiza la suscripción mensual. Al cancelar se mantiene activa hasta fin de periodo. */
async function guardarSuscripcion(
  stripe: ReturnType<typeof createStripeClient>,
  subscription: any,
  env: StripeEnv,
  canceled = false,
) {
  const db = admin();
  const userId = await userIdFromEvent(stripe, subscription);
  const item = subscription.items?.data?.[0];
  const priceId = item?.price?.lookup_key ?? item?.price?.metadata?.lovable_external_id ?? item?.price?.id ?? null;
  const periodStart = item?.current_period_start ?? subscription.current_period_start;
  const periodEnd = item?.current_period_end ?? subscription.current_period_end;
  const customerId =
    typeof subscription.customer === "string" ? subscription.customer : subscription.customer?.id;

  let email: string | null = null;
  if (customerId) {
    try {
      const customer = await stripe.customers.retrieve(customerId);
      if ("email" in customer) email = customer.email ?? null;
    } catch {
      email = null;
    }
  }

  await db.from("subscriptions").upsert(
    {
      user_id: userId,
      stripe_subscription_id: subscription.id,
      stripe_customer_id: customerId,
      email,
      price_id: priceId,
      status: canceled ? "canceled" : subscription.status,
      current_period_start: isoFromUnix(periodStart),
      current_period_end: isoFromUnix(periodEnd),
      cancel_at_period_end: subscription.cancel_at_period_end ?? false,
      environment: env,
    },
    { onConflict: "stripe_subscription_id" },
  );
}

export async function handlePaymentsEvent(
  event: { type: string; data: { object: any } },
  env: StripeEnv,
) {
  const stripe = createStripeClient(env);
  const object = event.data.object;

  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded":
      if (object.mode === "payment" && object.payment_status !== "unpaid") {
        await guardarPedido(stripe, object, env);
      }
      break;
    case "customer.subscription.created":
    case "customer.subscription.updated":
      await guardarSuscripcion(stripe, object, env);
      break;
    case "customer.subscription.deleted":
      await guardarSuscripcion(stripe, object, env, true);
      break;
    default:
      console.log("[payments] evento sin gestionar:", event.type);
  }
}