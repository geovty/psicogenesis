import React from 'react';
import { Scale, Shield, CheckCircle2, MessageCircle, Calendar } from 'lucide-react';
import consulta from '../../config/consulta.json';

// FASE 1 (individual): tarifas de Andrés con las MISMAS piezas visuales de la V4
// (cabecera con píldora, bloque con degradado, tarjeta destacada con borde azul,
// tarjeta amarilla y aviso en 3 columnas). Los valores salen de config/consulta.json.
// La vista de estadísticas de la comunidad (TarifasView) vuelve en la fase 2.

interface Props {
  onOpenBookingModal: (serviceId?: string) => void;
}

export const TarifasFase1View: React.FC<Props> = ({ onOpenBookingModal }) => {
  const { lista, moneda, porConfirmar } = consulta.tarifas; const pago = consulta.tarifas.avisos[0]?.texto ?? '';
  const [principal, ...resto] = lista;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* HEADER SECTION (igual que V4) */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4D76B4]/10 text-[#4D76B4] text-xs font-bold uppercase tracking-wider">
          <Scale className="w-3.5 h-3.5" />
          Tarifas claras, sin letra pequeña
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2A2A2A]">{consulta.tarifas.titulo}</h1>
        <p className="text-base text-[#2A2A2A]/75 leading-relaxed">
          Atención psicológica individual con <strong>Andrés Rojas</strong>, psicólogo clínico <strong>F.P.V. 17.522</strong>. Escríbeme por WhatsApp y coordinamos tu primera consulta.
        </p>
      </div>

      {/* TARJETAS DE TARIFAS (bloque con degradado de la V4) */}
      <section className="bg-gradient-to-br from-[#4D76B4]/5 via-white to-[#6BD4FF]/10 rounded-3xl border-2 border-[#4D76B4]/30 p-6 sm:p-10 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#91A7BB]/20">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-[#4D76B4] bg-[#4D76B4]/10 px-2.5 py-1 rounded-md">
              Consulta individual
            </span>
            <h2 className="text-2xl font-black text-[#2A2A2A] mt-1.5">Servicios disponibles</h2>
          </div>
          {porConfirmar && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-[#91A7BB]/30 text-xs text-[#2A2A2A] font-semibold">
              <Calendar className="w-4 h-4 text-[#4D76B4]" />
              <span>Precios orientativos: se confirman por WhatsApp</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
          {/* Tarjeta destacada (estilo «Tarifa General» de la V4) */}
          <div className="sm:col-span-2 bg-white rounded-2xl p-6 border-2 border-[#4D76B4] shadow-md">
            <div className="flex items-center justify-between text-xs font-bold text-[#4D76B4] uppercase tracking-wider">
              <span>{principal.nombre}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFE571] text-[#2A2A2A] text-[10px] font-black">Primer paso</span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-5xl font-black text-[#4D76B4] tabular-nums">${principal.precio}</span>
              <span className="text-sm font-bold text-[#91A7BB]">{moneda} · {principal.detalle}</span>
            </div>
            <p className="text-xs text-[#2A2A2A]/80 mt-2 leading-relaxed">
              Entrevista conductual y análisis funcional de lo que te trae a consulta, para acordar juntos objetivos medibles.
            </p>
            <div className="mt-4 pt-4 border-t border-gray-100 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#4D76B4]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Online o presencial
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Confidencial
              </span>
            </div>
          </div>

          {/* Resto de tarifas (estilo tarjeta blanca / amarilla de la V4) */}
          {resto.map((t, i) => (
            <div
              key={t.nombre}
              className={
                i === resto.length - 1
                  ? 'bg-[#FFE571]/20 rounded-2xl p-6 border-2 border-[#FFE571] shadow-xs'
                  : 'bg-white rounded-2xl p-6 border border-[#91A7BB]/30 shadow-xs hover:border-[#4D76B4]/50 transition-all'
              }
            >
              <div className="flex items-center justify-between text-xs font-bold text-[#91A7BB] uppercase tracking-wider">
                <span className={i === resto.length - 1 ? 'text-[#2A2A2A]' : ''}>{t.nombre}</span>
                <Shield className="w-4 h-4 text-[#4D76B4]" />
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-black text-[#2A2A2A] tabular-nums">${t.precio}</span>
                <span className="text-xs font-semibold text-[#91A7BB]">{moneda}</span>
              </div>
              <p className="text-[11px] text-[#2A2A2A]/70 mt-2 leading-relaxed">{t.detalle}</p>
            </div>
          ))}
        </div>

        <div className="pt-8 flex justify-center">
          <button
            onClick={() => onOpenBookingModal()}
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#FFE571] text-[#2A2A2A] font-black text-sm shadow-md hover:bg-[#ffe04d] hover:shadow-lg transition-all active:scale-98 flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[#2A2A2A]" />
            <span>Escríbeme por WhatsApp</span>
          </button>
        </div>
      </section>

      {/* AVISO EN 3 COLUMNAS (igual que V4) */}
      <div className="bg-[#4D76B4]/5 border border-[#4D76B4]/20 rounded-3xl p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <h4 className="font-bold text-[#4D76B4] text-xs flex items-center gap-1.5 uppercase tracking-wider">
              <MessageCircle className="w-4 h-4 text-[#4D76B4]" />
              Cómo pagar
            </h4>
            <p className="text-xs text-[#2A2A2A]/80 leading-relaxed">{pago}</p>
          </div>
          <div className="space-y-1.5">
            <h4 className="font-bold text-[#4D76B4] text-xs flex items-center gap-1.5 uppercase tracking-wider">
              <Shield className="w-4 h-4 text-[#4D76B4]" />
              Confidencialidad
            </h4>
            <p className="text-xs text-[#2A2A2A]/80 leading-relaxed">
              Lo que hablamos queda entre tú y yo, según el Código de Ética del Psicólogo. WhatsApp solo se usa para coordinar citas.
            </p>
          </div>
          <div className="space-y-1.5">
            <h4 className="font-bold text-[#4D76B4] text-xs flex items-center gap-1.5 uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-[#4D76B4]" />
              Sin cargos ocultos
            </h4>
            <p className="text-xs text-[#2A2A2A]/80 leading-relaxed">
              Cada sesión incluye las tareas entre sesiones y el seguimiento de tu progreso, sin recargos adicionales.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
