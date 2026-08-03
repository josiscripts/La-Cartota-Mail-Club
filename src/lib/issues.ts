import issue01 from "@/assets/issue-01.jpg";
import issue02 from "@/assets/issue-02.jpg";
import issue03 from "@/assets/issue-03.jpg";
import issue04 from "@/assets/issue-04.jpg";

export type Issue = {
  slug: string;
  numero: number;
  titulo: string;
  mes: string;
  anio: number;
  precio: number; // EUR
  priceId: string; // identificador del precio en la pasarela
  portada: string;
  resumen: string;
  incluye: string[];
  estado: "actual" | "pasada";
  agotado?: boolean;
};

export type CheckoutItem = { priceId: string; quantity: number };

export const SUSCRIPCION_PRICE_ID = "cartota_mensual_mes";

export const SUSCRIPCION = {
  nombre: "La Cartota mensual",
  precio: 12,
  periodo: "mes",
  descripcion:
    "Una carta física llena de cositas cada mes: fanzine, stickers, sellos y sorpresas hechas a mano.",
  ventajas: [
    "Envío gratis a España",
    "Stickers exclusivos que no van sueltos",
    "Carta escrita a mano",
    "Cancela o pausa cuando quieras",
  ],
};

export const ISSUES: Issue[] = [
  {
    slug: "n4-coquette-dreams",
    numero: 4,
    titulo: "Coquette Dreams",
    mes: "Agosto",
    anio: 2026,
    precio: 14,
    priceId: "cartota_n4_coquette_dreams_unico",
    portada: issue04,
    resumen:
      "El número del mes: lazos, corazones de purpurina y una carta larguísima sobre volver a empezar.",
    incluye: ["Fanzine de 24 páginas", "3 stickers troquelados", "Sello de cera", "Carta a mano"],
    estado: "actual",
  },
  {
    slug: "n3-special-delivery",
    numero: 3,
    titulo: "Special Delivery",
    mes: "Julio",
    anio: 2026,
    precio: 14,
    priceId: "cartota_n3_special_delivery_unico",
    portada: issue03,
    resumen: "Mail art, sellos antiguos y un mini kit para escribirle a quien echas de menos.",
    incluye: ["Fanzine de 20 páginas", "Kit de mail art", "2 sellos ilustrados"],
    estado: "pasada",
  },
  {
    slug: "n2-sugar-spells",
    numero: 2,
    titulo: "Sugar Spells",
    mes: "Junio",
    anio: 2026,
    precio: 14,
    priceId: "cartota_n2_sugar_spells_unico",
    portada: issue02,
    resumen: "Cherry club, hechizos de azúcar y recortes de diario en papel cuadriculado.",
    incluye: ["Fanzine de 20 páginas", "Hoja de stickers", "Marcapáginas"],
    estado: "pasada",
  },
  {
    slug: "n1-la-primera-cartota",
    numero: 1,
    titulo: "La primera Cartota",
    mes: "Mayo",
    anio: 2026,
    precio: 14,
    priceId: "cartota_n1_la_primera_cartota_unico",
    portada: issue01,
    resumen: "Donde todo empezó: encaje, lazos rosas y una presentación demasiado sincera.",
    incluye: ["Fanzine de 16 páginas", "Postal firmada"],
    estado: "pasada",
    agotado: true,
  },
];

export function getIssue(slug: string): Issue | undefined {
  return ISSUES.find((i) => i.slug === slug);
}

export function formatEUR(amount: number): string {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(amount);
}