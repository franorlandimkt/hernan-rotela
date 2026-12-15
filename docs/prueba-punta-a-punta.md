# Prueba de punta a punta (Sheets, GHL, Meta y agenda)

Para hacer cuando existan: el sitio publicado en Netlify, la planilla con su Apps Script, el calendario y el workflow de GHL, y el token de la API de conversiones. Cada prueba dice **qué tiene que aparecer en cada lado**. Si algo no aparece, abajo está dónde mirar.

**Ojo con GHL:** lo que pasa con las oportunidades (etapas del pipeline) y los avisos lo decide el **workflow** que arma Franco en GHL (ramas sugeridas en [`ghl-setup.json`](ghl-setup.json) → `workflow`), no el código de la web. El código garantiza que el contacto llegue con todos los campos y que el webhook se dispare.

**Lo que ya se probó sin cuentas** (no hace falta repetirlo): los 81 tests (`npm test`) y el recorrido completo en el navegador contra los simuladores (`npm run local -- --mocks`) con "acepta cookies + anuncio + agenda", "rechaza cookies", "sin lote", "modo prueba" y "descarte por regularización". Lo que sigue es lo que solo se puede ver con las cuentas reales.

## Qué evento sale de dónde

| Evento | Navegador (Pixel) | Servidor (API de conversiones) |
|---|---|---|
| `Lead` | sí | sí, mismo `event_id` |
| `LeadCaliente` | sí (`event_id` + `-hot`) | sí, mismo `event_id` + `-hot` |
| `LeadSinTerreno` (en vez de Lead) | sí | sí, mismo `event_id` |
| `PageView`, `FormStart`, `FormStep`, `FormDisqualified`, `CotizacionVista`, `ClickAgendar`, `ClickWhatsApp`, `Schedule` | sí | no |

Cada dato personal va hasheado a Meta (`em`, `ph`, `fn` y `ln` por separado); `fbp`, `fbc`, IP y user agent van como los manda el navegador.

## 0. Antes de empezar

1. En Netlify están cargadas `SHEETS_WEBHOOK_URL`, `SHEETS_SECRET`, `META_CAPI_TOKEN`, `GHL_API_TOKEN`, `GHL_LOCATION_ID`, `GHL_WEBHOOK_URL` (README, sección 5) y `site.ts` tiene `ghlCalendarId`.
2. Administrador de eventos → el Pixel → **Probar eventos**: copiá el código `TEST…` y cargalo en Netlify como `META_TEST_EVENT_CODE`. **Trigger deploy.** Dejá esa pestaña abierta.
3. Tené a mano la planilla, GHL (Contactos, Oportunidades y Calendarios) y el Pixel Helper de Chrome si lo tenés.

## 1. Diagnósticos (no escriben nada; el primero, con `&prueba=1`, escribe una fila)

Reemplazá `<sitio>` por el dominio de Netlify.

| URL | Tiene que decir |
|---|---|
| `<sitio>/.netlify/functions/submit-lead?diagnostico=1&prueba=1` | `google_sheets: OK…`, `pixel: OK: 1587993733104852`, `META_CAPI_TOKEN: cargada`, `META_TEST_EVENT_CODE: CARGADA…` y `fila_de_prueba: ESCRITA` (aparece una fila "PRUEBA" en la hoja Leads: borrala) |
| `<sitio>/.netlify/functions/ghl-lead?diagnostico=1` | las 3 variables `cargada` y `campos_personalizados: OK: 41 de 41…` con `sin_campo_en_ghl` vacío |
| `<sitio>/.netlify/functions/ghl-booking?diagnostico=1` | `calendario` con el ID, `horarios: OK: N horarios libres…` y `campo_hora_llamada_local: OK` (con esto están los 42 campos) |

## 2. Modo prueba: todo funciona y Meta no se entera

Abrí `<sitio>/?modo=prueba&utm_source=facebook&utm_medium=paid&utm_campaign=prueba&fbclid=PRUEBA1`, completá el formulario con un barrio cerrado y lote, mirá el precio y agendá un horario.

| Dónde | Qué tiene que aparecer |
|---|---|
| Pantalla | Precio (ej. USD 8.000 – USD 11.500) → agenda → `/llamada-agendada` con el día y la hora |
| Sheets | Una fila nueva con **Estado CRM = `Prueba`**, Tipo de lead `Con lote`, Origen `Pauta Meta` y el `event_id` |
| GHL → Contactos | El contacto con los campos personalizados llenos y **`test` = `true`** |
| GHL → Calendarios | Una cita **"[PRUEBA] Videollamada con …"** a la hora elegida; el contacto con `hora_llamada_local` |
| GHL → Workflow | El webhook corrió (Historial de ejecución) y la rama `test = true` no avisó a nadie |
| Meta → Probar eventos | **Nada**, ni del navegador ni del servidor. Pixel Helper: sin Pixel |

## 3. De verdad, aceptando cookies (con `META_TEST_EVENT_CODE`)

Sin `?modo=prueba`, en una ventana nueva y con parámetros de anuncio: `<sitio>/?utm_source=facebook&utm_medium=paid&utm_campaign=camp&utm_term=conjunto&utm_content=anuncio&campaign_id=111&adset_id=222&ad_id=333&placement=Instagram_Reels&fbclid=PRUEBA2`. Tocá **Aceptar** en las cookies y hacé el recorrido completo (con lote, "Proyecto completo con plano municipal", agendar).

| Dónde | Qué tiene que aparecer |
|---|---|
| Meta → Probar eventos, **navegador** | `PageView`, `FormStart`, un `FormStep` por pregunta, `Lead`, `LeadCaliente`, `CotizacionVista`, `ClickAgendar`, `Schedule` |
| Meta → Probar eventos, **servidor** | `Lead` y `LeadCaliente`. Cada uno tiene que verse **deduplicado con el del navegador** (un solo evento "navegador y servidor"). Si aparecen separados, el `event_id` no coincide: es el problema que hay que arreglar antes de pautar |
| Meta → detalle de `Lead` (servidor) | Parámetros de coincidencia: correo, teléfono, nombre, apellido, país, `fbp`, `fbc`, IP y user agent (los datos personales, hasheados); y los datos propios (`tipo_proyecto`, `m2`, `etapas`, `precio_estimado`…) |
| Sheets | **Estado CRM = `Completó formulario`**, Tipo de lead `Con lote`, Lead caliente `Sí`, Botón de origen `Portada (hero)`, Origen `Pauta Meta`, utm, `campaign_id`, `adset_id`, `ad_id`, placement, `fbclid`, Cookies aceptadas `Sí` |
| GHL → Contactos | El contacto con los 41 campos (los vacíos, vacíos) y `test = false`; `event_id` igual al de Sheets |
| GHL → Oportunidades | Una oportunidad en **Completó formulario**, y después **Agendó** cuando se agenda (si el workflow está armado así) |
| GHL → Calendarios | La cita en el horario elegido, confirmada, con la confirmación al cliente (hora local) y los links de reagendar y cancelar funcionando |
| `/llamada-agendada` | El día y la hora agendados |

## 4. Rechazando cookies

Ventana privada nueva, mismo link de anuncio, tocá **Rechazar** y completá el formulario con lote.

| Dónde | Qué tiene que aparecer |
|---|---|
| Meta → Probar eventos | Solo el `PageView` de la entrada (el Pixel arranca antes de que la persona elija). **Ningún otro evento, ni del navegador ni del servidor** |
| Sheets | La fila igual, con **Cookies aceptadas = `No`** |
| GHL | El contacto igual, con `cookies_aceptadas = false` |

## 5. Sin terreno

Mismo recorrido, eligiendo "Todavía no, lo estoy buscando".

| Dónde | Qué tiene que aparecer |
|---|---|
| Meta → Probar eventos | `LeadSinTerreno` (navegador + servidor, deduplicados). **Ni `Lead` ni `LeadCaliente`** |
| Sheets | **Estado CRM = `Filtrado`**, Tipo de lead `Sin terreno`, Lead caliente `No` |
| GHL | `tipo_lead = Sin terreno`, oportunidad en **Filtrado**, sin cita |
| Pantalla | Precio y redes, sin agenda |

## 6. Descarte por "Regularizar o medir algo ya construido"

Meta → Probar eventos (navegador): `FormDisqualified` con `reason = regularizacion`. En Sheets, GHL y el servidor: **nada**.

## 7. Horario ocupado (opcional)

Con dos ventanas abiertas en la agenda, agendá el mismo horario en las dos: la segunda tiene que enterarse de que ya no está libre y mostrar los horarios de nuevo.

## 8. Limpieza (no te la saltees)

1. Borrar las filas "Prueba"/"PRUEBA" de la hoja, y los contactos, oportunidades y citas de prueba en GHL.
2. **Borrar la variable `META_TEST_EVENT_CODE` de Netlify y hacer Trigger deploy.** Mientras exista, los eventos del servidor no cuentan para la pauta.
3. Volver a abrir `submit-lead?diagnostico=1`: tiene que decir `META_TEST_EVENT_CODE: no (bien)`.

## Lo que esta prueba no cubre
- `ClickWhatsApp`: necesita el WhatsApp de Hernán cargado en `site.ts`.
- External Tracking de GHL: necesita `ghlTrackingId`.
- El corte real de Meta con "Rechazar" (prueba 4): en los simuladores se comprobó que la web no manda nada después del rechazo y que `fbq('consent','revoke')` se ejecuta; que `fbevents.js` también lo respete se ve solo en Probar eventos.

## Si algo no aparece
- Netlify → **Logs → Functions**: `submit-lead`, `ghl-lead`, `ghl-booking`. Un lead que no se pudo guardar queda completo en el log (`LEAD NO GUARDADO`, `NO LLEGÓ A GHL`).
- `[submit-lead] Meta respondió 400/403…` → token o permiso de la API de conversiones; el lead igual quedó en Sheets.
- Contacto de GHL sin campos → faltan permisos del token o campos sin crear: `ghl-lead?diagnostico=1` dice cuáles.
- La agenda cae al respaldo → mirá `ghl-booking?diagnostico=1`.
