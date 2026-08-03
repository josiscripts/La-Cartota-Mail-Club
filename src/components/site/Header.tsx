import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Instagram, Mail, Menu, Music2, ShoppingBag, UserRound, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { iniciarSuscripcion } from "@/lib/checkout";
import { SITE } from "@/lib/site";

const NAV = [
  { to: "/", label: "Inicio" },
  { to: "/ediciones", label: "La Cartota Mail Club" },
  { to: "/estudio-rain", label: "El Estudio Rain" },
  { to: "/sobre-mi", label: "Sobre mí" },
] as const;

export function Header() {
  const { count, hydrated } = useCart();
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <Link to="/" className="mr-auto flex items-baseline gap-2">
          <span className="font-display text-2xl text-wine">La Cartota</span>
          <span className="hand hidden text-lg text-magenta sm:inline">by Estudio Rain</span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-wine font-semibold" }}
              className="text-sm text-ink transition-colors hover:text-magenta"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-2 hidden items-center gap-2 sm:flex">
          <a
            href={SITE.redes.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-ink hover:text-magenta"
          >
            <Instagram className="h-5 w-5" />
          </a>
          <a
            href={SITE.redes.youtube}
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
            className="text-ink hover:text-magenta"
          >
            <Youtube className="h-5 w-5" />
          </a>
          <a
            href={SITE.redes.tiktok}
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className="text-ink hover:text-magenta"
          >
            <Music2 className="h-5 w-5" />
          </a>
          <Link to="/estudio-rain" hash="contacto" aria-label="Escríbeme" className="text-ink hover:text-magenta">
            <Mail className="h-5 w-5" />
          </Link>
        </div>

        <Link to="/cart" className="relative ml-1" aria-label="Carrito">
          <ShoppingBag className="h-5 w-5 text-ink" />
          {hydrated && count > 0 && (
            <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-wine px-1 text-[10px] font-bold text-wine-foreground">
              {count}
            </span>
          )}
        </Link>

        <Link to="/mis-pedidos" className="ml-1" aria-label="Mi cuenta">
          <UserRound className="h-5 w-5 text-ink hover:text-magenta" />
        </Link>

        <Button onClick={iniciarSuscripcion} className="hidden md:inline-flex">
          Suscríbete a La Cartota mensual
        </Button>

        <button
          type="button"
          className="lg:hidden"
          aria-label="Abrir menú"
          onClick={() => setAbierto((v) => !v)}
        >
          <Menu className="h-6 w-6 text-ink" />
        </button>
      </div>

      {abierto && (
        <div className="border-t border-ink/15 bg-paper px-4 pb-4 lg:hidden">
          <nav className="grid gap-3 py-3">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setAbierto(false)}
                className="text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link to="/mis-pedidos" onClick={() => setAbierto(false)} className="mb-3 block text-ink">
            Mi cuenta
          </Link>
          <Button onClick={iniciarSuscripcion} className="w-full">
            Suscríbete a La Cartota mensual
          </Button>
        </div>
      )}
    </header>
  );
}