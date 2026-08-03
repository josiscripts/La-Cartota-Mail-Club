import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { getStripeEnvironment } from "@/lib/stripe";
import { createPortalSession, getMisPedidos } from "@/utils/payments.functions";
import { iniciarSuscripcion } from "@/lib/checkout";

export const Route = createFileRoute("/_authenticated/mis-pedidos")({
  head: () => ({
    meta: [
      { title: "Mis pedidos · La Cartota" },
      {
        name: "description",
        content:
          "Consulta tus pedidos de La Cartota, el estado de tu suscripción mensual y gestiona tu forma de pago.",
      },
      { property: "og:title", content: "Mis pedidos · La Cartota" },
      {
        property: "og:description",
        content: "Tus pedidos y tu suscripción mensual de La Cartota, en un solo sitio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MisPedidos,
});

const EUR = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });
const FECHA = new Intl.DateTimeFormat("es-ES", { dateStyle: "long" });

const ESTADO_SUSCRIPCION: Record<string, string> = {
  active: "Activa",
  trialing: "En periodo de prueba",
  past_due: "Pago pendiente",
  canceled: "Cancelada",
  unpaid: "Sin pagar",
  paused: "En pausa",
};

function MisPedidos() {
  const navigate = useNavigate();
  const cargarPedidos = useServerFn(getMisPedidos);
  const abrirPortal = useServerFn(createPortalSession);
  const [portalCargando, setPortalCargando] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["mis-pedidos"],
    queryFn: () => cargarPedidos(),
  });

  async function gestionar() {
    setPortalCargando(true);
    try {
      const res = await abrirPortal({
        data: { returnUrl: window.location.href, environment: getStripeEnvironment() },
      });
      if ("error" in res) throw new Error(res.error);
      window.open(res.url, "_blank", "noopener");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "No hemos podido abrir el portal");
    } finally {
      setPortalCargando(false);
    }
  }

  async function salir() {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  }

  const suscripcion = data?.subscription;
  const pedidos = data?.orders ?? [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-4xl text-wine">Mis pedidos</h1>
          <p className="hand mt-1 text-2xl text-magenta">tus cartas, ordenaditas</p>
        </div>
        <Button variant="outline" onClick={salir}>
          Cerrar sesión
        </Button>
      </div>

      <section className="paper-card mt-10 rounded-sm p-6">
        <h2 className="font-display text-2xl text-ink">Suscripción mensual</h2>
        {isLoading ? (
          <p className="mt-2 text-sm text-muted-foreground">Cargando…</p>
        ) : suscripcion ? (
          <div className="mt-3 space-y-1 text-sm text-ink">
            <p>
              Estado:{" "}
              <strong>{ESTADO_SUSCRIPCION[suscripcion.status] ?? suscripcion.status}</strong>
            </p>
            {suscripcion.current_period_end && (
              <p>
                {suscripcion.cancel_at_period_end || suscripcion.status === "canceled"
                  ? "Sigue activa hasta el "
                  : "Próxima renovación el "}
                <strong>{FECHA.format(new Date(suscripcion.current_period_end))}</strong>
              </p>
            )}
            <div className="pt-3">
              <Button onClick={gestionar} disabled={portalCargando}>
                {portalCargando ? "Abriendo…" : "Gestionar o cancelar suscripción"}
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-3 text-sm text-ink">
            <p>Todavía no tienes la suscripción mensual activa.</p>
            <div className="pt-3">
              <Button onClick={iniciarSuscripcion}>Suscríbete a La Cartota mensual</Button>
            </div>
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl text-ink">Números sueltos</h2>
        {isLoading ? (
          <p className="mt-2 text-sm text-muted-foreground">Cargando…</p>
        ) : pedidos.length === 0 ? (
          <div className="paper-card mt-4 rounded-sm p-8 text-center">
            <p className="hand text-2xl text-magenta">aquí no hay nada… todavía</p>
            <div className="mt-4">
              <Button asChild>
                <Link to="/ediciones">Ver ediciones</Link>
              </Button>
            </div>
          </div>
        ) : (
          <ul className="mt-4 grid gap-4">
            {pedidos.map((pedido) => (
              <li key={pedido.id} className="paper-card rounded-sm p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm text-muted-foreground">
                    {FECHA.format(new Date(pedido.created_at))}
                  </span>
                  <span className="font-display text-xl text-wine">
                    {EUR.format(Number(pedido.total))}
                  </span>
                </div>
                <ul className="mt-3 grid gap-1 text-sm text-ink">
                  {(pedido.order_items ?? []).map((linea, i) => (
                    <li key={i} className="flex justify-between gap-3">
                      <span>
                        {linea.cantidad} × {linea.titulo}
                      </span>
                      <span>{EUR.format(Number(linea.precio))}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-muted-foreground">
                  Estado: {pedido.status} · Envío gratis a España
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}