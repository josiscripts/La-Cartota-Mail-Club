import { useEffect, useState } from "react";
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { getStripe, getStripeEnvironment } from "@/lib/stripe";
import { createCheckoutSession } from "@/utils/payments.functions";
import { SUSCRIPCION_PRICE_ID, type CheckoutItem } from "@/lib/issues";

/** Store mínimo para abrir el checkout desde cualquier botón de la web. */
type CheckoutState = { items: CheckoutItem[]; titulo: string } | null;

let current: CheckoutState = null;
const listeners = new Set<(state: CheckoutState) => void>();

function setCheckout(state: CheckoutState) {
  current = state;
  listeners.forEach((fn) => fn(current));
}

export function iniciarSuscripcion() {
  setCheckout({
    items: [{ priceId: SUSCRIPCION_PRICE_ID, quantity: 1 }],
    titulo: "Suscríbete a La Cartota mensual",
  });
}

export function iniciarCheckoutCarrito(items: CheckoutItem[]) {
  if (!items.length) {
    toast.info("Tu carrito está vacío");
    return;
  }
  setCheckout({ items, titulo: "Pago único de tus ediciones" });
}

export function cerrarCheckout() {
  setCheckout(null);
}

export function CheckoutOverlay() {
  const [state, setState] = useState<CheckoutState>(current);

  useEffect(() => {
    listeners.add(setState);
    return () => {
      listeners.delete(setState);
    };
  }, []);

  return (
    <Dialog open={state !== null} onOpenChange={(open) => !open && cerrarCheckout()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">{state?.titulo}</DialogTitle>
        </DialogHeader>
        {state ? <CheckoutForm items={state.items} /> : null}
      </DialogContent>
    </Dialog>
  );
}

function CheckoutForm({ items }: { items: CheckoutItem[] }) {
  const [error, setError] = useState<string | null>(null);

  const fetchClientSecret = async (): Promise<string> => {
    const result = await createCheckoutSession({
      data: {
        items,
        returnUrl: `${window.location.origin}/gracias?session_id={CHECKOUT_SESSION_ID}`,
        environment: getStripeEnvironment(),
      },
    });
    if ("error" in result) throw new Error(result.error);
    if (!result.clientSecret) throw new Error("No se pudo abrir el pago");
    return result.clientSecret;
  };

  if (error) {
    return <p className="text-sm text-destructive">{error}</p>;
  }

  return (
    <ErrorBoundaryish onError={setError}>
      <EmbeddedCheckoutProvider stripe={getStripe()} options={{ fetchClientSecret }}>
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </ErrorBoundaryish>
  );
}

/** Captura los fallos de configuración de la pasarela sin romper la página. */
function ErrorBoundaryish({
  children,
  onError,
}: {
  children: React.ReactNode;
  onError: (message: string) => void;
}) {
  try {
    return <>{children}</>;
  } catch (e) {
    onError(e instanceof Error ? e.message : "No se pudo abrir el pago");
    return null;
  }
}