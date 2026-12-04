// Pruebas automáticas del cálculo de los tests y del validador.
// Ejecutar: npm run pruebas   (usa el ejecutor de pruebas de Node, sin instalar nada)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { calcular, corteDe, hayAlerta } from '../src/tests/calculo.ts';
import { errores, erroresTests } from '../src/validar.ts';

const tests = JSON.parse(readFileSync(new URL('../src/config/tests.json', import.meta.url), 'utf-8'));
const consulta = JSON.parse(readFileSync(new URL('../src/config/consulta.json', import.meta.url), 'utf-8'));
const T = (id: string) => tests.lista.find((x: any) => x.id === id);

test('PHQ-9: suma, corte y alerta del ítem 9', () => {
  const t = T('phq9');
  const r = [1, 2, 1, 1, 0, 1, 2, 0, 1];
  const res = calcular(t, r);
  assert.equal(res.total, 9);
  assert.equal(corteDe<any>(t.cortes, res.total)!.etiqueta, 'Leve');
  assert.equal(hayAlerta(t.alertaItems, r), true);
  assert.equal(hayAlerta(t.alertaItems, [1, 2, 1, 1, 0, 1, 2, 0, 0]), false);
  assert.equal(calcular(t, Array(9).fill(3)).total, 27);
});

test('DASS-21: la subescala se multiplica por 2', () => {
  const t = T('dass-ansiedad');
  assert.equal(calcular(t, [1, 1, 1, 1, 1, 1, 1]).total, 14);
  assert.equal(corteDe<any>(t.cortes, 14)!.etiqueta, 'Moderada');
  assert.equal(calcular(t, Array(7).fill(3)).total, t.maximo);
});

test('ASRS v1.1: corte 12 de 24 (Ramos-Quiroga 2009)', () => {
  const t = T('asrs');
  assert.equal(calcular(t, [3, 2, 4, 1, 2, 1]).total, 13);
  assert.equal(corteDe<any>(t.cortes, 11)!.nivel, 0);
  assert.equal(corteDe<any>(t.cortes, 12)!.etiqueta, 'Algunos indicios');
  assert.equal(corteDe<any>(t.cortes, 14)!.etiqueta, 'Indicios compatibles con TDAH');
  assert.equal(calcular(t, Array(6).fill(4)).total, 24);
});

test('PCL-5: máximo 80 y alerta del ítem 16', () => {
  const t = T('pcl5');
  assert.equal(calcular(t, Array(20).fill(4)).total, 80);
  const r = Array(20).fill(0); r[15] = 1;
  assert.equal(hayAlerta(t.alertaItems, r), true);
});

test('VLQ: compuesto = media de importancia × consistencia', () => {
  const t = T('vlq');
  const res = calcular(t, Array(10).fill(10), Array(10).fill(5));
  assert.equal(res.total, 50);
  assert.equal(res.areas![0].discrepancia, 5);
});

test('TIPI: los ítems invertidos se puntúan 8 − respuesta', () => {
  const t = T('tipi');
  const res = calcular(t, Array(10).fill(7));
  for (const ra of res.rasgos!) assert.equal(ra.valor, 4); // 7 y (8−7)=1 → media 4
});

test('Cada test activo tiene cortes coherentes con su máximo', () => {
  for (const t of tests.lista.filter((x: any) => x.activo && x.cortes?.length)) {
    assert.equal(t.cortes[t.cortes.length - 1].hasta, t.maximo, `${t.id}: el último corte debe ser el máximo`);
    const hastas = t.cortes.map((k: any) => k.hasta);
    assert.deepEqual([...hastas].sort((a, b) => a - b), hastas, `${t.id}: cortes en orden`);
  }
});

test('Validador: el contenido actual es válido', () => {
  assert.deepEqual(errores(consulta, consulta), []);
  assert.deepEqual(erroresTests(tests, tests), []);
});

test('Validador: detecta campos que faltan o cambian de tipo', () => {
  const roto = JSON.parse(JSON.stringify(consulta));
  delete roto.portada;
  roto.contacto.whatsappNumero = 584162464877;
  const e = errores(consulta, roto);
  assert.ok(e.some((x) => x.includes('portada')));
  assert.ok(e.some((x) => x.includes('whatsappNumero')));
  assert.ok(erroresTests(tests, { lista: [{}] }).length > 0);
});
