/*
 * Validación del contenido antes de guardarlo o importarlo desde el panel.
 * Compara la forma del borrador con la de referencia (el JSON que ya funciona):
 * si falta un campo o cambia de tipo, NO se guarda y se explica qué falta.
 * Así un JSON incompleto nunca deja la web en blanco.
 */
type Json = unknown;

const tipo = (x: Json) => (Array.isArray(x) ? 'lista' : x === null ? 'vacío' : typeof x === 'object' ? 'grupo' : typeof x);
const NOMBRE_TIPO: Record<string, string> = { string: 'texto', number: 'número', boolean: 'sí/no', lista: 'lista', grupo: 'grupo' };

/** Campos que pueden faltar sin romper nada (ayudas del panel y campos propios de un test concreto). */
const OPCIONALES = new Set(['_ayuda', 'rasgos', 'aviso', 'escala', 'alertaItems', 'multiplicador', 'maximo', 'cortes']);

export function errores(ref: Json, valor: Json, ruta = 'contenido', limite = 8): string[] {
  const out: string[] = [];
  const visitar = (r: Json, v: Json, camino: string) => {
    if (out.length >= limite) return;
    const tr = tipo(r);
    const tv = tipo(v);
    if (tr !== tv) {
      out.push(`«${camino}» debería ser ${NOMBRE_TIPO[tr] ?? tr} y es ${NOMBRE_TIPO[tv] ?? tv}.`);
      return;
    }
    if (tr === 'grupo') {
      const ro = r as Record<string, Json>;
      const vo = v as Record<string, Json>;
      for (const k of Object.keys(ro)) {
        if (k.startsWith('_') || OPCIONALES.has(k)) continue;
        if (!(k in vo)) out.push(`Falta «${camino}.${k}».`);
        else visitar(ro[k], vo[k], `${camino}.${k}`);
      }
    } else if (tr === 'lista') {
      const ra = r as Json[];
      const va = v as Json[];
      if (ra.length && tipo(ra[0]) === 'grupo') va.forEach((x, i) => visitar(ra[0], x, `${camino}[${i + 1}]`));
    }
  };
  visitar(ref, valor, ruta);
  return out;
}

/** Validación de tests: cada test debe tener los campos comunes a todos. */
export function erroresTests(ref: { lista: Record<string, Json>[] } & Record<string, Json>, valor: any): string[] {
  if (!valor || !Array.isArray(valor.lista)) return ['Falta la lista de tests.'];
  const comunes = Object.keys(ref.lista[0]).filter((k) => ref.lista.every((t) => k in t) && !OPCIONALES.has(k));
  const out: string[] = [];
  valor.lista.forEach((t: any, i: number) => {
    for (const k of comunes) if (!(k in (t ?? {}))) out.push(`Al test ${i + 1} le falta «${k}».`);
    if (t && !Array.isArray(t.items)) out.push(`El test ${i + 1} no tiene preguntas.`);
  });
  if (typeof valor.avisoGeneral !== 'string') out.push('Falta el aviso general de los tests.');
  return out.slice(0, 8);
}
