import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PostcardForm } from "@/components/site/PostcardForm";
import { RetroWindow } from "@/components/site/RetroWindow";
import retrato from "@/assets/retrato.jpg";

export const Route = createFileRoute("/sobre-mi")({
  head: () => ({
    meta: [
      { title: "Sobre mí — quién hace La Cartota" },
      {
        name: "description",
        content:
          "Hola, soy la persona detrás de La Cartota y el Estudio Rain: papel, tijeras y cartas hechas a mano. Aquí te cuento cómo empezó todo.",
      },
      { property: "og:title", content: "Sobre mí — quién hace La Cartota" },
      {
        property: "og:description",
        content: "La historia detrás del fanzine artesanal que llega por correo.",
      },
    ],
  }),
  component: SobreMi,
});

function SobreMi() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative">
          <img
            src={retrato}
            alt="Retrato ilustrado de la creadora de La Cartota rodeada de cartas y stickers"
            loading="lazy"
            width={816}
            height={816}
            className="deckle -rotate-2 border border-ink/20 shadow-[var(--shadow-paper)]"
          />
          <span className="absolute -bottom-4 left-6 rotate-3 bg-blush px-3 py-1 hand text-xl text-wine sticker">
            ¡hola, soy yo!
          </span>
        </div>

        <div>
          <p className="hand text-3xl text-magenta">encantada de conocerte</p>
          <h1 className="mt-1 text-4xl text-wine sm:text-5xl">Sobre mí</h1>
          <div className="mt-5 grid gap-4 text-ink">
            <p>
              Empecé recortando revistas en el suelo de mi habitación y acabé montando un estudio
              diminuto lleno de tijeras, washi tape y sellos de cera. La Cartota nació de una
              obsesión muy simple: la ilusión de abrir el buzón y encontrar algo hecho a mano.
            </p>
            <p>
              Cada mes escribo, ilustro, imprimo, corto y pego cada ejemplar. No hay fábrica: hay una
              mesa desordenada, mucho café y una lista de canciones nostálgicas.
            </p>
            <p>
              Si te suscribes, entras en el Mail Club. Si llegas tarde, siempre puedes rescatar un
              número suelto. Las dos opciones me hacen igual de feliz.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/ediciones">Ver el Mail Club</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/estudio-rain" hash="contacto">
                Escríbeme
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Carnets de miembro */}
      <section className="mt-20">
        <h2 className="text-3xl text-wine">Carnet de miembro</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {[
            { nivel: "Miembro", detalle: "Recibe La Cartota cada mes", num: "001" },
            { nivel: "Coleccionista", detalle: "Tiene todos los números", num: "014" },
            { nivel: "Pluma invitada", detalle: "Colabora en un número", num: "027" },
          ].map((c, i) => (
            <article
              key={c.nivel}
              className={`paper-card rounded-sm bg-wine p-5 text-wine-foreground ${
                i % 2 === 0 ? "-rotate-1" : "rotate-1"
              }`}
            >
              <p className="text-xs uppercase tracking-widest text-blush">La Cartota Mail Club</p>
              <h3 className="mt-2 text-2xl">{c.nivel}</h3>
              <p className="mt-1 text-sm text-wine-foreground/80">{c.detalle}</p>
              <p className="hand mt-4 text-xl text-blush">nº {c.num}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Ventanas retro */}
      <section className="mt-20 grid gap-6 sm:grid-cols-2">
        <RetroWindow title="mi_escritorio.exe">
          <ul className="grid gap-2 text-sm text-ink">
            <li>· 3 tijeras (y ninguna corta bien)</li>
            <li>· Washi tape en cantidades preocupantes</li>
            <li>· Una impresora con nombre propio</li>
            <li>· Sellos de cera burdeos</li>
          </ul>
        </RetroWindow>
        <RetroWindow title="playlist.mp3">
          <p className="text-sm text-ink">
            Baladas de los 2000, bossa nova y esa canción que siempre pongo cuando cierro sobres.
          </p>
          <p className="hand mt-3 text-xl text-magenta">▶ reproduciendo…</p>
        </RetroWindow>
      </section>

      <div className="mt-20">
        <PostcardForm id="dudas" titulo="¿Alguna duda?" subtitulo="pregúntame sin vergüenza" />
      </div>
    </div>
  );
}