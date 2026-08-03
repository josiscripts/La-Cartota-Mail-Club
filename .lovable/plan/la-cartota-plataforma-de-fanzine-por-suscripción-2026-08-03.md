# La Cartota — Plataforma de fanzine por suscripción

Propuesta técnica y funcional para construir la web completa en Lovable (React + TanStack Start), con backend Lovable Cloud y pagos gestionados (suscripción mensual + números sueltos, tarjeta y PayPal, EUR).

## 1. Identidad visual (sistema de diseño)

Tokens semánticos en `src/styles.css` (oklch), nunca colores fijos en componentes:

- `--ink` azul pizarra profundo (#2C4A5F): texto, footer, ventanas retro
- `--wine` burdeos (#6A1B29): CTAs y tarjetas de membresía
- `--blush` / `--magenta`: stickers, ilustraciones, decoración
- `--paper` crema papel antiguo: fondos de carta, sellos, texturas

Tipografía: display serif nostálgica (títulos) + sans redondeada (texto). Recursos: texturas de papel, washi tape, sellos postales, stickers y bordes dentados (SVG/PNG generados). Motion sutil: banners flotantes, sellos que “caen”, hover tipo pegatina.

## 2. Mapa de rutas y comportamiento exacto de botones

```text
/                 Inicio (collage digital)
/ediciones        La Cartota Mail Club (catálogo)
/ediciones/:slug  Detalle de una edición
/cart             Carrito
/checkout         Redirección a la pasarela alojada
/gracias          Confirmación post-pago
/estudio-rain     Coming soon + formulario carta postal
/sobre-mi         Presentación + carnet + ventanas retro + formulario dudas
/cuenta           Panel de cliente (pedidos + gestionar/cancelar suscripción)
/auth             Acceso / registro
```

| Botón | Acción |
|---|---|
| "Suscríbete a La Cartota mensual" (Inicio) | Crea sesión de checkout de suscripción y redirige a la pasarela |
| Iconos redes sociales | Enlaces externos oficiales (nueva pestaña) |
| "Escríbeme" | Ancla al formulario de contacto (`/estudio-rain#contacto`) |
| "Suscribirme" (catálogo) | Checkout recurrente mensual |
| Imagen o "Añadir al carrito" de un número pasado | Añade solo ese ejemplar al carrito (compra única) |
| "Seguir comprando" (Cart) | Vuelve a `/ediciones` |
| "¿Tienes una cuenta? Inicia sesión" | Abre `/auth` y regresa al carrito con datos rellenados |
| "Enviar" (carta postal / ¿Alguna duda?) | Valida, guarda la consulta y envía email a la creadora |
| "Gestionar suscripción" (Cuenta) | Portal de cliente de la pasarela (pausar/cancelar) |

## 3. Datos: suscripciones vs. compras únicas

Tablas en Lovable Cloud con RLS:

- `profiles` — datos del cliente ligados al usuario
- `issues` — ediciones: slug, mes/año, título, portada, precio EUR, estado (actual/pasada), stock
- `orders` + `order_items` — compras únicas (una fila por ejemplar, precio congelado)
- `subscriptions` — user_id, estado (activa/pausada/cancelada), precio, periodo actual, id externo de la pasarela
- `contact_messages` — mensajes de los dos formularios (con `source`)
- `user_roles` + `has_role()` — rol admin en tabla aparte (nunca en profiles)

Diferenciación: la suscripción es un objeto de estado renovable con webhooks de renovación; la compra única es un pedido cerrado. Los envíos mensuales se derivan de `subscriptions` activas; los sueltos, de `orders`.

Carrito: estado en el cliente (localStorage) hasta el checkout; solo admite ediciones pasadas. La suscripción nunca pasa por el carrito (checkout directo) para evitar mezclar cobro recurrente y único.

## 4. Pagos, impuestos y divisa

Recomendación: **Paddle** vía la integración de pagos integrada de Lovable.

- Merchant of record: gestiona IVA europeo y OSS, facturas y reembolsos automáticamente (clave para vender desde España a todo el mundo sin gestionar impuestos).
- Soporta **suscripción mensual recurrente** y **pagos únicos**, tarjeta de crédito/débito y **PayPal**, con EUR como divisa base — cubre el requisito crítico de clientes internacionales.
- Portal de cliente para que el usuario gestione o cancele su suscripción sin intervención manual.
- Webhook propio en la app para activar/renovar/cancelar `subscriptions` y confirmar `orders`.

Selector de país/región en footer y checkout (afecta a idioma, formato de precio y costes de envío). Nota: si prefieres controlar tú misma la fiscalidad y facturación, la alternativa es Stripe; en ese caso PayPal exige configuración adicional y no queda tan integrado.

## 5. Emails

Emails transaccionales (confirmación de pedido, alta de suscripción, aviso de renovación) y entrega de los formularios de contacto mediante el sistema de email de Lovable. Requiere un dominio propio verificado como remitente.

## 6. Dominio, paso a paso

1. Elige el nombre (p. ej. `lacartota.com`; `.es` si el público es sobre todo español).
2. Cómpralo: desde Lovable (Ajustes del proyecto → Dominios → Comprar dominio) o en un registrador externo (Namecheap, Cloudflare, DonDominio).
3. Si es externo: en Ajustes → Dominios pulsa "Conectar dominio" y añade en tu registrador los registros DNS que te muestre Lovable (A / CNAME).
4. Espera la propagación (minutos a 24 h) y verifica el certificado HTTPS, que se emite automáticamente.
5. Configura el subdominio de envío de emails con los registros que indique el panel de Emails.
6. Renueva el dominio anualmente y mantén la privacidad WHOIS activada.

## 7. Fases de implementación

1. Sistema de diseño + assets artesanales (texturas, sellos, stickers, carnet).
2. Inicio con collage, banners flotantes y CTAs.
3. Catálogo `/ediciones` + detalle, con datos reales de ediciones.
4. Carrito y flujo de compra única.
5. Lovable Cloud: esquema, RLS, autenticación y `/cuenta`.
6. Pagos: productos (suscripción + sueltos), checkout y webhook.
7. `/estudio-rain` y `/sobre-mi` con formularios y ventanas retro interactivas.
8. Emails transaccionales, SEO por ruta (title/description/og), dominio y publicación.

## Notas técnicas

- TanStack Start: una ruta por sección (no anclas) con `head()` propio para SEO y compartición social.
- Lógica de servidor en server functions; el webhook de pagos en `src/routes/api/public/*` con verificación de firma.
- Validación con Zod en cliente y servidor en los tres formularios.
- Ventanas estilo SO antiguo: componente reutilizable con barra de título, minimizar/cerrar, accesible por teclado.
- Nada de precios en el cliente: el importe se toma siempre del catálogo en servidor.

## Antes de empezar necesito

- Precio de la suscripción mensual y de los números sueltos (EUR).
- Si hay envío físico (país/tarifas) o es 100% digital.
- Enlaces de redes sociales y el email de destino de los formularios.
- Imágenes de portadas y textos de "Sobre mí".
