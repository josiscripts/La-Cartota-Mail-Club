const clientToken = import.meta.env["VITE_PAYMENTS_CLIENT_TOKEN"] as string | undefined;

export function PaymentTestModeBanner() {
  if (!clientToken) {
    return (
      <div className="w-full bg-destructive/10 px-4 py-2 text-center text-sm text-destructive">
        Los pagos reales todavía no están activados en esta web.
      </div>
    );
  }
  if (clientToken.startsWith("pk_test_")) {
    return (
      <div className="w-full border-b border-wine/20 bg-blush/40 px-4 py-2 text-center text-xs text-ink">
        Modo de pruebas: los pagos en la vista previa no cobran dinero real.
      </div>
    );
  }
  return null;
}