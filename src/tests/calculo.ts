/*
 * Cálculo de los tests (puro: sin pantalla ni React), para poder probarlo con `npm run pruebas`.
 * Todo ocurre en el dispositivo del paciente.
 */
export type Respuestas = (number | null)[];

export interface TestCalculable {
  tipo: string;
  items: string[];
  multiplicador?: number;
  rasgos?: { nombre: string; items: number[]; invertidos: number[] }[];
}

export interface Resultado {
  total: number;
  areas?: { nombre: string; importancia: number; consistencia: number; discrepancia: number }[];
  rasgos?: { nombre: string; valor: number }[];
}

export function calcular(test: TestCalculable, r: Respuestas, r2: Respuestas = []): Resultado {
  if (test.tipo === 'vlq') {
    // VLQ (Wilson et al., 2010): compuesto = media de importancia × consistencia de las 10 áreas.
    const prod = test.items.map((_, i) => (r[i] ?? 0) * (r2[i] ?? 0));
    const compuesto = Math.round(prod.reduce((a, b) => a + b, 0) / test.items.length);
    const areas = test.items.map((nombre, i) => ({
      nombre,
      importancia: r[i] ?? 0,
      consistencia: r2[i] ?? 0,
      discrepancia: Math.max(0, (r[i] ?? 0) - (r2[i] ?? 0)),
    }));
    return { total: compuesto, areas };
  }
  if (test.tipo === 'tipi') {
    // TIPI: escala 1-7; los ítems invertidos se puntúan 8 − respuesta.
    const rasgos = (test.rasgos ?? []).map((ra) => {
      const vals = ra.items.map((i) => (ra.invertidos.includes(i) ? 8 - (r[i] ?? 4) : r[i] ?? 4));
      return { nombre: ra.nombre, valor: vals.reduce((a, b) => a + b, 0) / vals.length };
    });
    return { total: 0, rasgos };
  }
  // Suma simple (PHQ-9, DASS ×2, AAQ-II, PCL-5, ASRS).
  return { total: r.reduce<number>((a, b) => a + (b ?? 0), 0) * (test.multiplicador || 1) };
}

/** Corte que corresponde a una puntuación (el primero cuyo «hasta» la alcanza). */
export function corteDe<T extends { hasta: number }>(cortes: T[], total: number): T | null {
  if (!cortes.length) return null;
  return cortes.find((k) => total <= k.hasta) ?? cortes[cortes.length - 1];
}

/** ¿Alguna respuesta de riesgo (p. ej. ítem 9 del PHQ-9) es mayor que 0? */
export function hayAlerta(alertaItems: number[], r: Respuestas) {
  return alertaItems.some((i) => (r[i] ?? 0) > 0);
}
