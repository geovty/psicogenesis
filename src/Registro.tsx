import React, { useEffect, useState } from 'react';
import { ArrowLeft, Plus, Trash2, MessageCircle, Lock, ClipboardList } from 'lucide-react';
import { useContenido } from './contenido';
import { Revelar, useContacto, btnAmarillo, btnBlanco, pildora } from './ui';

/*
 * REGISTRO ABC (antecedente – conducta – consecuencia), la base del análisis funcional.
 * Se guarda SOLO en el dispositivo del paciente (localStorage). No viaja a ningún servidor.
 * El paciente decide si envía un resumen por WhatsApp y puede borrarlo todo cuando quiera.
 */

interface Anotacion { id: string; fecha: string; situacion: string; conducta: string; consecuencia: string; intensidad: number }
const CLAVE = 'andresypsicologia-registro-abc';

const leer = (): Anotacion[] => {
  try {
    const d = JSON.parse(localStorage.getItem(CLAVE) || '[]');
    return Array.isArray(d) ? d : [];
  } catch {
    return [];
  }
};

const fechaCorta = (iso: string) =>
  new Date(iso).toLocaleString('es-VE', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

const campoCls =
  'w-full rounded-2xl border border-[#91A7BB]/40 bg-white px-4 py-3 text-sm text-[#2A2A2A] focus:border-[#4D76B4] focus:ring-2 focus:ring-[#4D76B4]/20 outline-none min-h-[76px]';

export default function Registro() {
  const { c } = useContenido();
  const abrirContacto = useContacto();
  const R = c.registro;
  const [lista, setLista] = useState<Anotacion[]>(leer);
  const [nueva, setNueva] = useState({ situacion: '', conducta: '', consecuencia: '', intensidad: 5 });
  const [detalles, setDetalles] = useState(false);

  useEffect(() => { localStorage.setItem(CLAVE, JSON.stringify(lista)); }, [lista]);

  const valida = nueva.situacion.trim() || nueva.conducta.trim() || nueva.consecuencia.trim();
  const anadir = () => {
    if (!valida) return;
    setLista((l) => [{ id: crypto.randomUUID(), fecha: new Date().toISOString(), ...nueva }, ...l]);
    setNueva({ situacion: '', conducta: '', consecuencia: '', intensidad: 5 });
  };
  const borrarTodo = () => {
    if (!confirm(R.confirmarBorrar)) return;
    setLista([]);
    localStorage.removeItem(CLAVE);
  };

  const media = lista.length ? (lista.reduce((a, x) => a + x.intensidad, 0) / lista.length).toFixed(1) : '0';
  const resumen = () => {
    let txt = ` Llevo ${lista.length} anotaciones en el registro ABC (malestar medio ${media}/10).`;
    if (detalles)
      txt += lista
        .slice(0, 5)
        .map((x, i) => ` ${i + 1}) A: ${x.situacion.slice(0, 90)} · B: ${x.conducta.slice(0, 90)} · C: ${x.consecuencia.slice(0, 90)} (${x.intensidad}/10).`)
        .join('');
    return txt;
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
      <a href="#tests" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4D76B4] hover:underline py-1">
        <ArrowLeft className="w-4 h-4" /> Volver a la web
      </a>

      <div className="space-y-3">
        <div className={pildora}><ClipboardList className="w-3.5 h-3.5" />{R.pildora}</div>
        <h1 className="text-3xl sm:text-4xl font-black text-[#2A2A2A]">{R.titulo}</h1>
        <p className="text-base text-[#2A2A2A]/80 leading-relaxed">{R.subtitulo}</p>
        <p className="text-xs text-[#5F7389] flex items-start gap-1.5"><Lock className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />{R.privacidad}</p>
      </div>

      <form
        className="bg-white rounded-3xl border border-[#91A7BB]/30 shadow-xl p-6 sm:p-8 space-y-4 relative overflow-hidden"
        onSubmit={(e) => { e.preventDefault(); anadir(); }}
      >
        <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full border-8 border-[#6BD4FF]/15 pointer-events-none" />
        {(['situacion', 'conducta', 'consecuencia'] as const).map((k, i) => (
          <label key={k} className="block space-y-1.5 relative">
            <span className="flex items-center gap-2 text-sm font-bold text-[#2A2A2A]">
              <span className="w-7 h-7 rounded-full bg-[#4D76B4] text-white text-xs font-black flex items-center justify-center">{'ABC'[i]}</span>
              {R.campos[k]}
            </span>
            <textarea className={campoCls} value={nueva[k]} onChange={(e) => setNueva({ ...nueva, [k]: e.target.value })} maxLength={600} />
          </label>
        ))}
        <label className="block space-y-1.5">
          <span className="flex justify-between text-sm font-bold text-[#2A2A2A]">
            {R.campos.intensidad}<span className="tabular-nums text-[#4D76B4]">{nueva.intensidad}/10</span>
          </span>
          <input
            type="range" min={0} max={10} step={1} value={nueva.intensidad}
            onChange={(e) => setNueva({ ...nueva, intensidad: Number(e.target.value) })}
            className="w-full h-8 accent-[#4D76B4]"
          />
        </label>
        <button type="submit" disabled={!valida} className={`${btnAmarillo} disabled:opacity-50 disabled:hover:translate-y-0`}>
          <Plus className="w-4 h-4" /> {R.guardar}
        </button>
      </form>

      <div className="space-y-3">
        {lista.length === 0 && <p className="text-sm text-[#5F7389] text-center py-4">{R.vacio}</p>}
        {lista.map((x, i) => (
          <Revelar key={x.id} retraso={Math.min(i, 5) * 50} className="ar-card p-5 space-y-2 text-sm">
            <div className="flex justify-between items-center gap-2">
              <span className="text-xs font-bold text-[#5F7389] capitalize">{fechaCorta(x.fecha)}</span>
              <span className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-[#FFE571] text-[#2A2A2A] text-xs font-black tabular-nums">{x.intensidad}/10</span>
                <button
                  onClick={() => setLista((l) => l.filter((y) => y.id !== x.id))}
                  className="p-2 rounded-xl text-[#5F7389] hover:bg-red-50 hover:text-red-700"
                  aria-label="Borrar esta anotación"
                ><Trash2 className="w-4 h-4" /></button>
              </span>
            </div>
            {x.situacion && <p><b className="text-[#4D76B4]">A ·</b> {x.situacion}</p>}
            {x.conducta && <p><b className="text-[#4D76B4]">B ·</b> {x.conducta}</p>}
            {x.consecuencia && <p><b className="text-[#4D76B4]">C ·</b> {x.consecuencia}</p>}
          </Revelar>
        ))}
      </div>

      {lista.length > 0 && (
        <div className="p-5 rounded-2xl bg-[#4D76B4]/5 border border-[#4D76B4]/20 space-y-3">
          <label className="flex items-center gap-2 text-sm text-[#2A2A2A]/85 cursor-pointer py-1">
            <input type="checkbox" checked={detalles} onChange={(e) => setDetalles(e.target.checked)} className="w-5 h-5 accent-[#4D76B4]" />
            Incluir las últimas 5 anotaciones (si no, solo envío cuántas llevo)
          </label>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => abrirContacto({ extra: resumen() })} className={btnAmarillo}><MessageCircle className="w-4 h-4" /> {R.enviar}</button>
            <button onClick={borrarTodo} className={btnBlanco}><Trash2 className="w-4 h-4" /> {R.borrar}</button>
          </div>
        </div>
      )}
    </div>
  );
}
