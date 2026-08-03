import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Tu cuenta · La Cartota" },
      {
        name: "description",
        content:
          "Entra en tu cuenta de La Cartota para ver tus pedidos de fanzine y gestionar tu suscripción mensual.",
      },
      { property: "og:title", content: "Tu cuenta · La Cartota" },
      {
        property: "og:description",
        content: "Accede a tus pedidos y a tu suscripción mensual de La Cartota.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Auth,
});

function Auth() {
  const navigate = useNavigate();
  const [modo, setModo] = useState<"entrar" | "crear">("entrar");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nombre, setNombre] = useState("");
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/mis-pedidos" });
    });
  }, [navigate]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    try {
      if (modo === "crear") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/mis-pedidos`,
            data: { nombre },
          },
        });
        if (error) throw error;
        toast.success("Cuenta creada. Revisa tu correo para confirmarla.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate({ to: "/mis-pedidos" });
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "No hemos podido continuar");
    } finally {
      setCargando(false);
    }
  }

  async function conGoogle() {
    try {
      await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "No hemos podido abrir Google");
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-4xl text-wine">
        {modo === "entrar" ? "Entra en tu cuenta" : "Crea tu cuenta"}
      </h1>
      <p className="hand mt-2 text-2xl text-magenta">para ver tus cartas y pedidos</p>

      <div className="paper-card mt-8 rounded-sm p-6">
        <form onSubmit={enviar} className="grid gap-4">
          {modo === "crear" && (
            <div className="grid gap-1.5">
              <Label htmlFor="nombre">Nombre</Label>
              <Input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
            </div>
          )}
          <div className="grid gap-1.5">
            <Label htmlFor="email">Correo electrónico</Label>
            <Input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="password">Contraseña</Label>
            <Input
              id="password"
              type="password"
              required
              minLength={6}
              autoComplete={modo === "crear" ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={cargando}>
            {cargando ? "Un momento…" : modo === "entrar" ? "Entrar" : "Crear cuenta"}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-ink/15" /> o <span className="h-px flex-1 bg-ink/15" />
        </div>

        <Button type="button" variant="outline" className="w-full" onClick={conGoogle}>
          Continuar con Google
        </Button>

        <p className="mt-6 text-center text-sm text-ink">
          {modo === "entrar" ? "¿Todavía no tienes cuenta?" : "¿Ya tienes cuenta?"}{" "}
          <button
            type="button"
            className="text-magenta underline"
            onClick={() => setModo(modo === "entrar" ? "crear" : "entrar")}
          >
            {modo === "entrar" ? "Créala aquí" : "Entra aquí"}
          </button>
        </p>
      </div>

      <p className="mt-6 text-center text-sm">
        <Link to="/ediciones" className="text-ink underline">
          Volver a las ediciones
        </Link>
      </p>
    </div>
  );
}