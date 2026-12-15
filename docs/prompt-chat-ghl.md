# Prompt para crear lo de GHL desde el chat

Se pega en un chat de Claude que tenga el conector de GoHighLevel. Es autosuficiente; la fuente de verdad es [`ghl-setup.json`](ghl-setup.json). No lleva IDs ni tokens (este archivo va al repo): el chat encuentra la subcuenta por nombre.

---

Sos mi asistente para armar la configuración de Go High Level de la web de Hernán Rotela (marca HABITAR · Rotela Báez). Trabajá SOLO en la subcuenta **"Habitar Rotela Báez"** (buscala con la lista de locations; si hay dudas, mostrámela y esperá mi confirmación). No toques ninguna otra subcuenta.

## Reglas
1. Antes de crear nada, listá lo que ya existe en la subcuenta (campos personalizados de contacto, pipelines, calendarios) y mostrame qué falta. No dupliques ni borres nada existente.
2. Creá solo lo de este mensaje. No armes workflows, no mandes mensajes a contactos, no crees contactos ni citas de prueba, no cambies integraciones ni tokens.
3. Si una operación de la API no existe o falla, no improvises: decime qué pasó y qué tengo que hacer a mano en la pantalla de GHL.
4. Español rioplatense, con voseo. Al terminar, dame un resumen corto: qué creaste (con sus IDs), qué ya existía, qué falló.

## 1. Campos personalizados de contacto (42)
Modelo: contacto. Cada campo se llama **exactamente igual que su clave** (minúsculas, guion bajo, sin espacios ni acentos): GHL arma la clave `contact.<nombre>`. Tipo **Texto** (TEXT) para todos, salvo `resumen`, que es **Texto largo** (LARGE_TEXT). No uses listas desplegables ni casillas: es a propósito.

- Respuestas del formulario: tipo_proyecto, tiene_lote, provincia, partido, dentro_radio, direccion_obra, m2, etapas, precio_estimado, cuando_arranca, quien_decide
- Calificación: califica, lead_caliente, tipo_lead, test
- Atribución: origen, boton_origen, utm_source, utm_medium, utm_campaign, utm_content, utm_term, campaign_id, adset_id, ad_id, placement, fbclid, url_pagina, url_entrada, referrer
- Meta: fbp, fbc, event_id, cookies_aceptadas
- Contexto: dispositivo, ubicacion_ip, pais_whatsapp, fecha, consentimiento_whatsapp, consentimiento_fecha_hora, resumen (Texto largo)
- Agenda: hora_llamada_local

Al terminar, listá los campos de contacto de la subcuenta y verificá que estén los 42 con su clave `contact.<nombre>` y su tipo. Mostrame una tabla nombre / clave / tipo.

## 2. Pipeline
Nombre: **Cotizaciones HABITAR**. Etapas, en este orden exacto: Completó formulario · Agendó · Cotizado · No se presentó · Vendido · Cerrado · Filtrado.
Si la API no permite crear pipelines, decímelo y pasame estos nombres para cargarlos a mano.

## 3. Calendario
Antes de crearlo, **preguntame** (no inventes): (a) qué días y franjas horarias atiende Hernán, (b) qué usuario de la subcuenta es Hernán, (c) si la videollamada es por Google Meet, Zoom u otro, y (d) cuántas horas de aviso mínimo se necesitan para agendar. Con esas respuestas:
- Nombre: **Videollamada con Hernán**
- Duración 30 minutos · intervalo entre horarios 30 minutos · descanso (buffer) de 15 minutos después de cada llamada
- 1 cita por horario · confirmación automática · permite reagendar · permite cancelar
- Zona horaria America/Argentina/Buenos_Aires
- Que se pueda reservar con al menos 21 días hacia adelante
Al terminar dame el **ID del calendario** y su **link de reserva** (los necesito para cargarlos en la web), y confirmá que `free-slots` devuelve horarios.

## 4. Lo que no podés hacer (lo hago yo)
El token del Private Integration (Edit Contacts, View Custom Fields, View Calendars, Edit Calendar Events), el workflow con Inbound Webhook y las variables de Netlify los hago yo a mano. Si hace falta algo más, avisame.
