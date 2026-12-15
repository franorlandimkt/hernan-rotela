import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import ghlLead from "../netlify/functions/ghl-lead.mts";
import { site } from "../src/data/site";
import { ESTADO_CRM } from "../src/scripts/lead";

/** Lista de estados de Code.gs (Apps Script no puede importar: se lee el archivo). */
const estadosDeSheets = (): string[] => {
  const src = readFileSync(new URL("../integrations/google-sheets/Code.gs", import.meta.url), "utf8");
  const m = src.match(/var ESTADOS = (\[[^\]]*\]);/);
  if (!m) throw new Error("No se encontró ESTADOS en Code.gs");
  return JSON.parse(m[1]);
};

describe("Estado CRM (Sheets)", () => {
  it("la lista de Code.gs incluye todo lo que escribe la web", () => {
    const estados = estadosDeSheets();
    for (const v of Object.values(ESTADO_CRM)) expect(estados).toContain(v);
  });

  it("los estados del embudo son los de Hernán, en orden, más Prueba (solo Sheets)", () => {
    expect(estadosDeSheets()).toEqual(["Completó formulario", "Agendó", "Cotizado", "No se presentó", "Vendido", "Cerrado", "Filtrado", "Prueba"]);
  });
});

/* ---------- docs/ghl-setup.json: lo que hay que crear en GHL tiene que coincidir con lo que manda el código ---------- */

const setup = JSON.parse(readFileSync(new URL("../docs/ghl-setup.json", import.meta.url), "utf8"));
/** Claves que ghl-lead espera como campos personalizados (su diagnóstico las lista cuando no hay token). */
const clavesDeGhlLead = async (): Promise<string[]> => {
  delete process.env.GHL_API_TOKEN;
  delete process.env.GHL_LOCATION_ID;
  const r = await ghlLead(new Request("https://habitar-rotela.netlify.app/.netlify/functions/ghl-lead?diagnostico=1"));
  return (await r.json()).claves_esperadas;
};

describe("docs/ghl-setup.json", () => {
  it("los campos personalizados son los que escriben ghl-lead (41) y ghl-booking (hora_llamada_local)", async () => {
    const esperadas = [...(await clavesDeGhlLead()), "hora_llamada_local"].sort();
    const enJson = setup.campos_personalizados.campos.map((c: { name: string }) => c.name).sort();
    expect(esperadas).toHaveLength(42);
    expect(enJson).toEqual(esperadas);
    expect(setup.campos_personalizados.cantidad).toBe(42);
  });

  it("nombre = clave, todos de texto (resumen, texto largo) y del modelo contacto", () => {
    for (const c of setup.campos_personalizados.campos) {
      expect(c.name).toMatch(/^[a-z0-9_]+$/);
      expect(c.fieldKey).toBe(`contact.${c.name}`);
      expect(c.model).toBe("contact");
      expect(c.dataType).toBe(c.name === "resumen" ? "LARGE_TEXT" : "TEXT");
    }
  });

  it("las etapas del pipeline son los estados de Sheets sin 'Prueba' (que solo existe en Sheets)", () => {
    expect(setup.pipeline.etapas).toEqual(estadosDeSheets().filter((e) => e !== "Prueba"));
  });

  it("calendario: 30 min (lo que dice la web), intervalo 30, buffer 15, 1 por horario", () => {
    expect(setup.calendario.duracion_minutos).toBe(site.call.minutes);
    expect(setup.calendario).toMatchObject({ nombre: "Videollamada con Hernán", intervalo_minutos: 30, buffer_minutos: 15, citas_por_horario: 1, confirmacion_automatica: true, permite_reagendar: true, permite_cancelar: true });
  });

  it("no lleva secretos ni IDs de cuentas (patrones, no valores: este archivo también va al repo)", () => {
    const todo = JSON.stringify(setup);
    expect(todo).not.toMatch(/\b(?=[A-Za-z0-9]*\d)(?=[A-Za-z0-9]*[A-Za-z])[A-Za-z0-9]{20}\b/); // forma de un Location ID de GHL
    expect(todo).not.toMatch(/\b\d{15,17}\b/); // forma de un ID de cuenta publicitaria o de Pixel
    expect(todo).not.toMatch(/pit-[0-9a-f-]{20,}|EAA[A-Za-z0-9]{20,}|leadconnectorhq\.com\/hooks/); // token de GHL, token de Meta, URL de webhook
  });
});
