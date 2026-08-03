import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { PostcardForm } from "@/components/site/PostcardForm";
import { RetroWindow } from "@/components/site/RetroWindow";

export const Route = createFileRoute("/estudio-rain")({
  head: () => ({
    meta: [
      { title: "El Estudio Rain — preparando cositas chulas" },
      {
        name: "description",
        content:
          "El Estudio Rain está preparando cositas chulas. Escríbeme con tu idea, colaboración o encargo y te contesto en persona.",
      },
      { property: "og:title", content: "El Estudio Rain — preparando cositas chulas" },
      {
        property: "og:description",
        content: "Próximamente. Mientras tanto, escríbeme desde el formulario de carta postal.",
      },
    ],
  }),
  component: EstudioRain,
});

function EstudioRain() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="text-center">
        <span className="inline-flex -rotate-2 items-center gap-2 border border-ink/25 bg-blush/70 px-3 py-1 text-sm font-semibold text-wine sticker">
          <Sparkles className="h-4 w-4" /> Coming soon
        </span>
        <h1 className="mt-5 text-4xl text-wine sm:text-5xl">Preparando cositas chulas</h1>
        <p className="hand mx-auto mt-3 max-w-xl text-2xl text-magenta">
          papeles por el suelo, pegamento en los dedos
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-ink">
          El Estudio Rain es donde nace La Cartota. Estoy montando esta sección con talleres,
          encargos y papelería. Mientras tanto, cuéntame lo que necesites por carta.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-3">
        <RetroWindow title="taller.exe">
          <p className="text-sm text-ink">Talleres de collage y mail art. En construcción.</p>
        </RetroWindow>
        <RetroWindow title="encargos.txt">
          <p className="text-sm text-ink">Ilustración y papelería a medida. Pídeme presupuesto.</p>
        </RetroWindow>
        <RetroWindow title="tienda.bat">
          <p className="text-sm text-ink">Stickers y láminas sueltas. Muy pronto.</p>
        </RetroWindow>
      </div>

      <div className="mt-16">
        <PostcardForm
          id="contacto"
          titulo="Escríbeme"
          subtitulo="cuéntame tu idea, la leo yo"
        />
      </div>
    </div>
  );
}