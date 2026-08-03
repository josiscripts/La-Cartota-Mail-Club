import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Mail, Scissors, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IssueCard } from "@/components/site/IssueCard";
import { ISSUES, SUSCRIPCION, formatEUR } from "@/lib/issues";
import { iniciarSuscripcion } from "@/lib/checkout";
import hero from "@/assets/hero-collage.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "La Cartota — fanzine artesanal en tu buzón cada mes" },
      {
        name: "description",
        content:
          "Suscríbete a La Cartota mensual o compra números sueltos: fanzine hecho a mano, stickers y cartas enviadas por correo desde el Estudio Rain.",
      },
      { property: "og:title", content: "La Cartota — fanzine artesanal en tu buzón cada mes" },
      {
        property: "og:description",
        content: "Suscripción mensual y números sueltos de un fanzine hecho a mano.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const actual = (ISSUES.find((i) => i.estado === "actual") ?? ISSUES[0]) as (typeof ISSUES)[number];
  const pasadas = ISSUES.filter((i) => i.estado === "pasada").slice(0, 3);

  return (
    <div>
      {/* Hero collage */}
      <section className="relative overflow-hidden border-b border-ink/15">
        <img
          src={hero}
          alt="Collage de cartas, sellos y stickers hechos a mano"
          width={1600}
          height={912}
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
          <div>
            <p className="hand text-3xl text-magenta">un ratito para ti, cada mes</p>
            <h1 className="mt-2 text-5xl leading-tight text-wine sm:text-6xl">
              La Cartota llega a tu buzón
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink">
              Un fanzine artesanal con stickers, sellos y una carta escrita a mano. Nada de PDFs:
              papel de verdad, cortado y pegado en el Estudio Rain.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={iniciarSuscripcion} className="text-base">
                Suscríbete a La Cartota mensual · {formatEUR(SUSCRIPCION.precio)}/mes
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/ediciones">Ver ediciones sueltas</Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link to="/estudio-rain" hash="contacto">
                  <Mail className="mr-1 h-4 w-4" /> Escríbeme
                </Link>
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-3 text-sm">
              {SUSCRIPCION.ventajas.map((v) => (
                <li
                  key={v}
                  className="-rotate-1 border border-ink/20 bg-paper/90 px-3 py-1 text-ink sticker odd:rotate-1"
                >
                  {v}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -left-4 top-6 -rotate-6 bg-blush px-3 py-1 font-display text-sm text-wine sticker">
              recién salido del horno
            </div>
            <img
              src={actual.portada}
              alt={`Portada del número ${actual.numero}: ${actual.titulo}`}
              width={800}
              height={1008}
              className="deckle rotate-2 border border-ink/20 shadow-[var(--shadow-paper)]"
            />
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl text-wine">Dos formas de tenerla</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="paper-card rounded-sm bg-wine p-7 text-wine-foreground">
            <p className="hand text-2xl text-blush">la favorita</p>
            <h3 className="mt-1 text-3xl text-wine-foreground">Suscripción mensual</h3>
            <p className="mt-3 text-wine-foreground/85">{SUSCRIPCION.descripcion}</p>
            <p className="mt-5 font-display text-4xl">
              {formatEUR(SUSCRIPCION.precio)}
              <span className="text-base">/mes</span>
            </p>
            <Button
              onClick={iniciarSuscripcion}
              size="lg"
              className="mt-6 bg-paper text-wine hover:bg-blush"
            >
              Suscribirme ahora
            </Button>
            <p className="mt-3 text-xs text-wine-foreground/70">
              Cobro automático cada mes. Cancela o pausa cuando quieras.
            </p>
          </div>

          <div className="paper-card rounded-sm p-7">
            <p className="hand text-2xl text-magenta">¿llegas tarde?</p>
            <h3 className="mt-1 text-3xl text-wine">Números sueltos</h3>
            <p className="mt-3 text-muted-foreground">
              Compra solo el ejemplar que te falta, sin compromiso ni renovación. Un pago único y a
              tu buzón.
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-ink">
              <li className="flex gap-2">
                <Scissors className="h-4 w-4 text-magenta" /> Ediciones anteriores mientras haya
                stock
              </li>
              <li className="flex gap-2">
                <Sparkles className="h-4 w-4 text-magenta" /> Mismo mimo, mismo papel
              </li>
              <li className="flex gap-2">
                <Heart className="h-4 w-4 text-magenta" /> Ideal para regalar
              </li>
            </ul>
            <Button asChild size="lg" variant="outline" className="mt-6">
              <Link to="/ediciones">Ver el catálogo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Últimos números */}
      <section className="mx-auto max-w-6xl px-4 pb-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl text-wine">Números anteriores</h2>
          <Link to="/ediciones" className="text-sm text-magenta underline">
            Ver todos
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pasadas.map((issue) => (
            <IssueCard key={issue.slug} issue={issue} />
          ))}
        </div>
      </section>
    </div>
  );
}
