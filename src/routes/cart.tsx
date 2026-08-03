import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { formatEUR, getIssue } from "@/lib/issues";
import { iniciarCheckoutCarrito } from "@/lib/checkout";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Carrito — La Cartota" },
      {
        name: "description",
        content: "Revisa los números sueltos de La Cartota que has añadido y finaliza tu compra.",
      },
      { property: "og:title", content: "Carrito — La Cartota" },
      { property: "og:description", content: "Revisa tu pedido y finaliza la compra." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Carrito,
});

function Carrito() {
  const { lines, total, setQty, remove, hydrated } = useCart();

  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <h1 className="text-4xl text-wine">Tu carrito</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        ¿Tienes una cuenta?{" "}
        <Link to="/auth" className="text-magenta underline">
          Inicia sesión
        </Link>{" "}
        para rellenar tus datos más rápido.
      </p>

      {!hydrated ? (
        <p className="mt-10 text-muted-foreground">Cargando…</p>
      ) : lines.length === 0 ? (
        <div className="paper-card mt-10 rounded-sm p-10 text-center">
          <p className="hand text-3xl text-magenta">todavía vacío…</p>
          <p className="mt-2 text-ink">Aún no has añadido ningún número.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link to="/ediciones">Seguir comprando</Link>
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.6fr]">
          <ul className="grid gap-4">
            {lines.map((l) => (
              <li key={l.slug} className="paper-card flex gap-4 rounded-sm p-4">
                <img
                  src={l.portada}
                  alt={`Portada del número ${l.numero}`}
                  loading="lazy"
                  width={800}
                  height={1008}
                  className="h-28 w-22 shrink-0 object-cover"
                />
                <div className="flex flex-1 flex-col">
                  <p className="hand text-lg text-magenta">Nº {l.numero}</p>
                  <h2 className="text-xl text-wine">{l.titulo}</h2>
                  <p className="text-sm text-muted-foreground">Compra única</p>
                  <div className="mt-auto flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Quitar una unidad"
                      onClick={() => setQty(l.slug, l.cantidad - 1)}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-6 text-center">{l.cantidad}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Añadir una unidad"
                      onClick={() => setQty(l.slug, l.cantidad + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Eliminar del carrito"
                      onClick={() => remove(l.slug)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="font-display text-xl text-ink">{formatEUR(l.precio * l.cantidad)}</p>
              </li>
            ))}
          </ul>

          <aside className="paper-card h-fit rounded-sm p-6">
            <h2 className="text-2xl text-wine">Resumen</h2>
            <div className="mt-4 flex justify-between text-sm text-ink">
              <span>Subtotal</span>
              <span>{formatEUR(total)}</span>
            </div>
            <div className="mt-2 flex justify-between text-sm text-muted-foreground">
              <span>Envío</span>
              <span>Gratis ({SITE.envio.zona})</span>
            </div>
            <div className="mt-4 flex justify-between font-display text-2xl text-wine">
              <span>Total</span>
              <span>{formatEUR(total)}</span>
            </div>
            <Button
              size="lg"
              className="mt-6 w-full"
              onClick={() =>
                iniciarCheckoutCarrito(
                  lines.flatMap((l) => {
                    const issue = getIssue(l.slug);
                    return issue ? [{ priceId: issue.priceId, quantity: l.cantidad }] : [];
                  }),
                )
              }
            >
              Pagar con tarjeta o PayPal
            </Button>
            <Button asChild variant="outline" className="mt-3 w-full">
              <Link to="/ediciones">Seguir comprando</Link>
            </Button>
          </aside>
        </div>
      )}
    </div>
  );
}