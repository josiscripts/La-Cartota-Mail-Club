import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/gracias")({
  head: () => ({
    meta: [
      { title: "¡Gracias! · La Cartota" },
      {
        name: "description",
        content:
          "Tu pedido de La Cartota está confirmado. Pronto recibirás tu fanzine artesanal en el buzón.",
      },
      { property: "og:title", content: "¡Gracias por tu pedido! · La Cartota" },
      {
        property: "og:description",
        content: "Tu fanzine artesanal ya está de camino a tu buzón.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  validateSearch: (search: Record<string, unknown>): { session_id?: string | undefined } => ({
    session_id: typeof search["session_id"] === "string" ? search["session_id"] : undefined,
  }),
  component: Gracias,
});

function Gracias() {
  const { session_id: sessionId } = Route.useSearch();
  const { clear } = useCart();

  useEffect(() => {
    if (sessionId) clear();
  }, [sessionId, clear]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="font-hand text-2xl text-magenta">gracias, de verdad</p>
      <h1 className="mt-2 font-display text-5xl text-wine">Tu Cartota está en camino</h1>
      <p className="mt-6 text-ink">
        {sessionId
          ? "Hemos recibido tu pedido. Te llegará un correo con la confirmación y, en unos días, un sobre escrito a mano."
          : "Si acabas de pagar, revisa tu correo: ahí tienes la confirmación de tu pedido."}
      </p>
      <p className="mt-4 text-sm text-muted-foreground">
        ¿Alguna duda? Escríbeme a{" "}
        <a className="underline" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
        .
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <Link to="/ediciones">Seguir comprando</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link to="/">Volver al inicio</Link>
        </Button>
      </div>
    </div>
  );
}