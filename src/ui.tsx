import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { enlaceWhatsApp, useContenido } from './contenido';

// ── Clases de la V4 (copiadas tal cual) ─────────────────────────────────────
export const btnAmarillo =
  'w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#FFE571] text-[#2A2A2A] font-black text-sm shadow-md hover:bg-[#ffe04d] hover:shadow-lg hover:-translate-y-0.5 transition-all active:scale-98 flex items-center justify-center gap-2';
export const btnBlanco =
  'w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white border border-[#4D76B4]/30 text-[#4D76B4] font-bold text-sm shadow-2xs hover:bg-[#4D76B4]/5 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2';
export const btnAzul =
  'px-8 py-3.5 rounded-2xl bg-[#4D76B4] text-white font-bold text-sm shadow-md hover:bg-[#3d629a] hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2';
export const pildora =
  'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4D76B4]/10 text-[#3D629A] text-xs font-bold uppercase tracking-wider';

// ── Animación al entrar en pantalla (respeta «reducir movimiento» del sistema) ──
export function Revelar({
  children, className = '', retraso = 0, as: Tag = 'div', ...resto
}: { children: React.ReactNode; className?: string; retraso?: number; as?: any } & Record<string, any>) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    obs.observe(el);
    // Red de seguridad: si se salta de golpe (ancla, captura, scroll rápido), mostrar lo que ya quedó atrás.
    const revisar = () => {
      if (el.getBoundingClientRect().top < window.innerHeight) { setVisible(true); limpiar(); }
    };
    const limpiar = () => { obs.disconnect(); window.removeEventListener('scroll', revisar); window.removeEventListener('resize', revisar); };
    window.addEventListener('scroll', revisar, { passive: true });
    window.addEventListener('resize', revisar);
    const t = window.setTimeout(revisar, 1200);
    return () => { limpiar(); window.clearTimeout(t); };
  }, []);
  return (
    <Tag ref={ref} className={`revelar ${visible ? 'revelar-visible' : ''} ${className}`} style={{ transitionDelay: `${retraso}ms` }} {...resto}>
      {children}
    </Tag>
  );
}

// ── Contacto: ventana de preferencias antes de abrir WhatsApp ────────────────
interface Peticion { motivo?: string; extra?: string }
const ContactoCtx = createContext<(p?: Peticion) => void>(() => {});
export const useContacto = () => useContext(ContactoCtx);

export function ContactoProvider({ children }: { children: React.ReactNode }) {
  const { c } = useContenido();
  const [peticion, setPeticion] = useState<Peticion | null>(null);
  const [horario, setHorario] = useState('');
  const [modalidad, setModalidad] = useState('');
  const pref = c.contacto.preferencias;
  const cerrarRef = useRef<HTMLButtonElement>(null);

  const abrir = (p: Peticion = {}) => { setHorario(''); setModalidad(''); setPeticion(p); };
  const cerrar = () => setPeticion(null);

  useEffect(() => {
    if (!peticion) return;
    const origen = document.activeElement as HTMLElement | null;
    cerrarRef.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && cerrar();
    window.addEventListener('keydown', esc);
    return () => { window.removeEventListener('keydown', esc); origen?.focus(); };
  }, [peticion]);

  const extra = [
    peticion?.motivo ? ` Me interesa: ${peticion.motivo}.` : '',
    peticion?.extra ?? '',
    horario && horario !== pref.horarios[pref.horarios.length - 1] ? ` Prefiero horario de ${horario.toLowerCase()}.` : '',
    modalidad && modalidad !== pref.modalidades[pref.modalidades.length - 1] ? ` Modalidad: ${modalidad.toLowerCase()}.` : '',
  ].join('');

  // Función, no componente: si fuera <Chips/> se volvería a montar en cada clic y el foco del teclado se perdería.
  const chips = (opciones: string[], valor: string, set: (v: string) => void, etiqueta: string) => (
    <fieldset className="space-y-2">
      <legend className="text-xs font-bold uppercase tracking-wider text-[#4D76B4]">{etiqueta}</legend>
      <div className="flex flex-wrap gap-2">
        {opciones.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => set(o)}
            aria-pressed={valor === o}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
              valor === o ? 'bg-[#4D76B4] text-white border-[#4D76B4] shadow-xs' : 'bg-white text-[#2A2A2A] border-[#91A7BB]/40 hover:border-[#4D76B4]'
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <ContactoCtx.Provider value={abrir}>
      {children}
      {peticion && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-[#2A2A2A]/50 backdrop-blur-xs p-0 sm:p-4 animate-in fade-in duration-200" onClick={cerrar}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contacto-titulo"
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#91A7BB]/30 shadow-2xl p-6 sm:p-8 space-y-5 relative overflow-hidden animate-in slide-in-from-bottom-4 duration-300"
          >
            <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full border-8 border-[#6BD4FF]/15 pointer-events-none" />
            <button ref={cerrarRef} onClick={cerrar} className="absolute top-4 right-4 p-2 rounded-xl text-[#5F7389] hover:bg-gray-100" aria-label="Cerrar">
              <X className="w-5 h-5" />
            </button>
            <div className="space-y-1 pr-8">
              <h2 id="contacto-titulo" className="text-xl font-black text-[#2A2A2A]">{pref.titulo}</h2>
              <p className="text-sm text-[#2A2A2A]/75">{pref.subtitulo}</p>
            </div>
            {peticion.motivo && (
              <div className="p-3 rounded-2xl bg-[#91A7BB]/10 border border-[#91A7BB]/20 text-xs text-[#2A2A2A]">
                <span className="font-bold text-[#4D76B4]">Motivo:</span> {peticion.motivo}
              </div>
            )}
            {chips(pref.horarios, horario, setHorario, pref.horarioPregunta)}
            {chips(pref.modalidades, modalidad, setModalidad, pref.modalidadPregunta)}
            <a href={enlaceWhatsApp(c, extra)} target="_blank" rel="noopener noreferrer" onClick={cerrar} className={`${btnAmarillo} sm:w-full`}>
              <MessageCircle className="w-4 h-4" />
              <span>{pref.boton}</span>
            </a>
            <p className="text-[11px] text-[#5F7389] text-center">{c.contacto.avisoPrivacidad}</p>
          </div>
        </div>
      )}
    </ContactoCtx.Provider>
  );
}
