# Artesano · Barra Cevichera — demo de diseño (abanto.dev)

> Demo de diseño por abanto.dev · **no es el sitio oficial**. La franja fija de arriba y la del pie enlazan a https://frank-abanto.pages.dev/ (nunca a abanto.dev).
> Estado: **publicado** en https://frankusqabant.github.io/artesano-barra-cevichera/ tras el OK explícito de Frank («SI»). El repo es https://github.com/FrankUsqAbant/artesano-barra-cevichera.

## Stack
- Vite 6 + React 19 + TypeScript + Tailwind 4. GSAP + ScrollTrigger + Lenis; con `prefers-reduced-motion` no se inicia nada (sin Lenis, sin revelados, la hoja aparece sin deslizar, el punto del sello no pulsa, los dígitos cambian sin animación).
- Base de GitHub Pages: `/artesano-barra-cevichera/` (sobreescribible con `VITE_BASE`). `npm run dev` sirve en **:5176** en la raíz (`vite --port 5176 --strictPort`).
- `npm run build` → `dist/` + `404.html`. `npm run preview` → :4176 bajo `/artesano-barra-cevichera/`.
- Tokens en `src/tokens.css` (primitivos del Figma, modos semánticos `data-modo="papel" | "tinta"`, espacios, radios, sombra). Datos y carta en `src/data/negocio.ts`. Reloj de Lima en `src/lib/reloj.tsx`. Pedido en `src/lib/pedido.tsx`. Movimiento en `src/lib/motion.ts`.
- Fuentes self-hosted en `public/fonts/` (Zilla Slab 700 / 600 / 500 itálica; Familjen Grotesk variable 400–700; licencias OFL incluidas). Cifras y precios en Familjen (Zilla usa números de estilo antiguo).

## Fuente de diseño
Figma de Artemisa: https://www.figma.com/design/IPub90GHQUKCNBoBwKjAUK
- Escritorio 1440: 7:2 · Móvil 390: 11:3 (carta en acordeón) · Primera pantalla con barra fija: 14:614 · Lógica para Sofia: 14:586
- Pedido P1–P4 (12:2 … 12:286) y hojas «Pedido listo» P5a–P5d (12:378 … 12:735) · Estados E1 12:854 · E2 12:947 · E3 12:1005 · Handoff 15:10 · Notas 16:2
- Breakpoints: móvil < 768 (frame 11:3) · tablet 768–1099 (una columna, barra fija visible) · escritorio ≥ 1100 (frame 7:2; contenido máx. 1312).

## Lógica (14:586)
- Hora de Lima con `Intl.DateTimeFormat(…, { timeZone: 'America/Lima' })`, no la del dispositivo. Primer `setTimeout` al próximo segundo y luego `setInterval(1000)`; cada tick recalcula desde `Date.now()`; `visibilitychange` recalcula.
- Mar–dom: antes de 11:00 «Abre a las 11:00» (sin pedido) · 11:00–15:29:59 Abierto · 15:30–15:59:59 Cierra pronto (aviso) · desde 16:00:00 Cocina cerrada (se ocultan cantidad, refresco y «Pedir»; queda «Escribir al local»). Lunes todo el día: «Lunes · por confirmar», sin cuenta regresiva.
- Simular hora para QA: `?t=2026-12-03T15:45` (o `?t=15:45`), interpretado como hora de Lima; el reloj sigue corriendo desde ahí.
- Pedido: total = 75 × Rondas (1–10) + 14 si hay refresco 1 L. «Pedir» (tarjeta o barra fija) abre la hoja «Pedido listo»; «Abrir WhatsApp» → `https://wa.me/51944895259?text=<encodeURIComponent(mensaje)>` en pestaña nueva; «Editar pedido» cierra y devuelve el foco al botón.
- aria-live: región `role="status"` que anuncia solo al cargar, a los 30 y 10 min del cierre y al cerrar (nunca cada segundo). Los dígitos van `aria-hidden` dentro de `<time datetime="PT…">`. El total también es `aria-live="polite"`.
- Sin JavaScript: `<noscript>` con dirección, horario fijo, WhatsApp y la franja de demo.

## Datos (solo INFO.md, 3-dic-2026)
- Jr. / Pasaje Chepén 480, Barrio San José, Cajamarca (−7.150698, −78.520146). Teléfono y WhatsApp 944 895 259 (carta oficial de Deliver, Facebook, Maps). Correo artesanocevicheria@gmail.com.
- Horario: mar–dom 11:00–16:00 (post de Facebook del 31-jul-2026 y Deliver Cajamarca). Lunes **por confirmar**.
- Precios: carta de Deliver Cajamarca, sin fecha → vigencia por confirmar (lo dice el texto de la sección). Ceviche vegetariano **«Consultar»** (anunciado sin precio). Chilcano S/ 16–18 (mediano / XL).
- 4,3 de 5 · 167 reseñas en Google Maps (dato de Exa/Maps del 3-dic-2026; cambia con el tiempo).
- Pie: «Barra Artesanal Servicios S.A.C. · RUC 20000000002» son **FICTICIOS**, marcados visiblemente «(datos de ejemplo)». No se usa el RUC real ni nada de la tesis UPN.

### Por confirmar con el negocio
- Si abre los lunes y si la cocina empieza a las 10:30 (Maps) o a las 11:00.
- Vigencia de los precios de la carta y precio del ceviche vegetariano.
- Nombre exacto del arroz de la foto (ver «Fotos»).
- Variante del logo («Barra Cevichera» de Facebook vs. «Barra Cevichera Express» de Deliver). Se usa la de Facebook, como el Figma.
- Logo en vector; razón social y RUC reales solo si decide publicar.

## Fotos (PENDIENTE de decisión de Frank / permiso del negocio)
Todas son **portadas de reels propios** del Instagram oficial (@artesano_barracevichera), sin rostros, a 640 px (resolución de historia), recortadas y graduadas por Artemisa (`artesano-figma/work/photos`). Se ven suaves en pantallas 2x. No hay fotos de Google Maps ni de terceros. Las tomas con personas (chef, barra, patio con letrero) **no** se usan. Cada componente lo indica en un comentario.
- `ceviche-ancho.webp` (hero) y `ceviche.webp` (galería): ceviche mixto, reel Dgav6Cxvmeu. El texto sobrepuesto del reel quedó fuera del recorte.
- `arroz-cuadrado.webp` (hero, sin pie) y `arroz.webp` (galería): reel DgJEMRlxOCD. INFO lo describe como «arroz verde con camarones», nombre que no figura en la carta. Por indicación de Abanto el pie dice **«Arroz con mariscos»** (el Figma decía «Arroz verde con camarones · nombre en carta por confirmar»). Confirmar con el local.
- `mariscos-ancho.webp` (Ronda Marina) y `mariscos.webp` (galería): langostinos, pulpo y pescado, reel DgbShP4tFV5.
- Logo: avatar de Facebook 1500 × 1500; marca extraída en carbón y amarillo (PNG transparente → WebP).
- Algunos reels se hicieron con @uantu_creativos: pedir permiso también a la productora antes de publicar.

## Diferencias con el Figma (revisión visual de `qa/comparativa-*.png`)
1. Pie de foto del arroz: «Arroz con mariscos · vía Instagram» en lugar de «Arroz verde con camarones · nombre en carta por confirmar» (regla de Abanto; crédito visible en los tres pies y en el pie del sitio).
2. Barra fija: muestra «Ronda Marina · S/ 75» hasta que se toca el pedido y luego «2 × Ronda Marina · S/ 164» (P1 del prototipo muestra «1 × …» desde el inicio; 14:614 muestra «Ronda Marina · S/ 75»).
3. Estado extra «antes de las 11:00» (definido en 14:586 pero sin frame): sello «Abre a las 11:00», texto «Abrimos hoy a las 11:00.» y CTA «Escribir al local». En domingo después de las 16:00 dice «Volvemos el martes… (el lunes está por confirmar)».
4. Los frames de prototipo (P1–P5, E1–E3) son pantallas condensadas; en el sitio los estados viven dentro del landing completo (con los combos debajo del tablero), según 11:3.
5. Botón «−» deshabilitado (atenuado) con 1 Ronda y «+» con 10, por accesibilidad; en el Figma ambos se ven siempre activos.
6. Escritorio: la columna índice de la carta queda fija (sticky) al desplazar; el índice enlaza a cada bloque. En el Figma es estática.
7. En escritorio la hoja «Pedido listo» se abre como diálogo centrado (el Figma solo define la hoja móvil).
8. Tablet 768–1099 (sin frame): una columna, carta a dos columnas sin índice, menú y barra fija como en móvil.
9. Enlaces añadidos: Instagram, Facebook, correo, Deliver y Google Maps son clicables.
10. Hover: botones con subrayado y flecha que avanza 3 px; filas del índice con desplazamiento. Revelados al hacer scroll (fundido + 18 px, recorte vertical de fotos), sobrios.

## QA (3-dic-2026, hora Lima)
- Build OK. Sin errores ni avisos de consola. Sin desborde horizontal en 360, 390, 768, 1100, 1280, 1440 y 1920 (`scrollWidth` = ancho; `getBoundingClientRect` de cada nodo dentro del viewport).
- Totales: 1 Ronda S/ 75 · 2 Rondas S/ 150 · 2 + refresco S/ 164 · 1 + refresco S/ 89 · máximo 10 + refresco S/ 764. Ninguna cifra recortada (cifras, precios, celdas, barra y hoja) en 360, 390 y 1440.
- Estados simulados: antes (09:30), abierto (11:47), cierra pronto (15:35), cerrado (16:20), domingo cerrado, lunes. Transición en vivo 15:59:57 → «Cocina cerrada» con anuncio aria-live.
- Mensaje de WhatsApp decodificado igual al del Figma (P5c). Foco: entra al título de la hoja y vuelve al botón «Pedir».
- Capturas y scripts de QA quedaron en la carpeta de trabajo `qa/` (no forman parte de este repositorio).
