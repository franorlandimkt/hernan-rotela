/**
 * API de conversiones de Meta (netlify/functions/submit-lead.mts), sin red: `fetch` está simulado, así que
 * nada sale hacia Meta ni Google. Verifica lo que importa para que Meta deduplique y para la privacidad:
 * mismo event_id que el Pixel, datos hasheados (em, ph, fn y ln por separado), "Rechazar cookies" y modo
 * prueba sin envío, y que el token no aparezca en la URL ni en los logs.
 */
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler from "../netlify/functions/submit-lead.mts";
import { site } from "../src/data/site";
import { ETAPAS, PROV_BA, TERRENOS, TIPOS } from "../src/content/form-steps";

const sha = (v: string) => createHash("sha256").update(v).digest("hex");
const TOKEN = "TOKEN_FALSO_SOLO_PARA_TESTS_0123456789";
const SHEETS_URL = "https://script.google.com/macros/s/AKfycbxTEST/exec";
const EVENT_ID = "3f2b8c1e-7a4d-4e5f-9b6a-1c2d3e4f5a6b";

const lead = {
  tipo: TIPOS.barrio.value,
  terreno: TERRENOS.si.value,
  provincia: PROV_BA,
  partido: "Pilar",
  direccion: "Solo el proyecto",
  m2: "200 a 300 m²",
  etapas: ETAPAS.find((e) => e.key === "completo")!.value,
  cuando: "En 1 a 3 meses",
  decide: "Con mi pareja",
  nombre: "Maria Laura Gomez Perez",
  email: "Maria.Gomez@Example.com",
  pais_codigo: "54",
  whatsapp_num: "11 2345 6789",
  modelo: "hero",
  event_id: EVENT_ID,
  event_source_url: "https://habitar-rotela.netlify.app/",
  fbp: "fb.1.1700000000000.9876543210",
  fbc: "fb.1.1700000000000.AbCdEfGh",
  utm_source: "facebook",
  utm_medium: "paid",
  consent: true,
  prueba: false,
};

interface Call {
  url: string;
  body: Record<string, any>;
}
let calls: Call[];
let logs: string[];

beforeEach(() => {
  calls = [];
  logs = [];
  for (const k of ["META_PIXEL_ID", "META_GRAPH_BASE", "META_TEST_EVENT_CODE"]) delete process.env[k];
  process.env.META_CAPI_TOKEN = TOKEN;
  process.env.SHEETS_WEBHOOK_URL = SHEETS_URL;
  process.env.SHEETS_SECRET = "secreto-de-test";
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      const body = init?.body ? JSON.parse(String(init.body)) : {};
      calls.push({ url: String(url), body });
      return new Response(JSON.stringify(String(url).includes("graph.facebook.com") ? { events_received: 1 } : { ok: true }), { status: 200 });
    }),
  );
  for (const m of ["info", "warn", "error", "log"] as const) vi.spyOn(console, m).mockImplementation((...a) => void logs.push(a.map(String).join(" ")));
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const send = (over: Record<string, unknown> = {}) =>
  handler(
    new Request("https://habitar-rotela.netlify.app/.netlify/functions/submit-lead", {
      method: "POST",
      headers: { "content-type": "application/json", "user-agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)", "x-nf-client-connection-ip": "190.1.2.3" },
      body: JSON.stringify({ ...lead, ...over }),
    }),
  );
const meta = () => calls.filter((c) => c.url.includes("graph.facebook.com"));
const sheets = () => calls.filter((c) => c.url === SHEETS_URL);

describe("API de conversiones: con lote", () => {
  it("manda Lead + LeadCaliente al Pixel de Hernán, con el mismo event_id que el navegador", async () => {
    const r = await send();
    expect(r.status).toBe(200);
    expect(await r.json()).toMatchObject({ ok: true, event_id: EVENT_ID });
    expect(meta()).toHaveLength(1);
    const { url, body } = meta()[0];
    expect(url).toBe(`https://graph.facebook.com/v26.0/${site.metaPixelId}/events`);
    expect(site.metaPixelId).toBe("1587993733104852");
    expect(body.data.map((e: any) => [e.event_name, e.event_id])).toEqual([
      ["Lead", EVENT_ID],
      ["LeadCaliente", `${EVENT_ID}-hot`],
    ]);
    for (const e of body.data) expect(e).toMatchObject({ action_source: "website", event_source_url: lead.event_source_url });
  });

  it("hashea em, ph, fn y ln (por separado) y manda fbp / fbc / IP / user agent", async () => {
    await send();
    const u = meta()[0].body.data[0].user_data;
    expect(u.em).toEqual([sha("maria.gomez@example.com")]);
    expect(u.ph).toEqual([sha("5491123456789")]);
    expect(u.fn).toEqual([sha("maria")]);
    expect(u.ln).toEqual([sha("laura gomez perez")]);
    expect(u.country).toEqual([sha("ar")]);
    expect(u.fbp).toBe(lead.fbp);
    expect(u.fbc).toBe(lead.fbc);
    expect(u.client_ip_address).toBe("190.1.2.3");
    expect(u.client_user_agent).toContain("iPhone");
  });

  it("ningún dato personal viaja en claro a Meta (solo IP, user agent, fbp y fbc)", async () => {
    await send();
    const todo = JSON.stringify(meta()[0].body.data);
    for (const claro of ["maria", "gomez", "perez", "example.com", "1123456789", "23456789"]) expect(todo.toLowerCase()).not.toContain(claro);
  });

  it("el token va en el cuerpo del POST: ni en la URL ni en los logs", async () => {
    await send();
    expect(meta()[0].body.access_token).toBe(TOKEN);
    expect(meta()[0].url).not.toContain(TOKEN);
    expect(logs.join("\n")).not.toContain(TOKEN);
  });

  it("sin META_TEST_EVENT_CODE no manda test_event_code; con el código, lo manda", async () => {
    await send();
    expect(meta()[0].body).not.toHaveProperty("test_event_code");
    calls = [];
    process.env.META_TEST_EVENT_CODE = "TEST12345";
    await send();
    expect(meta()[0].body.test_event_code).toBe("TEST12345");
  });

  it("si Meta falla, el lead igual queda en Sheets y el token no aparece en el log", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string, init?: RequestInit) => {
        calls.push({ url: String(url), body: init?.body ? JSON.parse(String(init.body)) : {} });
        return String(url).includes("graph.facebook.com") ? new Response(JSON.stringify({ error: { message: "Invalid OAuth access token" } }), { status: 400 }) : new Response(JSON.stringify({ ok: true }), { status: 200 });
      }),
    );
    const r = await send();
    expect(r.status).toBe(200);
    expect(sheets()).toHaveLength(1);
    expect(logs.join("\n")).toContain("Meta respondió 400");
    expect(logs.join("\n")).not.toContain(TOKEN);
  });
});

describe("API de conversiones: sin lote, rechazo de cookies y modo prueba", () => {
  it("sin terreno: solo LeadSinTerreno con el mismo event_id (no es Lead ni LeadCaliente)", async () => {
    await send({ terreno: TERRENOS.no.value });
    expect(meta()[0].body.data.map((e: any) => [e.event_name, e.event_id])).toEqual([["LeadSinTerreno", EVENT_ID]]);
  });

  it("'solo un plano para el albañil': Lead sin LeadCaliente", async () => {
    await send({ etapas: ETAPAS.find((e) => e.key === "albanil")!.value });
    expect(meta()[0].body.data.map((e: any) => e.event_name)).toEqual(["Lead"]);
  });

  it("'Rechazar' cookies: el lead se guarda en Sheets pero NO se manda nada a Meta", async () => {
    const r = await send({ consent: false });
    expect(r.status).toBe(200);
    expect(meta()).toHaveLength(0);
    expect(sheets()).toHaveLength(1);
    expect(sheets()[0].body.lead["Cookies aceptadas"]).toBe("No");
  });

  it("modo prueba: fila 'Prueba' en Sheets y nada a Meta", async () => {
    await send({ prueba: true });
    expect(meta()).toHaveLength(0);
    expect(sheets()[0].body.lead["Estado CRM"]).toBe("Prueba");
  });

  it("honeypot lleno: responde OK sin guardar ni mandar nada", async () => {
    const r = await send({ hr_k9: "soy un bot" });
    expect(r.status).toBe(200);
    expect(calls).toHaveLength(0);
  });

  it("sin META_CAPI_TOKEN: no llama a Meta pero el lead se guarda igual", async () => {
    delete process.env.META_CAPI_TOKEN;
    const r = await send();
    expect(r.status).toBe(200);
    expect(meta()).toHaveLength(0);
    expect(sheets()).toHaveLength(1);
  });
});

describe("Estado CRM y atribución en la fila de Sheets", () => {
  it("con lote → Completó formulario · sin terreno → Filtrado", async () => {
    await send();
    await send({ terreno: TERRENOS.no.value, event_id: "4f2b8c1e-7a4d-4e5f-9b6a-1c2d3e4f5a6b" });
    expect(sheets().map((c) => c.body.lead["Estado CRM"])).toEqual(["Completó formulario", "Filtrado"]);
  });
  it("Origen 'Pauta Meta' con utm_medium=paid y mismo event_id en la fila", async () => {
    await send();
    expect(sheets()[0].body.lead).toMatchObject({ Origen: "Pauta Meta", event_id: EVENT_ID });
  });
});

describe("Pixel del navegador (13-Form.astro): mismos event_id que la API de conversiones", () => {
  // Si alguien cambia estas tres líneas sin cambiar submit-lead, Meta deja de deduplicar y cuenta cada lead doble.
  const form = readFileSync(new URL("../src/components/sections/13-Form.astro", import.meta.url), "utf8");
  it("Lead, LeadCaliente (-hot) y LeadSinTerreno usan el event_id del envío", () => {
    expect(form).toContain('track("Lead", eventId)');
    expect(form).toContain('trackCustom("LeadCaliente", `${eventId}-hot`)');
    expect(form).toContain('trackCustom("LeadSinTerreno", eventId)');
    expect(form).toContain("event_id: eventId");
  });
});
