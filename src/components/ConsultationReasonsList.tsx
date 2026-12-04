import React, { useState } from 'react';
import { ConsultationReasonCategory } from '../types';
import { CONSULTATION_REASONS_CATEGORIES } from '../data/mockData';
import {
  ChevronDown,
  ChevronUp,
  Search,
  Sparkles,
  HeartCrack,
  Activity,
  CloudRain,
  Flame,
  Users,
  Target,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  AlertCircle,
  HelpCircle
} from 'lucide-react';

interface ConsultationReasonsListProps {
  onSelectReasonToBook?: (reasonTitle: string) => void;
  onSelectReason?: (reasonTitle: string) => void;
  onOpenAlphabeticalModal: () => void;
}

export const ConsultationReasonsList: React.FC<ConsultationReasonsListProps> = ({
  onSelectReasonToBook,
  onSelectReason,
  onOpenAlphabeticalModal
}) => {
  const handleSelect = onSelectReason || onSelectReasonToBook || (() => {});
  const [expandedId, setExpandedId] = useState<string>(CONSULTATION_REASONS_CATEGORIES[0].id);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity':
        return <Activity className="w-6 h-6 text-[#4D76B4]" />;
      case 'CloudRain':
        return <CloudRain className="w-6 h-6 text-[#4D76B4]" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-[#4D76B4]" />;
      case 'Users':
        return <Users className="w-6 h-6 text-[#4D76B4]" />;
      case 'Target':
        return <Target className="w-6 h-6 text-[#4D76B4]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#4D76B4]" />;
    }
  };

  return (
    <section className="space-y-8" id="motivos-consulta">
      {/* Header with Title and Prominent Alphabetical Search Trigger */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 border-b border-[#91A7BB]/20">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4D76B4]/10 text-[#4D76B4] text-xs font-bold uppercase tracking-wider">
            <HeartCrack className="w-3.5 h-3.5 text-[#4D76B4]" />
            Motivos de Consulta Clínicos • Análisis de la Conducta
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#2A2A2A]">
            Áreas de Intervención Centradas en tu Sufrimiento y Contexto
          </h2>
          <p className="text-sm text-[#2A2A2A]/80 leading-relaxed">
            No diagnosticamos etiquetas vacías ni explicaciones circulares. Analizamos la función
            operante de tu conducta, los mantenedores ambientales y diseñamos un protocolo empírico
            reproducible para recuperar una vida con sentido.
          </p>
        </div>

        {/* PROMINENT BUTTON: Especificar motivo de consulta */}
        <div className="flex-shrink-0">
          <button
            onClick={onOpenAlphabeticalModal}
            className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-gradient-to-r from-[#4D76B4] to-[#3a5d91] text-white font-black text-sm shadow-md hover:shadow-lg hover:from-[#3a5d91] hover:to-[#2c4770] transition-all transform active:scale-98 flex items-center justify-center gap-2.5 border border-white/20"
          >
            <Search className="w-4 h-4 text-[#FFE571]" />
            <span>🔍 Especificar motivo de consulta (A-Z)</span>
          </button>
        </div>
      </div>

      {/* Expandable Deep Consultation Cards List */}
      <div className="space-y-4">
        {CONSULTATION_REASONS_CATEGORIES.map((category, index) => {
          const isExpanded = expandedId === category.id;
          return (
            <div
              key={category.id}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isExpanded
                  ? 'bg-white border-[#4D76B4] shadow-lg ring-2 ring-[#4D76B4]/10'
                  : 'bg-gray-50/70 border-[#91A7BB]/30 hover:bg-white hover:border-[#4D76B4]/50 hover:shadow-sm'
              }`}
            >
              {/* Header Toggle */}
              <button
                onClick={() => toggleExpand(category.id)}
                className="w-full text-left p-5 sm:p-6 flex items-start sm:items-center justify-between gap-4 cursor-pointer focus:outline-hidden"
                aria-expanded={isExpanded}
              >
                <div className="flex items-start sm:items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${
                      isExpanded
                        ? 'bg-[#4D76B4] text-white shadow-xs'
                        : 'bg-white text-[#4D76B4] border border-[#91A7BB]/30'
                    }`}
                  >
                    {isExpanded ? (
                      <span className="font-mono font-black text-sm text-[#FFE571]">
                        0{index + 1}
                      </span>
                    ) : (
                      getCategoryIcon(category.iconName)
                    )}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base sm:text-lg font-bold text-[#2A2A2A]">
                        {category.title}
                      </h3>
                      {index === 0 && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FFE571] text-[#2A2A2A]">
                          Alta demanda clínica
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-[#2A2A2A]/70 font-medium">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0 pt-1 sm:pt-0">
                  <span className="hidden md:inline text-xs font-semibold text-[#4D76B4]">
                    {isExpanded ? 'Ver menos' : 'Explorar abordaje'}
                  </span>
                  <div
                    className={`p-2 rounded-xl transition-transform duration-200 ${
                      isExpanded ? 'bg-[#4D76B4]/10 text-[#4D76B4]' : 'bg-white text-[#91A7BB]'
                    }`}
                  >
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>
              </button>

              {/* Expanded In-Depth Clinical Content */}
              {isExpanded && (
                <div className="px-5 pb-6 sm:px-6 sm:pb-8 pt-2 border-t border-gray-100 space-y-6 animate-in fade-in duration-200">
                  {/* Brief General Summary */}
                  <div className="p-4 rounded-xl bg-[#4D76B4]/5 border border-[#4D76B4]/20 text-xs sm:text-sm text-[#2A2A2A] leading-relaxed">
                    <strong className="text-[#4D76B4] block mb-1">Descripción General del Cuadro:</strong>
                    {category.description}
                  </div>

                  {/* 3 Core Clinical Dimensions: Suffering, Behavior, Context */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Dimension 1: Sufrimiento del Paciente */}
                    <div className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200/80 space-y-2">
                      <div className="flex items-center gap-2 text-rose-800 text-xs font-bold uppercase tracking-wider">
                        <HeartCrack className="w-4 h-4 text-rose-600" />
                        <span>1. Sufrimiento del Consultante</span>
                      </div>
                      <p className="text-xs text-[#2A2A2A]/85 leading-relaxed">
                        {category.patientSuffering}
                      </p>
                    </div>

                    {/* Dimension 2: Conducta Observable */}
                    <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-2">
                      <div className="flex items-center gap-2 text-amber-900 text-xs font-bold uppercase tracking-wider">
                        <Activity className="w-4 h-4 text-amber-700" />
                        <span>2. Conducta Observable & Escape</span>
                      </div>
                      <p className="text-xs text-[#2A2A2A]/85 leading-relaxed">
                        {category.observableBehavior}
                      </p>
                    </div>

                    {/* Dimension 3: Contexto y Mantenedores */}
                    <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-200/80 space-y-2">
                      <div className="flex items-center gap-2 text-blue-900 text-xs font-bold uppercase tracking-wider">
                        <Target className="w-4 h-4 text-[#4D76B4]" />
                        <span>3. Contexto & Contingencias</span>
                      </div>
                      <p className="text-xs text-[#2A2A2A]/85 leading-relaxed">
                        {category.maintainingContext}
                      </p>
                    </div>
                  </div>

                  {/* Abordaje Conductual & Protocolos Basados en Evidencia */}
                  <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 uppercase tracking-wider">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>Abordaje Conductual y Terapias de Tercera Generación:</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#2A2A2A]">
                      {category.behavioralApproach}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {category.evidenceProtocols.map((protocol, pIdx) => (
                        <div
                          key={pIdx}
                          className="flex items-center gap-2 p-2 rounded-xl bg-white border border-emerald-200/70 text-xs text-[#2A2A2A] font-medium"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span>{protocol}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Ejemplos Comunes & Botón de Agendamiento */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-gray-100">
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-[#91A7BB] uppercase tracking-wider block">
                        Duración y Encuadre:
                      </span>
                      <span className="text-xs font-semibold text-[#2A2A2A]">
                        {category.recommendedDuration}
                      </span>
                    </div>

                    <button
                      onClick={() => handleSelect(category.title)}
                      className="px-6 py-3 rounded-xl bg-[#FFE571] hover:bg-[#ffe04d] text-[#2A2A2A] font-black text-xs sm:text-sm shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
                    >
                      <Calendar className="w-4 h-4 text-[#2A2A2A]" />
                      <span>Agendar Cita con este Motivo</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
