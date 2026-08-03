import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Stamp } from "lucide-react";

const schema = z.object({
  nombre: z.string().trim().min(1, "Dime tu nombre").max(100, "Máximo 100 caracteres"),
  email: z.string().trim().email("Correo no válido").max(255),
  comentario: z.string().trim().min(1, "Escribe algo bonito").max(1000, "Máximo 1000 caracteres"),
});

type Errores = Partial<Record<"nombre" | "email" | "comentario", string>>;

export function PostcardForm({
  id,
  titulo = "Escríbeme",
  subtitulo = "Te contesto yo, en persona.",
}: {
  id?: string;
  titulo?: string;
  subtitulo?: string;
}) {
  const [errores, setErrores] = useState<Errores>({});
  const [enviando, setEnviando] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const datos = Object.fromEntries(new FormData(form));
    const parsed = schema.safeParse(datos);

    if (!parsed.success) {
      const next: Errores = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errores;
        if (!next[key]) next[key] = issue.message;
      }
      setErrores(next);
      return;
    }

    setErrores({});
    setEnviando(true);
    // El envío real al buzón de la creadora se conecta con el backend de correo.
    window.setTimeout(() => {
      setEnviando(false);
      form.reset();
      toast.success("¡Carta enviada!", {
        description: "La leeré con un café. Te respondo en cuanto pueda.",
      });
    }, 500);
  }

  return (
    <section
      id={id}
      className="paper-card deckle relative mx-auto w-full max-w-2xl rounded-sm p-6 sm:p-8"
    >
      <div className="pointer-events-none absolute right-4 top-4 rotate-6 border-2 border-dashed border-stamp/60 bg-blush/40 p-2 text-stamp sticker">
        <Stamp className="h-6 w-6" />
      </div>

      <p className="hand text-2xl text-magenta">{subtitulo}</p>
      <h2 className="mt-1 text-3xl text-wine">{titulo}</h2>
      <div className="mt-4 h-px w-full bg-ink/20" />

      <form onSubmit={onSubmit} className="mt-6 grid gap-4" noValidate>
        <div className="grid gap-2">
          <Label htmlFor={`${id ?? "carta"}-nombre`}>Nombre</Label>
          <Input
            id={`${id ?? "carta"}-nombre`}
            name="nombre"
            maxLength={100}
            placeholder="¿Cómo te llamas?"
            className="bg-paper"
          />
          {errores.nombre && <p className="text-sm text-destructive">{errores.nombre}</p>}
        </div>

        <div className="grid gap-2">
          <Label htmlFor={`${id ?? "carta"}-email`}>Correo electrónico</Label>
          <Input
            id={`${id ?? "carta"}-email`}
            name="email"
            type="email"
            maxLength={255}
            placeholder="tu@correo.com"
            className="bg-paper"
          />
          {errores.email && <p className="text-sm text-destructive">{errores.email}</p>}
        </div>

        <div className="grid gap-2">
          <Label htmlFor={`${id ?? "carta"}-comentario`}>Comentario</Label>
          <Textarea
            id={`${id ?? "carta"}-comentario`}
            name="comentario"
            rows={5}
            maxLength={1000}
            placeholder="Cuéntame lo que quieras…"
            className="bg-paper"
          />
          {errores.comentario && <p className="text-sm text-destructive">{errores.comentario}</p>}
        </div>

        <Button type="submit" size="lg" disabled={enviando} className="justify-self-start">
          {enviando ? "Enviando…" : "Enviar"}
        </Button>
      </form>
    </section>
  );
}