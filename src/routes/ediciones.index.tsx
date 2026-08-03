import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { IssueCard } from "@/components/site/IssueCard";
import { ISSUES, SUSCRIPCION, formatEUR } from "@/lib/issues";
import { iniciarSuscripcion } from "@/lib/checkout";

export const Route = createFileRoute("/ediciones/")({
  head: () => ({
    meta: [
      { title: "La Cartota Mail Club — suscripción y números sueltos" },
      {
        name: "description",
        content:
          "Catálogo de La Cartota: suscripción mensual automática o compra puntual de ediciones anteriores. Precios en euros.",
      },
      { property: "og:title", content: "La Cartota Mail Club — suscripción y números sueltos" },
      {
        property: "og:description",
        content: "Elige suscripción mensual o compra un número suelto del fanzine.",
      },
    ],
  }),
  component: Ediciones,
});

function Ediciones() {
  const actual = ISSUES.filter((i) => i.estado === "actual");
  const pasadas = ISSUES.filter((i) => i.estado === "pasada");

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <p className="hand text-3xl text-magenta">bienvenida al club</p>
      <h1 className="mt-1 text-4xl text-wine sm:text-5xl">La Cartota Mail Club</h1>
      <p className="mt-4 max-w-2xl text-ink">
        Dos maneras de comprar: una suscripción que se renueva sola cada mes, o el ejemplar suelto
        que te falte. Precios en euros con IVA incluido y envío gratis a España.
      </p>

      {/* Tarjeta de membresía */}
      <section className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="paper-card rounded-sm bg-wine p-8 text-wine-foreground">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="hand text-2xl text-blush">carnet de miembro</p>
              <h2 className="mt-1 text-3xl text-wine-foreground">{SUSCRIPCION.nombre}</h2>
            </div>
            <span className="rotate-3 border-2 border-dashed border-blush/70 px-2 py-1 text-xs font-bold text-blush">
              MENSUAL
            </span>
          </div>
          <p className="mt-4 text-wine-foreground/85">{SUSCRIPCION.descripcion}</p>
          <ul className="mt-5 grid gap-2 text-sm text-wine-foreground/90">
            {SUSCRIPCION.ventajas.map((v) => (
              <li key={v}>· {v}</li>
            ))}
          </ul>
          <p className="mt-6 font-display text-4xl">
            {formatEUR(SUSCRIPCION.precio)}
            <span className="text-base">/mes</span>
          </p>
          <Button
            size="lg"
            onClick={iniciarSuscripcion}
            className="mt-6 bg-paper text-wine hover:bg-blush"
          >
            Suscribirme (cobro automático)
          </Button>
          <p className="mt-3 text-xs text-wine-foreground/70">
            Renovación automática mensual. Gestiona o cancela cuando quieras desde tu cuenta.
          </p>
        </div>

        <div className="grid gap-6">
          {actual.map((issue) => (
            <IssueCard key={issue.slug} issue={issue} />
          ))}
        </div>
      </section>

      {/* Números sueltos */}
      <section className="mt-16">
        <h2 className="text-3xl text-wine">Números sueltos y pasados</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Pago único: al pulsar la portada o el botón, ese ejemplar (y solo ese) se añade al
          carrito.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pasadas.map((issue) => (
            <IssueCard key={issue.slug} issue={issue} />
          ))}
        </div>
      </section>

      <div className="mt-12">
        <Button asChild variant="outline">
          <Link to="/cart">Ir al carrito</Link>
        </Button>
      </div>
    </div>
  );
}