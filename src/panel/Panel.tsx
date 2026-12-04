import React, { useRef, useState } from 'react';
import {
  Save, Undo2, Download, Upload, Eye, Plus, Trash2, ArrowUp, ArrowDown, LayoutDashboard, Image as ImageIcon,
  ClipboardList, Palette, Network, CheckCircle2, AlertTriangle, Lock,
} from 'lucide-react';
import { useContenido, type Consulta } from '../contenido';
import { VistaDiseno, FORMATOS, type Formato } from '../disenos';
import { BrandLogo } from '../components/BrandLogo';
import type { SiteBrandConfig } from '../types';
import { errores, erroresTests } from '../validar';
import consultaRef from '../config/consulta.json';
import testsRef from '../config/tests.json';

/*
 * PANEL DE CONTROL (fase 1). Solo existe en el Mac (npm run dev en 127.0.0.1).
 * Edita absolutamente todos los textos de consulta.json y tests.json.
 * Las 4 pestañas fijas siguen la organización propuesta para el panel:
 *   Mi consulta · Tests · Foto · Diseños · Mapa de nodos.
 */

const NOMBRES: Record<string, string> = {
  profesional: 'Datos profesionales', contacto: 'Contacto y WhatsApp', navegacion: 'Menú', botones: 'Botones', portada: 'Portada',
  motivos: 'Motivos de consulta', metodo: 'Cómo trabajamos', primeraConsulta: 'Primera consulta', tests: 'Sección de tests',
  tarifas: 'Tarifas', sobreMi: 'Sobre mí', testimonios: 'Testimonios', preguntas: 'Preguntas frecuentes', preguntasTitulo: 'Título de preguntas',
  marca: 'Logo: nombre y subtítulo', limites: 'Cuándo no es lo indicado', registro: 'Registro ABC', flotante: 'Botón flotante de WhatsApp',
  crisis: 'Ayuda urgente (abajo)', cierre: 'Llamada final', redes: 'Redes sociales', pie: 'Pie de página', privacidad: 'Privacidad y consentimiento',
  compartir: 'Textos y colores de los diseños', seo: 'Google y buscadores',
};

const humanizar = (k: string) =>
  ({ p: 'Pregunta', r: 'Respuesta', id: 'Ancla (no cambiar)', porConfirmar: '¿Por confirmar?', whatsappNumero: 'Número de WhatsApp (solo dígitos, con 58)' } as Record<string, string>)[k] ??
  k.replace(/([A-Z])/g, ' $1').replace(/^./, (x) => x.toUpperCase());

const campo = 'w-full rounded-xl border border-[#91A7BB]/40 bg-white px-3 py-2 text-sm text-[#2A2A2A] focus:border-[#4D76B4] focus:ring-2 focus:ring-[#4D76B4]/20 outline-none';

/** Editor recursivo: string → texto, number → número, boolean → interruptor, array → lista, objeto → grupo. */
function Editor({ valor, cambiar, clave }: { valor: any; cambiar: (v: any) => void; clave?: string }) {
  if (typeof valor === 'string') {
    const largo = valor.length > 70 || clave === 'texto' || clave === 'r';
    const esColor = /^#[0-9a-f]{6}$/i.test(valor);
    if (esColor)
      return (
        <div className="flex items-center gap-2">
          <input type="color" value={valor} onChange={(e) => cambiar(e.target.value)} className="w-12 h-9 rounded-lg border border-[#91A7BB]/40" />
          <input className={campo} value={valor} onChange={(e) => cambiar(e.target.value)} />
        </div>
      );
    return largo ? (
      <textarea className={`${campo} min-h-[84px]`} value={valor} onChange={(e) => cambiar(e.target.value)} />
    ) : (
      <input className={campo} value={valor} onChange={(e) => cambiar(e.target.value)} />
    );
  }
  if (typeof valor === 'number') return <input type="number" className={`${campo} w-40`} value={valor} onChange={(e) => cambiar(Number(e.target.value))} />;
  if (typeof valor === 'boolean')
    return (
      <button
        type="button"
        onClick={() => cambiar(!valor)}
        className={`relative w-12 h-7 rounded-full transition-colors ${valor ? 'bg-[#4D76B4]' : 'bg-[#91A7BB]/40'}`}
        aria-pressed={valor}
      >
        <span className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all ${valor ? 'left-6' : 'left-1'}`} />
      </button>
    );
  if (Array.isArray(valor)) {
    const nuevo = () => {
      const base = valor[0];
      const vacio = (x: any): any =>
        typeof x === 'string' ? '' : typeof x === 'number' ? 0 : typeof x === 'boolean' ? true : Array.isArray(x) ? [] : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, vacio(v)])) : '';
      cambiar([...valor, base === undefined ? (clave === 'lista' ? { texto: '', autor: '', motivo: '' } : '') : vacio(base)]);
    };
    const mover = (i: number, d: number) => {
      const j = i + d;
      if (j < 0 || j >= valor.length) return;
      const x = [...valor];
      [x[i], x[j]] = [x[j], x[i]];
      cambiar(x);
    };
    return (
      <div className="space-y-2">
        {valor.map((v, i) => (
          <div key={i} className="flex gap-2 items-start p-2 rounded-2xl bg-[#4D76B4]/5 border border-[#4D76B4]/10">
            <span className="w-6 h-6 mt-1.5 rounded-full bg-[#4D76B4] text-white text-[11px] font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
            <div className="flex-1 min-w-0">
              <Editor valor={v} cambiar={(nv) => cambiar(valor.map((y, k) => (k === i ? nv : y)))} />
            </div>
            <div className="flex flex-col gap-1">
              <button type="button" onClick={() => mover(i, -1)} className="p-1 rounded-lg hover:bg-white text-[#91A7BB]" aria-label="Subir"><ArrowUp className="w-4 h-4" /></button>
              <button type="button" onClick={() => mover(i, 1)} className="p-1 rounded-lg hover:bg-white text-[#91A7BB]" aria-label="Bajar"><ArrowDown className="w-4 h-4" /></button>
              <button type="button" onClick={() => cambiar(valor.filter((_, k) => k !== i))} className="p-1 rounded-lg hover:bg-red-50 text-red-500" aria-label="Eliminar"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
        <button type="button" onClick={nuevo} className="px-3 py-1.5 rounded-xl border border-dashed border-[#4D76B4]/50 text-[#4D76B4] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#4D76B4]/5">
          <Plus className="w-3.5 h-3.5" /> Añadir
        </button>
      </div>
    );
  }
  if (valor && typeof valor === 'object') {
    return (
      <div className="grid gap-3">
        {Object.entries(valor).map(([k, v]) =>
          k.startsWith('_') ? (
            <p key={k} className="text-xs text-[#91A7BB] italic">{String(v)}</p>
          ) : (
            <label key={k} className="grid gap-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#4D76B4]">{humanizar(k)}</span>
              <Editor valor={v} clave={k} cambiar={(nv) => cambiar({ ...valor, [k]: nv })} />
            </label>
          )
        )}
      </div>
    );
  }
  return null;
}

function Tarjeta({ titulo, children, ayuda }: { titulo: string; children: React.ReactNode; ayuda?: string }) {
  return (
    <section className="ar-card p-5 sm:p-6 space-y-4">
      <div>
        <h3 className="text-lg font-black text-[#2A2A2A]">{titulo}</h3>
        {ayuda && <p className="text-xs text-[#2A2A2A]/70 mt-1">{ayuda}</p>}
      </div>
      {children}
    </section>
  );
}

type Pestana = 'consulta' | 'tests' | 'foto' | 'disenos' | 'mapa';

export default function Panel() {
  const { c, t, setC, setT, sucio, guardar, descartar } = useContenido();
  const [pestana, setPestana] = useState<Pestana>('consulta');
  const [seccion, setSeccion] = useState<string>('portada');
  const [aviso, setAviso] = useState<{ ok: boolean; texto: string } | null>(null);
  const importar = useRef<HTMLInputElement>(null);

  const avisar = (ok: boolean, texto: string) => { setAviso({ ok, texto }); setTimeout(() => setAviso(null), ok ? 5000 : 12000); };
  const marca = { siteTitle: c.marca.titulo, headerSubtitle: c.marca.subtitulo, logoType: 'official_svg' } as SiteBrandConfig;
  const onGuardar = async () => {
    try { avisar(true, await guardar()); } catch (e: any) { avisar(false, `No se pudo guardar: ${e.message}`); }
  };
  const exportar = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ consulta: c, tests: t }, null, 1)], { type: 'application/json' }));
    a.download = `contenido-web-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };
  const onImportar = async (f?: File) => {
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!d.consulta || !d.tests) throw new Error('El archivo no es una exportación del panel');
      const fallos = [...errores(consultaRef, d.consulta, 'Mi consulta'), ...erroresTests(testsRef as any, d.tests)];
      if (fallos.length) throw new Error('No se importó: ' + fallos.join(' '));
      setC(d.consulta); setT(d.tests);
      avisar(true, 'Importado. Revisa y pulsa Guardar.');
    } catch (e: any) { avisar(false, e.message); }
  };

  const secciones = Object.keys(c).filter((k) => !k.startsWith('_'));
  const PESTANAS: [Pestana, string, React.ElementType][] = [
    ['consulta', 'Mi consulta', LayoutDashboard], ['tests', 'Tests', ClipboardList], ['foto', 'Foto', ImageIcon],
    ['disenos', 'Diseños', Palette], ['mapa', 'Mapa de nodos', Network],
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#4D76B4]/5 to-white">
      {/* Barra superior */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#91A7BB]/20 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo variant="horizontal" size="sm" brandConfig={marca} showSubtitle={false} />
            <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full bg-[#FFE571] text-[#2A2A2A] text-[10px] font-black uppercase tracking-wider">Panel de control</span>
          </div>
          <div className="flex items-center gap-2">
            {sucio && <span className="hidden md:inline text-xs font-bold text-amber-600">● Cambios sin guardar</span>}
            <a href="#/" className="px-3 py-2 rounded-xl text-sm font-semibold text-[#4D76B4] hover:bg-[#4D76B4]/10 inline-flex items-center gap-1.5"><Eye className="w-4 h-4" /><span className="hidden sm:inline">Ver web</span></a>
            <button onClick={descartar} disabled={!sucio} className="px-3 py-2 rounded-xl text-sm font-semibold text-[#2A2A2A] hover:bg-gray-100 disabled:opacity-40 inline-flex items-center gap-1.5"><Undo2 className="w-4 h-4" /><span className="hidden sm:inline">Descartar</span></button>
            <button onClick={onGuardar} disabled={!sucio} className="px-4 py-2.5 rounded-xl bg-[#FFE571] text-[#2A2A2A] font-bold text-sm shadow-xs hover:bg-[#ffe04d] disabled:opacity-50 inline-flex items-center gap-1.5"><Save className="w-4 h-4" /> Guardar</button>
          </div>
        </div>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-1 overflow-x-auto pb-2" aria-label="Pestañas del panel">
          {PESTANAS.map(([id, txt, Icono]) => (
            <button
              key={id}
              onClick={() => setPestana(id)}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap inline-flex items-center gap-1.5 transition-all ${
                pestana === id ? 'text-[#4D76B4] bg-[#4D76B4]/10 font-bold' : 'text-[#2A2A2A] hover:bg-[#91A7BB]/10'
              }`}
            >
              <Icono className="w-4 h-4" /> {txt}
            </button>
          ))}
        </nav>
      </header>

      {aviso && (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] px-4 py-3 rounded-2xl shadow-xl text-sm font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 ${aviso.ok ? 'bg-[#2A2A2A] text-white' : 'bg-red-600 text-white'}`}>
          {aviso.ok ? <CheckCircle2 className="w-4 h-4 text-[#FFE571]" /> : <AlertTriangle className="w-4 h-4" />} {aviso.texto}
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="p-4 rounded-2xl bg-[#4D76B4]/5 border border-[#4D76B4]/20 text-xs text-[#2A2A2A]/80 flex gap-2">
          <Lock className="w-4 h-4 text-[#4D76B4] flex-shrink-0" />
          <span>
            Este panel solo funciona en tu Mac. Lo que cambies se ve al instante en la web (pestaña «Ver web») y, al pulsar <strong>Guardar</strong>, queda escrito en los archivos de la web con copia de seguridad.
            Para que se vea en internet hay que volver a publicar. <button onClick={exportar} className="underline font-semibold text-[#4D76B4]">Exportar copia</button> ·{' '}
            <button onClick={() => importar.current?.click()} className="underline font-semibold text-[#4D76B4]">Importar</button>
            <input ref={importar} type="file" accept="application/json" hidden onChange={(e) => onImportar(e.target.files?.[0])} />
          </span>
        </div>

        {pestana === 'consulta' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <aside className="lg:col-span-3">
              <div className="ar-card p-2 lg:sticky lg:top-36 flex lg:flex-col gap-1 overflow-x-auto">
                {secciones.map((k) => (
                  <button
                    key={k}
                    onClick={() => setSeccion(k)}
                    className={`text-left px-3 py-2 rounded-xl text-sm whitespace-nowrap ${seccion === k ? 'bg-[#4D76B4]/10 text-[#4D76B4] font-bold' : 'text-[#2A2A2A] hover:bg-gray-50 font-medium'}`}
                  >
                    {NOMBRES[k] ?? humanizar(k)}
                  </button>
                ))}
              </div>
            </aside>
            <div className="lg:col-span-9">
              <Tarjeta titulo={NOMBRES[seccion] ?? humanizar(seccion)} ayuda={seccion === 'testimonios' ? 'Solo testimonios reales, anónimos (iniciales y edad) y con consentimiento por escrito. Si la lista está vacía, la sección no aparece.' : seccion === 'crisis' ? 'Revisa estos números cada mes en findahelpline.com.' : undefined}>
                <Editor
                  valor={(c as any)[seccion]}
                  clave={seccion}
                  cambiar={(v) => setC({ ...c, [seccion]: v } as Consulta)}
                />
              </Tarjeta>
            </div>
          </div>
        )}

        {pestana === 'tests' && (
          <div className="space-y-4">
            <Tarjeta titulo="Aviso general de los tests"><Editor valor={t.avisoGeneral} cambiar={(v) => setT({ ...t, avisoGeneral: v })} /></Tarjeta>
            {t.lista.map((test, i) => {
              const set = (campos: Partial<typeof test>) => setT({ ...t, lista: t.lista.map((x, k) => (k === i ? { ...x, ...campos } : x)) as any });
              return (
                <details key={test.id} className="ar-card group" open={i === 0}>
                  <summary className="p-5 flex items-center justify-between gap-3">
                    <span className="flex items-center gap-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#4D76B4]/10 text-[#4D76B4] text-[11px] font-bold">{test.area}</span>
                      <span className="font-bold text-[#2A2A2A]">{test.siglas}</span>
                    </span>
                    <span className="flex items-center gap-2 text-xs font-semibold" onClick={(e) => e.preventDefault()}>
                      {test.activo ? 'Visible' : 'Oculto'}
                      <Editor valor={test.activo} cambiar={(v) => set({ activo: v })} />
                    </span>
                  </summary>
                  <div className="px-5 pb-5 grid gap-3">
                    {(['titulo', 'nombre', 'area', 'descripcion', 'minutos'] as const).map((k) => (
                      <label key={k} className="grid gap-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#4D76B4]">{humanizar(k)}</span>
                        <Editor valor={test[k]} clave={k} cambiar={(v) => set({ [k]: v } as any)} />
                      </label>
                    ))}
                    {test.cortes.length > 0 && (
                      <label className="grid gap-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#4D76B4]">Textos de resultado por nivel</span>
                        <Editor valor={test.cortes} cambiar={(v) => set({ cortes: v })} />
                      </label>
                    )}
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                      Las {test.items.length} preguntas y la escala de respuesta son la versión publicada y validada: no se editan aquí para no invalidar el test. Fuente: {test.fuente}
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        )}

        {pestana === 'foto' && <PestanaFoto />}

        {pestana === 'disenos' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4">
              <Tarjeta titulo="Textos y colores" ayuda="Cambia aquí y los tres diseños se actualizan al momento. La foto es la de la pestaña Foto.">
                <Editor valor={c.compartir} cambiar={(v) => setC({ ...c, compartir: v })} />
              </Tarjeta>
            </div>
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6 items-start">
              <div className="sm:col-span-2"><VistaDiseno c={c} formato="enlace" /></div>
              {(['post', 'historia'] as Formato[]).map((f) => <VistaDiseno key={f} c={c} formato={f} />)}
              <p className="sm:col-span-2 text-xs text-[#2A2A2A]/70">
                El diseño «{FORMATOS.enlace.nombre}» se guarda como <code>public/og.jpg</code> con el botón «Usar como imagen del enlace»: es la imagen que aparece al compartir el enlace de la web.
              </p>
            </div>
          </div>
        )}

        {pestana === 'mapa' && (
          <Tarjeta titulo="Mapa de nodos de la web (graphify)" ayuda="Cada nodo es una pieza de la web (sección, componente, función o archivo de textos) y cada línea, una conexión. Pásate el ratón por un nodo para ver qué es. Para cambiar algo, dime el nombre del nodo y lo modifico.">
            <iframe src="/__panel/mapa" title="Mapa de nodos" className="w-full h-[70vh] rounded-2xl border border-[#91A7BB]/30 bg-white" />
            <p className="text-xs text-[#91A7BB]">Se actualiza cuando pido a Claude «actualiza el mapa de nodos» (graphify, análisis local sin internet).</p>
          </Tarjeta>
        )}
      </main>
    </div>
  );
}

function PestanaFoto() {
  const { c, setC } = useContenido();
  const [subiendo, setSubiendo] = useState(false);
  const [error, setError] = useState('');

  const subir = async (f?: File) => {
    if (!f) return;
    setSubiendo(true); setError('');
    try {
      // Reducir a 1000 px como máximo, en el propio navegador.
      const img = await createImageBitmap(f);
      const k = Math.min(1, 1000 / Math.max(img.width, img.height));
      const lienzo = document.createElement('canvas');
      lienzo.width = Math.round(img.width * k); lienzo.height = Math.round(img.height * k);
      lienzo.getContext('2d')!.drawImage(img, 0, 0, lienzo.width, lienzo.height);
      const dataUrl = lienzo.toDataURL('image/jpeg', 0.84);
      const r = await fetch('/__panel/imagen', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre: `andres-${Date.now()}`, dataUrl }) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      setC({ ...c, profesional: { ...c.profesional, foto: d.ruta } });
    } catch (e: any) { setError(e.message); }
    setSubiendo(false);
  };

  return (
    <Tarjeta titulo="Foto de Andrés" ayuda="Se usa en la portada, en «Sobre mí» y en los diseños para compartir. Se reduce sola a 1000 px. Después pulsa Guardar.">
      <div className="grid sm:grid-cols-2 gap-6 items-start">
        <div className="relative mx-auto w-56 h-56 rounded-3xl overflow-hidden shadow-lg border-4 border-white ring-2 ring-[#4D76B4]/20">
          <img src={c.profesional.foto} alt="Foto actual" className="w-full h-full object-cover object-top" />
        </div>
        <div className="space-y-3">
          <label className="block">
            <span className="px-4 py-2.5 rounded-xl bg-[#4D76B4] text-white font-bold text-sm inline-flex items-center gap-2 cursor-pointer hover:bg-[#3d629a]">
              <Upload className="w-4 h-4" /> {subiendo ? 'Subiendo…' : 'Cambiar foto'}
            </span>
            <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => subir(e.target.files?.[0])} />
          </label>
          <label className="grid gap-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#4D76B4]">Texto alternativo (accesibilidad)</span>
            <input className={campo} value={c.profesional.fotoAlt} onChange={(e) => setC({ ...c, profesional: { ...c.profesional, fotoAlt: e.target.value } })} />
          </label>
          <p className="text-xs text-[#91A7BB]">Ruta actual: {c.profesional.foto}</p>
          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
      </div>
    </Tarjeta>
  );
}
