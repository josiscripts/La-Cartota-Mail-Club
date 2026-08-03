import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatEUR, type Issue } from "@/lib/issues";
import { useCart } from "@/lib/cart";

export function IssueCard({ issue }: { issue: Issue }) {
  const { add } = useCart();

  function anadir() {
    add({
      slug: issue.slug,
      titulo: issue.titulo,
      numero: issue.numero,
      precio: issue.precio,
      portada: issue.portada,
    });
    toast.success(`Nº ${issue.numero} «${issue.titulo}» añadido al carrito`, {
      description: "Compra única de un número suelto.",
    });
  }

  return (
    <article className="paper-card group flex flex-col overflow-hidden rounded-sm">
      <button
        type="button"
        onClick={issue.agotado ? undefined : anadir}
        disabled={issue.agotado}
        aria-label={`Añadir el número ${issue.numero} al carrito`}
        className="relative block overflow-hidden disabled:cursor-not-allowed"
      >
        <img
          src={issue.portada}
          alt={`Portada del número ${issue.numero} de La Cartota: ${issue.titulo}`}
          loading="lazy"
          width={800}
          height={1008}
          className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 -rotate-6 border-2 border-dashed border-stamp/70 bg-paper/90 px-2 py-1 text-xs font-bold text-stamp sticker">
          Nº {issue.numero}
        </span>
        {issue.estado === "actual" && (
          <span className="absolute right-3 top-3 rotate-3 bg-magenta px-2 py-1 text-xs font-bold text-primary-foreground sticker">
            Número del mes
          </span>
        )}
        {issue.agotado && (
          <span className="absolute inset-x-3 bottom-3 bg-ink/85 px-2 py-1 text-center text-xs font-bold text-ink-foreground">
            Agotado
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="hand text-lg text-magenta">
            {issue.mes} {issue.anio}
          </p>
          <h3 className="text-2xl text-wine">{issue.titulo}</h3>
        </div>
        <p className="text-sm text-muted-foreground">{issue.resumen}</p>
        <p className="mt-auto font-display text-xl text-ink">{formatEUR(issue.precio)}</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={anadir} disabled={issue.agotado}>
            {issue.agotado ? "Agotado" : "Añadir al carrito"}
          </Button>
          <Button asChild variant="outline">
            <Link to="/ediciones/$slug" params={{ slug: issue.slug }}>
              Ver detalle
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}