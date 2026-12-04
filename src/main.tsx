import React, { lazy, Suspense, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import Pagina from './Pagina';
import Privacidad from './Privacidad';
import TestPagina from './tests/TestPagina';
import Registro from './Registro';
import consultaRespaldo from './config/consulta.json';
import { ContenidoProvider, useContenido, useRuta } from './contenido';
import { ContactoProvider } from './ui';
import './index.css';

// El panel SOLO existe en el Mac (modo desarrollo). En la web publicada no se incluye ni una línea de su código.
const Panel = import.meta.env.DEV ? lazy(() => import('./panel/Panel')) : null;

function Rutas() {
  const ruta = useRuta();
  const { t } = useContenido();
  useEffect(() => { if (ruta) window.scrollTo(0, 0); }, [ruta]);

  if (ruta === 'panel' && Panel) return <Suspense fallback={null}><Panel /></Suspense>;
  if (ruta === 'privacidad') return <Envoltorio><Privacidad /></Envoltorio>;
  if (ruta === 'registro') return <Envoltorio><Registro /></Envoltorio>;
  if (ruta.startsWith('test/')) {
    const test = t.lista.find((x) => x.id === ruta.slice(5) && x.activo);
    if (test) return <Envoltorio><TestPagina key={test.id} test={test} /></Envoltorio>;
  }
  return <Pagina />;
}

/**
 * Red de seguridad: si algo falla al dibujar la página (por ejemplo, un dato mal escrito en el panel),
 * en vez de una pantalla en blanco se muestra un mensaje con WhatsApp y las líneas de ayuda.
 */
class RedDeSeguridad extends React.Component<{ children: React.ReactNode }, { fallo: boolean }> {
  state = { fallo: false };
  static getDerivedStateFromError() { return { fallo: true }; }
  componentDidCatch(e: unknown) { console.error('La página falló:', e); }
  render() {
    if (!this.state.fallo) return this.props.children;
    const c = consultaRespaldo;
    return (
      <main className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-b from-white via-[#4D76B4]/5 to-white">
        <div className="max-w-md w-full bg-white rounded-3xl border border-[#91A7BB]/30 shadow-xl p-8 space-y-4 text-center">
          <h1 className="text-2xl font-black text-[#2A2A2A]">Algo no cargó bien</h1>
          <p className="text-sm text-[#2A2A2A]/80">Disculpa las molestias. Puedes escribirme directamente por WhatsApp mientras lo arreglo.</p>
          <a href={`https://wa.me/${c.contacto.whatsappNumero}`} target="_blank" rel="noopener noreferrer" className="inline-flex px-6 py-3 rounded-2xl bg-[#FFE571] text-[#2A2A2A] font-black text-sm">Escribir por WhatsApp</a>
          <button onClick={() => location.reload()} className="block mx-auto text-sm font-semibold text-[#4D76B4] underline">Volver a intentarlo</button>
          <p className="text-xs text-[#5F7389]">Si es una urgencia: {c.crisis.lineas.map((l) => l.telefono).join(' · ')}</p>
        </div>
      </main>
    );
  }
}

/** Fondo V4 para las páginas interiores (test y privacidad). */
function Envoltorio({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-[#4D76B4]/5 to-white relative overflow-x-clip">
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#6BD4FF]/10 via-[#FFE571]/15 to-[#4D76B4]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative">{children}</div>
    </div>
  );
}

// Reutiliza la raíz si Vite recarga este módulo (al guardar desde el panel cambian los JSON).
const w = window as any;
w.__raiz ??= createRoot(document.getElementById('root')!);
w.__raiz.render(
  <ContenidoProvider>
    <ContactoProvider>
      <RedDeSeguridad>
        <Rutas />
      </RedDeSeguridad>
    </ContactoProvider>
  </ContenidoProvider>
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js'));
}
