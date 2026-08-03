import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { getIssue, formatEUR } from "@/lib/issues";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/ediciones/$slug")({
  loader: ({ params }) => {
    const issue = getIssue(params.slug);
    if (!issue) throw notFound();
    return { issue };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Edición no encontrada — La Cartota" }, { name: "robots", content: "noindex" }],
      };
    }
    const { issue } = loaderData;
    const title = `Nº ${issue.numero} ${issue.titulo} — La Cartota`;
    return {
      meta: [
        { title },
        { name: "description", content: issue.resumen },
        { property: "og:title", content: title },
        { property: "og:description", content: issue.resumen },
      ],
    };
  },
  component: DetalleEdicion,
});

function DetalleEdicion() {
  const { issue } = Route.useLoaderData();
  const { add } = useCart();

  function anadir() {
    add({
      slug: issue.slug,
      titulo: issue.titulo,
      numero: issue.numero,
      precio: issue.precio,
      portada: issue.portada,
    });
    toast.success(`Nº ${issue.numero} añadido al carrito`);
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 lg:grid-cols-2">
      <img
        src={issue.portada}
        alt={`Portada del número ${issue.numero}: ${issue.titulo}`}
        width={800}
        height={1008}
        className="deckle w-full border border-ink/20 shadow-[var(--shadow-paper)]"
      />

      <div>
        <p className="hand text-2xl text-magenta">
          {issue.mes} {issue.anio} · Nº {issue.numero}
        </p>
        <h1 className="mt-1 text-4xl text-wine">{issue.titulo}</h1>
        <p className="mt-4 text-ink">{issue.resumen}</p>

        <h2 className="mt-8 text-xl text-wine">Qué lleva dentro</h2>
        <ul className="mt-3 grid gap-2 text-sm text-ink">
          {issue.incluye.map((x: string) => (
            <li key={x} className="border-b border-ink/10 pb-2">
              · {x}
            </li>
          ))}
        </ul>

        <p className="mt-8 font-display text-3xl text-ink">{formatEUR(issue.precio)}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button size="lg" onClick={anadir} disabled={issue.agotado}>
            {issue.agotado ? "Agotado" : "Añadir al carrito"}
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/ediciones">Seguir comprando</Link>
          </Button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Compra única, sin renovación. Envío gratis a España.
        </p>
      </div>
    </div>
  );
}