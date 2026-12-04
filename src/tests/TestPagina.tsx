import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, MessageCircle, RotateCcw, Info, AlertTriangle, PhoneCall, CheckCircle2 } from 'lucide-react';
import { useContenido, type Test } from '../contenido';
import { useContacto, btnAmarillo, btnBlanco, pildora } from '../ui';
import { calcular, corteDe, hayAlerta, type Respuestas } from './calculo';

/*
 * Aplicación de un test autoaplicado. Todo ocurre en el dispositivo del paciente:
 * las respuestas viven solo en la memoria de esta pantalla y desaparecen al salir.
 */

const COLORES_NIVEL = ['#2E9E6B', '#6BD4FF', '#FFE571', '#F59E0B', '#DC2626'];

export default function TestPagina({ test }: { test: Test }) {
  const { c, t } = useContenido();
  const abrirContacto = useContacto();
  const esVLQ = test.tipo === 'vlq';
  const n = test.items.length;
  const pasos = esVLQ ? n * 2 : n;

  const [paso, setPaso] = useState(-1); // -1 = portada del test
  const [r, setR] = useState<Respuestas>(() => Array(n).fill(null));
  const [r2, setR2] = useState<Respuestas>(() => Array(n).fill(null));
  const [incluir, setIncluir] = useState(false);

  const terminado = paso >= pasos;
  const fase = esVLQ && paso >= n ? 2 : 1;
  const idx = esVLQ ? paso % n : paso;
  const escala = esVLQ ? Array.from({ length: 10 }, (_, i) => ({ valor: i + 1, texto: String(i + 1) })) : test.escala;
  const actual = fase === 2 ? r2[idx] : r[idx];

  const responder = (v: number) => {
    if (fase === 2) setR2((x) => x.map((y, i) => (i === idx ? v : y)));
    else setR((x) => x.map((y, i) => (i === idx ? v : y)));
    // Avanza solo desde ESTA pregunta: un doble toque no puede saltarse la siguiente (p. ej. el ítem 9 del PHQ-9).
    const desde = paso;
    setTimeout(() => setPaso((p) => (p === desde ? p + 1 : p)), 220);
  };

  const res = useMemo(() => (terminado ? calcular(test as any, r, r2) : null), [terminado, test, r, r2]);
  const corte = res ? corteDe(test.cortes, res.total) : null;
  const alerta = hayAlerta(test.alertaItems, r);
  const PF = c.tests.preguntasFuncionales;
  const [funcional, setFuncional] = useState<string[]>(() => PF.lista.map(() => ''));

  const reiniciar = () => { setR(Array(n).fill(null)); setR2(Array(n).fill(null)); setPaso(-1); setIncluir(false); setFuncional(PF.lista.map(() => '')); };
  const textoFuncional = () =>
    PF.lista.map((q, i) => (funcional[i]?.trim() ? ` ${q} ${funcional[i].trim().slice(0, 200)}` : '')).join('');

  const resumenParaMensaje = () => {
    if (!res) return '';
    if (corte) return ` Resultado: ${res.total} (${corte.etiqueta}).`;
    if (res.rasgos) return ' ' + (res as any).rasgos.map((x: any) => `${x.nombre} ${x.valor.toFixed(1)}`).join(', ') + '.';
    return '';
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <a href="#tests" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4D76B4] hover:underline mb-6 py-1">
        <ArrowLeft className="w-4 h-4" /> Volver a los tests
      </a>

      <div className="bg-white rounded-3xl border border-[#91A7BB]/30 shadow-xl p-6 sm:p-10 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full border-8 border-[#6BD4FF]/15 pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full border-4 border-[#FFE571]/30 pointer-events-none" />

        {/* Portada del test */}
        {paso === -1 && (
          <div className="relative space-y-5 animate-in fade-in duration-300">
            <div className={pildora}>{test.area}</div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#2A2A2A]">{test.titulo}</h1>
            <p className="text-sm font-semibold text-[#5F7389] -mt-2">{test.nombre}</p>
            <p className="text-base text-[#2A2A2A]/80 leading-relaxed">{test.descripcion}</p>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="px-2.5 py-1 rounded-full bg-[#FFE571] text-[#2A2A2A]">{test.minutos} min</span>
              <span className="px-2.5 py-1 rounded-full bg-[#4D76B4]/10 text-[#3D629A]">{n} {esVLQ ? 'áreas' : 'preguntas'}</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#91A7BB]/10 border border-[#91A7BB]/20 text-sm text-[#2A2A2A]/85 leading-relaxed">{test.instruccion}</div>
            {(test as any).aviso && (
              <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex gap-2">
                <Info className="w-4 h-4 flex-shrink-0 mt-0.5" /> {(test as any).aviso}
              </div>
            )}
            <p className="text-xs text-[#5F7389]">{t.avisoGeneral}</p>
            <p className="text-xs text-[#2A2A2A]/80">
              {c.tests.consentimiento} <a href="#/privacidad" className="font-bold text-[#4D76B4] underline">{c.pie.enlacePrivacidad}</a>.
            </p>
            <button onClick={() => setPaso(0)} className={btnAmarillo}>
              Empezar <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Preguntas */}
        {paso >= 0 && !terminado && (
          <div className="relative space-y-6" key={paso}>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-[#5F7389]">
                <span>{esVLQ ? (fase === 1 ? 'Parte 1 · Importancia' : 'Parte 2 · Consistencia') : test.siglas}</span>
                <span className="tabular-nums">{paso + 1} / {pasos}</span>
              </div>
              <div
                className="h-2 rounded-full bg-[#91A7BB]/15 overflow-hidden"
                role="progressbar" aria-valuemin={0} aria-valuemax={pasos} aria-valuenow={paso + 1}
                aria-label={`Pregunta ${paso + 1} de ${pasos}`}
              >
                <div className="h-full rounded-full bg-gradient-to-r from-[#4D76B4] to-[#6BD4FF] transition-all duration-500" style={{ width: `${(paso / pasos) * 100}%` }} />
              </div>
            </div>

            {esVLQ && (
              <p className="text-xs text-[#2A2A2A]/70">
                {fase === 1 ? '¿Qué tan importante es esta área para ti? (1 = nada, 10 = muy importante)' : 'Durante la semana pasada, ¿qué tan consistentes fueron tus acciones con este valor? (1 = nada, 10 = totalmente)'}
              </p>
            )}

            {!esVLQ && (
              <details className="text-xs text-[#2A2A2A]/75 group">
                <summary className="cursor-pointer font-semibold text-[#4D76B4] py-1 inline-block">{c.tests.verInstruccion}</summary>
                <p className="mt-1 p-3 rounded-xl bg-[#91A7BB]/10 leading-relaxed">{test.instruccion}</p>
              </details>
            )}

            <h2 className="text-xl sm:text-2xl font-bold text-[#2A2A2A] leading-snug animate-in fade-in slide-in-from-right-4 duration-300">
              {test.items[idx]}
            </h2>

            <div className={esVLQ ? 'grid grid-cols-5 sm:grid-cols-10 gap-2' : 'grid gap-2.5'} role="radiogroup" aria-label="Respuestas">
              {escala.map((o, k) => (
                <button
                  key={o.valor}
                  role="radio"
                  aria-checked={actual === o.valor}
                  onClick={() => responder(o.valor)}
                  style={{ animationDelay: `${k * 40}ms` }}
                  className={`animate-in fade-in slide-in-from-bottom-2 duration-300 fill-mode-both text-left rounded-2xl border transition-all ${
                    esVLQ ? 'py-3 text-center font-black text-lg tabular-nums' : 'px-4 py-3.5 text-sm font-semibold flex items-center gap-3'
                  } ${
                    actual === o.valor
                      ? 'bg-[#4D76B4] text-white border-[#4D76B4] shadow-md'
                      : 'bg-white text-[#2A2A2A] border-[#91A7BB]/30 hover:border-[#4D76B4] hover:bg-[#4D76B4]/5'
                  }`}
                >
                  {!esVLQ && (
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${actual === o.valor ? 'bg-white text-[#4D76B4]' : 'bg-[#4D76B4]/10 text-[#3D629A]'}`}>
                      {o.valor}
                    </span>
                  )}
                  <span>{o.texto}</span>
                </button>
              ))}
            </div>

            <div className="flex justify-between">
              <button onClick={() => setPaso((p) => Math.max(-1, p - 1))} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5F7389] hover:text-[#4D76B4] py-2">
                <ArrowLeft className="w-4 h-4" /> Anterior
              </button>
              {actual != null && (
                <button onClick={() => setPaso((p) => (p === paso ? p + 1 : p))} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4D76B4] py-2">
                  Siguiente <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Resultado */}
        {terminado && res && (
          <div className="relative space-y-6 animate-in fade-in zoom-in-95 duration-500">
            <div className={pildora}><CheckCircle2 className="w-3.5 h-3.5" /> Tu resultado · {test.siglas}</div>

            {alerta && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white space-y-2 shadow-md">
                <p className="font-bold flex items-center gap-2"><AlertTriangle className="w-5 h-5" /> Gracias por responder con sinceridad.</p>
                <p className="text-sm text-white/90">
                  Indicaste pensamientos de hacerte daño o conductas de riesgo. No estás solo: habla hoy mismo con alguien.
                </p>
                <div className="flex flex-wrap gap-2">
                  {c.crisis.lineas.map((l) => (
                    <a key={l.telefono} href={`tel:${l.telefono.replace(/[^0-9+]/g, '')}`} className="px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold inline-flex items-center gap-1.5">
                      <PhoneCall className="w-3.5 h-3.5" /> {l.telefono} · {l.nombre}
                    </a>
                  ))}
                </div>
              </div>
            )}

            {corte && (
              <div className="space-y-4">
                <div className="flex items-baseline gap-3 flex-wrap">
                  <span className="text-6xl font-black text-[#4D76B4] tabular-nums">{res.total}</span>
                  <span className="text-sm font-bold text-[#5F7389]">de {test.maximo}</span>
                  <span className="px-3 py-1 rounded-full text-sm font-black text-[#2A2A2A]" style={{ background: COLORES_NIVEL[corte.nivel] + '55' }}>
                    {corte.etiqueta}
                  </span>
                </div>
                <div className="h-3 rounded-full bg-gradient-to-r from-[#2E9E6B]/40 via-[#FFE571] to-[#DC2626]/60 relative">
                  <span
                    className="absolute -top-1.5 w-6 h-6 rounded-full bg-white border-4 border-[#4D76B4] shadow-md transition-all duration-700"
                    style={{ left: `calc(${Math.min(100, (res.total / test.maximo) * 100)}% - 12px)` }}
                  />
                </div>
                <p className="text-base text-[#2A2A2A]/85 leading-relaxed">{corte.texto}</p>
              </div>
            )}

            {(res as any).rasgos && (
              <div className="space-y-3">
                {(res as any).rasgos.map((x: any, i: number) => (
                  <div key={x.nombre} className="space-y-1">
                    <div className="flex justify-between text-sm font-bold text-[#2A2A2A]">
                      <span>{x.nombre}</span>
                      <span className="tabular-nums text-[#4D76B4]">{x.valor.toFixed(1)} / 7</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#91A7BB]/15 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-[#4D76B4] to-[#6BD4FF] transition-all duration-700" style={{ width: `${(x.valor / 7) * 100}%`, transitionDelay: `${i * 120}ms` }} />
                    </div>
                  </div>
                ))}
                <p className="text-sm text-[#2A2A2A]/75">No hay rasgos buenos ni malos: es un retrato de cómo te ves ahora. En consulta podemos ver cómo influyen en lo que te preocupa.</p>
              </div>
            )}

            {(res as any).areas && (
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4D76B4]">Distancia entre importancia y acción</p>
                {(res as any).areas
                  .filter((a: any) => a.importancia >= 6)
                  .sort((a: any, b: any) => b.discrepancia - a.discrepancia)
                  .slice(0, 5)
                  .map((a: any) => (
                    <div key={a.nombre} className="flex items-center gap-3 text-xs">
                      <span className="w-40 sm:w-56 text-[#2A2A2A] font-semibold">{a.nombre}</span>
                      <div className="flex-1 h-2 rounded-full bg-[#91A7BB]/15 relative overflow-hidden">
                        <div className="absolute inset-y-0 left-0 bg-[#4D76B4]/25" style={{ width: `${a.importancia * 10}%` }} />
                        <div className="absolute inset-y-0 left-0 bg-[#4D76B4]" style={{ width: `${a.consistencia * 10}%` }} />
                      </div>
                      <span className="tabular-nums text-[#5F7389] w-10 text-right">−{a.discrepancia}</span>
                    </div>
                  ))}
              </div>
            )}

            {/* Lectura funcional: qué pasa antes y después */}
            <div className="p-5 rounded-2xl bg-[#FFE571]/15 border border-[#FFE571]/60 space-y-3">
              <p className="text-sm font-black text-[#2A2A2A]">{PF.titulo}</p>
              <p className="text-xs text-[#2A2A2A]/75">{PF.ayuda}</p>
              {PF.lista.map((q, i) => (
                <label key={q} className="block space-y-1">
                  <span className="text-xs font-bold text-[#2A2A2A]">{q}</span>
                  <input
                    value={funcional[i] ?? ''}
                    onChange={(e) => setFuncional((f) => f.map((x, k) => (k === i ? e.target.value : x)))}
                    maxLength={200}
                    className="w-full rounded-xl border border-[#91A7BB]/40 bg-white px-3 py-2.5 text-sm focus:border-[#4D76B4] focus:ring-2 focus:ring-[#4D76B4]/20 outline-none"
                  />
                </label>
              ))}
              {c.registro.activo && (
                <a href="#/registro" className="inline-flex items-center gap-1 text-xs font-bold text-[#4D76B4] underline py-1">{c.registro.titulo} →</a>
              )}
            </div>

            {/* Contáctame */}
            <div className="p-5 rounded-2xl bg-[#4D76B4]/5 border border-[#4D76B4]/20 space-y-3">
              <p className="text-sm font-semibold text-[#2A2A2A]">¿Quieres entender mejor tu resultado y qué hacer con él?</p>
              <label className="flex items-center gap-2 text-xs text-[#2A2A2A]/80 cursor-pointer py-1">
                <input type="checkbox" checked={incluir} onChange={(e) => setIncluir(e.target.checked)} className="w-5 h-5 accent-[#4D76B4]" />
                {c.tests.incluirResultado}
              </label>
              <button
                onClick={() => abrirContacto({ extra: ` Hice el test ${test.siglas} en tu web.${incluir ? resumenParaMensaje() + textoFuncional() : ''}` })}
                className={btnAmarillo}
              >
                <MessageCircle className="w-4 h-4" /> {c.tests.resultadoBoton}
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <button onClick={reiniciar} className={btnBlanco}><RotateCcw className="w-4 h-4" /> Repetir</button>
              <a href="#tests" className={btnBlanco}>Ver otros tests</a>
            </div>
            <p className="text-xs text-[#2A2A2A]/80 font-semibold">{c.tests.notaAnalisisFuncional}</p>
            <p className="text-xs text-[#5F7389] leading-relaxed">{t.avisoGeneral} Fuente: {test.fuente}</p>
          </div>
        )}
      </div>
    </div>
  );
}
