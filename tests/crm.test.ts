import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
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
