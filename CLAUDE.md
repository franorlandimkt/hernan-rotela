# HABITAR · Rotela Báez — reglas del proyecto

Web de conversión de **Edgar Hernán Rotela Báez** y su equipo (marca HABITAR, base en El Jagüel, Esteban Echeverría; es Maestro Mayor de Obras, pero el título no va en la web). Cliente objetivo: familias que van a construir su casa, sobre todo en **barrio cerrado** (después lote urbano y multifamiliar); segunda línea: planos a distancia para todo el país y el exterior. Tráfico: pauta de Meta y TikTok orgánico. Objetivo: que completen el formulario de calificación → ven el precio de los planos → agendan la videollamada con Hernán. La web también es respaldo de credibilidad (sus redes de Instagram y Facebook están casi vacías).

Misma arquitectura y nombres de archivo que la web de Víctor Oropesa (`franorlandimkt/oropesarq`), para mantener las dos igual. Manual de marca: design system "HABITAR — manual de marca" (claude.ai).

## Stack
- Astro 5, salida 100 % estática. CSS propio con tokens (sin Tailwind). JS solo en `<script>` de componente. Sin librerías de animación.
- Fuentes self-hosted: Archivo variable (ancho 112 % en títulos) + IBM Plex Mono (`@fontsource`).
- Imágenes: `src/assets/img/` + `src/components/ui/Img.astro` (AVIF/WebP, srcset, lazy).
- Deploy: Netlify (`netlify.toml`, `public/_headers`, funciones en `netlify/functions/`). Dominio: `[COMPLETAR]` (`site.ts` → `url`).

## Dónde vive cada cosa
| Qué | Dónde |
|---|---|
| Datos de negocio (precios por etapa, umbral, rangos de m², partidos del radio, stats, redes, WhatsApp, IDs) | `src/data/site.ts` |
| Copy de todas las secciones, del formulario y de las páginas | `src/content/landing.ts` |
| Preguntas del formulario, cálculo del precio (`quoteFor`), radio, teléfono (+54), botón de origen | `src/content/form-steps.ts` |
| Ramas del formulario, Lead / LeadCaliente / Sin terreno, Origen, Estado CRM que escribe la web (`ESTADO_CRM`) | `src/scripts/lead.ts` |
| Pixel, atribución, cookies, modo prueba | `src/scripts/tracking.ts` (Pixel base en `Base.astro`) |
| WhatsApp en el navegador (libphonenumber) | `src/scripts/phone.ts` |
| JSON-LD | `src/data/schema.ts` |
| Tokens / estilos globales / grilla de celdas | `src/styles/tokens.css` / `global.css` / `grid.css` |
| Primitivas de las láminas (celda, fila, celda CTA, encabezado, cierre de sección, módulo de proyecto; franja ladrillo `.band` en `grid.css`) | `src/components/grid/` (`Cell`, `GridRow`, `CtaCell`, `HeadRow`, `EndRow`, `ProjectModule`) |
| Marco de la home (barra superior / barra fija del celular) | `src/components/frame/` + `src/scripts/frame.ts` |
| Secciones (orden en `src/pages/index.astro`) | `src/components/sections/NN-Nombre.astro` (`00-Header` y `14-Footer` quedan para blog y privacidad: la home no tiene pie) |
| Formulario pop-up + agenda | `src/components/sections/13-Form.astro` |
| Video del hero (VSL, vertical 9:16; la proporción sale de `site.video`) / lightbox / cookies (videos testimonio: `public/video/testimonio-<key>.mp4`, ver `public/video/LEEME.txt`) | `src/components/ui/Vsl.astro` / `Lightbox.astro` / `CookieBanner.astro` |
| Fotos, renders y planos (se detectan por nombre de archivo, sin tocar código) | `src/assets/img/` (nombres en `LEEME.md`) + `src/lib/images.ts` |
| Envío a Sheets + API de conversiones | `netlify/functions/submit-lead.mts` |
| Envío a Go High Level (campos personalizados + webhook) | `netlify/functions/ghl-lead.mts` |
| Agenda (horarios libres y cita en GHL) | `netlify/functions/ghl-booking.mts` |
| Google Sheets (Apps Script) | `integrations/google-sheets/Code.gs` + `README.md` |
| Lo que hay que crear en GHL (42 campos, pipeline, calendario, permisos del token) | `docs/ghl-setup.json` (lo verifica `tests/crm.test.ts`) |
| Prueba de punta a punta con las cuentas reales | `docs/prueba-punta-a-punta.md` |
| Variables de Netlify (quién las crea y de dónde salen) / `.env` local | `README.md` sección 5 / `.env.example` |
| Prueba local sin cuentas (funciones reales + simuladores) | `scripts/local-server.mjs` (`npm run local -- --mocks`) |
| Blog | `src/content/blog/*.md` (`draft: true` = no se publica) |

## Reglas de identidad (no negociables)
- **El título profesional no va en la web** (ni "Maestro Mayor de Obras" ni "M.M.O.", tampoco en el logo, JSON-LD, `llms.txt`, blog o alt). Pedido de Hernán (audio del 2026-11-30): vende su servicio y su marca, no el título; hoy trabaja con un equipo (dos arquitectos), y algunos clientes desconfían o creen que tiene que cobrar menos. Se presenta con la marca y el servicio (`site.role`, `site.team`).
- Para él, NUNCA "arquitecto", "Arq.", "estudio de arquitectura" ni "despacho". El equipo sí puede decir que suma arquitectos (`site.team`), sin cargarle ese título a Hernán.
- **Sin número de matrícula ni colegio** en ningún lado.
- **Solo material propio**: renders, planos y obras donde él es el profesional. Nunca fotos de stock ni trabajos de terceros. Si hay duda, `[CONFIRMAR]` y no se publica. No hay obra 100 % terminada proyectada por él: no escribir "obras terminadas".
- **No prometer lo que no controla**: plazos del municipio (2 a 7 meses), aprobación del barrio, costo de obra.
- **Lo interno no va al repo** (es público): ni la tarifa mínima, ni facturación, ni "obra sin declarar", ni criterios comerciales. Tampoco datos personales de Hernán que no estén en la web.
- **Tampoco van al repo**: el token de la API de conversiones, el token de GHL, la URL del webhook, el Location ID de GHL ni el ID de la cuenta publicitaria (todo eso va en las variables de Netlify o en un `.env` ignorado por git). El ID del Pixel sí: es público, está en `site.ts`.
- No va en la web: regularización, empadronamiento, mediciones, subdivisión, cálculo estructural como servicio aparte (decir "plano de estructura"), instalación de gas, costo de obra por m².

## Reglas de copy
- **Español rioplatense con voseo** en todo (botones, errores, cookies, WhatsApp). Hernán habla en primera persona, directo, con opinión y con datos; el formulario habla de él en tercera ("agendá tu videollamada con Hernán"). Sin emojis.
- Nada de "sueño", "calidad", "compromiso", "excelencia" sin un hecho atrás.
- **Cambiar copy o datos nunca requiere tocar componentes.** Si algo está hardcodeado en un componente, moverlo a `landing.ts` / `site.ts`.
- Datos inventados o pendientes se marcan `// [PLACEHOLDER]`, `// [CONFIRMAR]` o `// [COMPLETAR]` al lado del valor. Lista: `npm run pendientes`.

## Reglas de diseño (manual HABITAR, tema oscuro · v3.0 "láminas con aire")
- **Láminas centradas con aire.** La página es una pila de secciones centradas (máx. `--sheet-max` 76rem, margen `--sheet-x`) sobre `--pagina` `#0d0d0d`, con `--sheet-gap` de aire entre una y otra. Cada sección es una lámina de celdas grafito (`--fondo` `#161616`, secundarias `--superficie`) separadas por el gap (`--gap`) que deja ver `--linea`. Grilla de 6 columnas (2 en el celular). **Sin rieles ni barra de rótulos abajo** (Franco: "sacá el pie"). Sin sombras.
- **Aire adentro de las celdas**: `--cell-pad` va de 20 a 40 px. Si un texto queda pegado al borde, falta padding, no hay que achicar letra.
- **Encabezado de sección = un título centrado** (`HeadRow`: H2 + bajada opcional). **Nada de etiquetas chicas arriba de los títulos ni subtítulos que repiten el título** (Franco: "tres títulos para decir lo mismo"). Antes de agregar una etiqueta, preguntate si el título ya lo dice. Metadatos tipo superíndice en mono (`.sup`: "Casa en Escobar ^255,67 m²").
- **El CTA es una celda en ladrillo** (`CtaCell`, degradé `--g-cta`, texto blanco, flecha de trazo, 48 px mínimo): un `<a>` real con su `data-cta`. **Una sola celda roja por pantalla**: la de la barra superior se apaga sola cuando hay otra a la vista (`frame.ts`). Cada sección termina en una (`EndRow`: celda centrada con la línea y el botón).
- **Todos los botones dicen lo mismo: "Quiero cotizar mi proyecto"** (`CTA` en `landing.ts`; en la barra, "Cotizá tu proyecto" / "Cotizar"). Llevan a la calculadora (el formulario), nunca a "agendar" directo.
- **La home termina en el cierre** (celda ladrillo): sin pie ni copyright. La política de privacidad va en chico debajo del botón del cierre (la pide la ley: el formulario junta datos).
- **Mucho rojo, siempre en degradé**: negro con el ladrillo en degradé (`.cell--glow`) en el hero, las cifras, las etapas, la frase de Quién soy y las celdas "Quiero algo así". **Franjas ladrillo a lo ancho** (`.band`, botón en hueso `.band__btn`): la solución de "Lo caro no es el proyecto", el testimonio y el cierre. Nunca dos a la vista a la vez: entre una y otra va una sección entera, y la sección de antes no termina en celda roja (por eso Quién soy no tiene `EndRow`: la sigue el testimonio).
- **Verde de apoyo, solo para lo que está bien**: `--verde-texto` en los checks (lo que incluye, "te va a servir si", "con proyecto"), `--c-verde` en el punto de estado "aprobada" y en el "en línea" de la videollamada. Nunca botones, títulos ni fondos grandes: el CTA es ladrillo. Sin amarillo ni azul.
- Datos clave (cifras, número de paso, sección activa) en `--ladrillo-texto` y en mono.
- Ladrillo puro (`--c-ladrillo`) en texto solo a 24 px o más; texto chico → `--ladrillo-texto`. `--c-hormigon` nunca es texto. Cuerpo mínimo 17 px (le habla a una pareja que invierte en su casa, no a diseñadores).
- Títulos en Archivo ancha (`font-stretch: 112 %`, 700–800); lo técnico (etiquetas, m², medidas, precios) en IBM Plex Mono.
- Ángulos rectos: radios de 2–4 px (8 px solo el pop-up del formulario y el video cuando queda chico en la esquina). Íconos de trazo 1,5 px, esquinas rectas (`Icon.astro`).
- La cota (`.cota`): máximo una por pantalla. Grilla de plano (`.cell--grid`, `.s-grid`): siempre tenue.
- Un solo H1 (hero). H2 por sección (`HeadRow`), H3 adentro. Contraste AA.
- El hero: arriba, a lo ancho, **la franja del filtro** (fondo hueso, texto grafito en mono, se desliza despacio, quieta con "reducir movimiento"): "Solo para quienes tienen lote en barrio abierto o cerrado del AMBA" (`hero.ticker`). Debajo, celda del titular (con la cota; en el celular sin cota) + celda CTA + línea en mono a la izquierda, a la derecha el video vertical con su ficha al lado ("Video · 3:30", título y qué cuenta, en `hero.video.aside`); en el celular, franja → título → video + ficha corta → botón (el alto del video sale del alto de la pantalla; al tocar play la ficha se va y el video toma la celda). El botón entra en la primera pantalla en 1280×720 y en 390×844 (también en 375×667).
- Celular: grilla de 2 columnas, barra superior logo + "Cotizar", barra fija "Quiero cotizar mi proyecto" después del hero (el aviso de cookies va arriba de ella: `--bar-h`), renders en carrusel con scroll-snap (1,15 a la vista).
- "De tu croquis a la planta profesional" (`03b-Sketch.astro`): comparador deslizable con un croquis real de un cliente y la planta que se dibujó. El croquis se limpia como un escaneo, nunca se redibuja ni se genera con IA (dejaría de ser real).
- Proyectos: carrusel grande solo para los que tienen imágenes; los demás van como fichas chicas ("También proyecté"), nunca lugares vacíos. Planos publicados siempre sin datos personales del rótulo (ver `src/assets/img/LEEME.md`).
- Animaciones al hacer scroll: solo un fade de 180 ms del contenido de cada celda, nada con "reducir movimiento".
- La web vende una cosa: la videollamada con Hernán. Cada sección termina en un botón al formulario.
- Pocos bloques de texto: lo que se pueda mostrar como lista, línea de tiempo, barra o ficha, no va en párrafo.
- Contadores: el valor final va en el HTML; el JS solo anima. Contenido crítico en HTML estático.
- Nada visual depende del evento `load` (el Pixel en el `<head>` lo demora).
- No agregar schema Review/AggregateRating hasta tener reseñas públicas verificables.

## Reglas del formulario y el tracking (lecciones de Víctor, ver CHANGELOG)
- La validación del navegador y la de las funciones es la MISMA (`form-steps.ts` + `lead.ts`): si no, el Pixel cuenta leads que nunca llegan a Sheets.
- Los campos opcionales (atribución, URLs, cookies, botón, preguntas de intención) nunca rechazan un lead.
- Envío con keepalive + reintentos + sendBeacon + reenvío pendiente; un 400 no se reintenta.
- Todas las llamadas a GHL de un envío entran en 9 s (Netlify corta a los 10 s). Upsert por API antes del webhook.
- Mismo `event_id` en Pixel y API de conversiones (`Lead`/`LeadSinTerreno` = id; `LeadCaliente` = id + `-hot`). "Rechazar" cookies = sin Pixel y sin CAPI: `fbq('consent','revoke')` **y** la web no llama a `fbq` (`tracking.ts → muted`). `?modo=prueba` = sin Pixel ni CAPI.
- El "Estado CRM" de Sheets son las etapas del pipeline de GHL (Completó formulario, Agendó, Cotizado, No se presentó, Vendido, Cerrado, Filtrado) + "Prueba" (solo Sheets). Cambiar uno implica `Code.gs → ESTADOS`, `ESTADO_CRM` y `docs/ghl-setup.json`: `tests/crm.test.ts` avisa si se desfasan.
- Cualquier campo nuevo que mande `ghl-lead` o `ghl-booking` se suma a `docs/ghl-setup.json` (el test avisa).
- Sin Google Analytics ni Microsoft Clarity.

## Comandos
- `npm run dev` · `npm run build` · `npm run preview` · `npm test`
- `npm run build && npm run local -- --mocks` → web + funciones + simuladores de Sheets/GHL/Meta en http://localhost:8788 (`/__mock/state` muestra lo que llegó).
- `npm run placeholders` regenera favicon, íconos, logo PNG y la imagen OG desde los SVG del manual.
- Verificar en 360 / 390 / 768 / 1280 / 1440 px antes de dar por terminado un cambio visual.
- Git: un commit por cambio/sección y una entrada en `CHANGELOG.md` (qué cambió, por qué y qué no cambia).
