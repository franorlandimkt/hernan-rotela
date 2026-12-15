# Lo que hay que crear para la prueba completa

Ya existen el Pixel de Meta y la subcuenta de GHL; el resto de la lista todavía no. La web funciona sin ello en modo prueba (`?modo=prueba`). Cuando esté todo, se carga y se prueba de punta a punta (punto 7). Ningún token ni secreto va al repo (es público): todo va en las variables de Netlify.

## 1. Sitio en Netlify
- Conectar el repo `franorlandimkt/hernan-rotela` (rama `main` cuando se mergee). Build y funciones ya están en `netlify.toml`.
- Subdominio sugerido: `habitar-rotela.netlify.app` (es el que está en `site.ts → url` mientras no haya dominio; si queda otro, cambiarlo ahí).

## 2. Dominio
- Comprarlo y apuntarlo a Netlify (Domain management → Add domain). Después, `site.ts → url` = `https://<dominio>`.

## 3. Google Sheets
- Planilla nueva "Leads HABITAR" + Apps Script con `integrations/google-sheets/Code.gs` → `setup()` → implementar como aplicación web (pasos en `integrations/google-sheets/README.md`).
- Variables de Netlify: `SHEETS_WEBHOOK_URL` y `SHEETS_SECRET`.

## 4. Meta
- **Pixel** "Pixel Rotela Hernan" (Business Manager de Hernán): **listo**, el ID ya está en `site.ts → metaPixelId`.
- Token de la API de conversiones (Administrador de eventos → el Pixel → Configuración → API de conversiones) → variable `META_CAPI_TOKEN` en Netlify. Lo carga Franco: no va en ningún archivo.
- Para probar: código de "Probar eventos" → `META_TEST_EVENT_CODE` (borrarla después).
- Eventos personalizados que va a recibir: `LeadCaliente`, `LeadSinTerreno`, `CotizacionVista`, `ClickAgendar`, `ClickWhatsApp`, `FormStart`, `FormStep`, `FormDisqualified`. Estándar: `PageView`, `Lead`, `Schedule`. Sugerencia: conversiones personalizadas para `LeadCaliente` (optimizar la pauta) y `LeadSinTerreno` (audiencia de nutrición). Solo `Lead`, `LeadCaliente` y `LeadSinTerreno` pasan también por la API de conversiones (con el mismo `event_id`); el resto es solo del Pixel.

## 5. Go High Level (subcuenta "Habitar Rotela Báez")
**La lista exacta (campos personalizados, pipeline, calendario, workflow y permisos del token) está en [`docs/ghl-setup.json`](ghl-setup.json).** Resumen:
- **42 campos personalizados de contacto**, todos Texto (`resumen`: Texto largo), con el nombre igual a la clave.
- **Pipeline** "Cotizaciones HABITAR" con las etapas: Completó formulario · Agendó · Cotizado · No se presentó · Vendido · Cerrado · Filtrado (las mismas que el "Estado CRM" de Sheets).
- **Calendario** "Videollamada con Hernán": 30 min, intervalo 30, buffer 15, 1 por horario, confirmación automática, permite reagendar y cancelar. Falta completar días y horarios de Hernán y el link de la videollamada → el ID va en `site.ts → ghlCalendarId` y el link de booking (respaldo) en `ghlCalendarUrl`.
- **Workflow** con disparador **Inbound Webhook** → su URL en `GHL_WEBHOOK_URL`.
- **Private Integration** con solo cuatro permisos (README, sección 5) → `GHL_API_TOKEN`. **Location ID** → `GHL_LOCATION_ID`.
- **External Tracking** (Settings → External Tracking) → el ID en `site.ts → ghlTrackingId` (opcional; si duplica contactos, dejarlo vacío).
- Diagnóstico: `/.netlify/functions/ghl-lead?diagnostico=1` revisa 41 campos y `/.netlify/functions/ghl-booking?diagnostico=1` revisa el 42.º (`hora_llamada_local`) y los horarios.

## 6. Datos que faltan en `site.ts`
`whatsapp` / `whatsappDisplay`, `email`, URLs y handles de TikTok, Instagram, Facebook (y YouTube si tiene), `video.src` y `bookedVideo.src` (archivos en `public/video/`, ver `LEEME.txt`).

## 7. Prueba completa (cuando esté todo)
El paso a paso, con lo que tiene que aparecer en Sheets, GHL, Meta y la agenda, está en **[`docs/prueba-punta-a-punta.md`](prueba-punta-a-punta.md)**.
