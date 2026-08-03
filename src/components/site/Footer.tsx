import { Link } from "@tanstack/react-router";
import { Instagram, Mail, Music2, Youtube } from "lucide-react";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-20 bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl">La Cartota</p>
          <p className="hand mt-1 text-xl text-blush">cositas hechas a mano, por correo</p>
          <p className="mt-4 text-sm text-ink-foreground/70">
            Un fanzine mensual que llega a tu buzón desde un estudio pequeñito.
          </p>
        </div>

        <nav className="grid content-start gap-2 text-sm">
          <p className="font-semibold">Navegar</p>
          <Link to="/ediciones" className="text-ink-foreground/75 hover:text-blush">
            Ediciones
          </Link>
          <Link to="/estudio-rain" className="text-ink-foreground/75 hover:text-blush">
            El Estudio Rain
          </Link>
          <Link to="/sobre-mi" className="text-ink-foreground/75 hover:text-blush">
            Sobre mí
          </Link>
          <Link to="/cart" className="text-ink-foreground/75 hover:text-blush">
            Carrito
          </Link>
        </nav>

        <div className="grid content-start gap-3 text-sm">
          <p className="font-semibold">Escríbeme</p>
          <div className="flex items-center gap-3">
            <a href={SITE.redes.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram className="h-5 w-5 text-ink-foreground/80 hover:text-blush" />
            </a>
            <a href={SITE.redes.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
              <Youtube className="h-5 w-5 text-ink-foreground/80 hover:text-blush" />
            </a>
            <a href={SITE.redes.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok">
              <Music2 className="h-5 w-5 text-ink-foreground/80 hover:text-blush" />
            </a>
            <Link to="/estudio-rain" hash="contacto" aria-label="Formulario de contacto">
              <Mail className="h-5 w-5 text-ink-foreground/80 hover:text-blush" />
            </Link>
          </div>
          <a
            href={`mailto:${SITE.email}`}
            className="text-ink-foreground/75 hover:text-blush"
          >
            {SITE.email}
          </a>
          <p className="text-ink-foreground/60">Precios en euros (EUR), IVA incluido.</p>
        </div>

        <div className="grid content-start gap-2 text-sm">
          <p className="font-semibold">País / región</p>
          <p className="text-ink-foreground/85">España · EUR (€)</p>
          <p className="text-ink-foreground/60">{SITE.envio.texto}.</p>
        </div>
      </div>

      <div className="border-t border-ink-foreground/15 px-4 py-6 text-center text-xs text-ink-foreground/60">
        © {new Date().getFullYear()} La Cartota · Estudio Rain. Hecho a mano con papel de verdad.
      </div>
    </footer>
  );
}