import React, { useState } from 'react';
import { User, ProblemRate, SiteBrandConfig } from '../../types';
import { computeRateStatistics, CLINICAL_DISORDERS_LIST } from '../../utils/rbac';
import {
  DollarSign,
  Award,
  Sparkles,
  TrendingUp,
  Scale,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Save,
  Info,
  Clock,
  ArrowRight,
  Plus,
  Trash2,
  X
} from 'lucide-react';

interface MisTarifasViewProps {
  andresUser: User;
  allPsychologists: User[];
  brandConfig: SiteBrandConfig;
  onUpdateAndresRates: (baseRateUsd: number, problemRates: ProblemRate[]) => void;
  onOpenBookingModal: (serviceId?: string, promotionId?: string) => void;
  isSuperAdmin: boolean;
}

export const MisTarifasView: React.FC<MisTarifasViewProps> = ({
  andresUser,
  allPsychologists,
  brandConfig,
  onUpdateAndresRates,
  onOpenBookingModal,
  isSuperAdmin
}) => {
  const [baseRateInput, setBaseRateInput] = useState<number>(
    andresUser.sessionRateUsd || brandConfig.andresSessionRateUsd || 45
  );

  const [problemRatesState, setProblemRatesState] = useState<ProblemRate[]>(
    andresUser.problemRates ||
      brandConfig.andresProblemRates || [
        { disorder: 'Trastorno del Espectro Autista (TEA)', priceUsd: 50, clinicalFocus: 'Evaluación funcional de contingencias y habilidades adaptativas' },
        { disorder: 'Trastorno Obsesivo-Compulsivo (TOC)', priceUsd: 45, clinicalFocus: 'Exposición con Prevención de Respuesta (EPR) y defusión' },
        { disorder: 'Ansiedad Generalizada y Fobias', priceUsd: 45, clinicalFocus: 'Desensibilización sistemática y aceptación conductual (ACT)' },
        { disorder: 'Depresión Mayor y Distimia', priceUsd: 45, clinicalFocus: 'Activación Conductual (BATD) y refuerzo positivo' },
        { disorder: 'Conflictos de Pareja e Interpersonales', priceUsd: 50, clinicalFocus: 'Psicoterapia Analítico Funcional (FAP) y asertividad' },
        { disorder: 'Dolor Crónico y Somático', priceUsd: 45, clinicalFocus: 'Manejo contextual del malestar y flexibilidad' }
      ]
  );

  const [isSavedRecently, setIsSavedRecently] = useState(false);
  const [showAddRateModal, setShowAddRateModal] = useState(false);
  const [newDisorderName, setNewDisorderName] = useState('');
  const [newPriceUsd, setNewPriceUsd] = useState(45);
  const [newClinicalFocus, setNewClinicalFocus] = useState('');

  // Compute live statistics with simulated updated rates for Andrés
  const simulatedPsychologists = allPsychologists.map((p) =>
    p.id === 'user-andres-rojas'
      ? {
          ...p,
          sessionRateUsd: baseRateInput,
          problemRates: problemRatesState,
          rateApprovalStatus: 'approved' as const
        }
      : p
  );

  const liveStats = computeRateStatistics(simulatedPsychologists);
  const generalStat = liveStats.find((s) => s.disorderId === 'general');

  const handlePriceChange = (disorderName: string, newPrice: number) => {
    setProblemRatesState((prev) =>
      prev.map((item) =>
        item.disorder === disorderName ? { ...item, priceUsd: Math.max(1, newPrice) } : item
      )
    );
  };

  const handleFocusChange = (disorderName: string, newFocus: string) => {
    setProblemRatesState((prev) =>
      prev.map((item) =>
        item.disorder === disorderName ? { ...item, clinicalFocus: newFocus } : item
      )
    );
  };

  const handleDeleteRate = (disorderName: string) => {
    setProblemRatesState((prev) => prev.filter((item) => item.disorder !== disorderName));
  };

  const handleAddNewRate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDisorderName.trim()) return;
    const newRate: ProblemRate = {
      id: `pr-${Date.now()}`,
      disorder: newDisorderName.trim(),
      priceUsd: Number(newPriceUsd) || 45,
      clinicalFocus: newClinicalFocus.trim() || 'Intervención y abordaje funcional basado en evidencia'
    };
    setProblemRatesState((prev) => [...prev, newRate]);
    setNewDisorderName('');
    setNewPriceUsd(45);
    setNewClinicalFocus('');
    setShowAddRateModal(false);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateAndresRates(baseRateInput, problemRatesState);
    setIsSavedRecently(true);
    setTimeout(() => setIsSavedRecently(false), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* HEADER SECTION */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#4D76B4]/10 text-[#4D76B4] text-xs font-bold uppercase tracking-wider">
          <DollarSign className="w-4 h-4 text-[#4D76B4]" />
          Consulta Clínica Exclusiva • Andrés Rojas
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2A2A2A]">
          Mis tarifas
        </h1>
        <p className="text-base text-[#2A2A2A]/75 leading-relaxed">
          Espacio clínico exclusivo de <strong>Andrés Rojas (admi)</strong>. Aquí se detallan los honorarios profesionales por sesión y áreas de abordaje clínico, así como su impacto directo en las métricas estadísticas globales del servicio.
        </p>
      </div>

      {/* FOUNDER & PSYCHOLOGIST PROFILE CARD */}
      <div className="bg-gradient-to-br from-white via-[#4D76B4]/5 to-[#FFE571]/10 rounded-3xl border-2 border-[#4D76B4]/30 p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Avatar Column */}
          <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
            <div className="relative w-56 h-72 sm:w-64 sm:h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white ring-4 ring-[#4D76B4]/20 group">
              <img
                src={brandConfig.andresPhotoUrl}
                alt="Andrés Rojas - admi"
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 text-white">
                <span className="text-xs uppercase tracking-wider text-[#FFE571] font-bold block">
                  admi
                </span>
                <span className="text-sm font-bold">Andrés Rojas</span>
                <span className="text-[11px] block text-white/80">F.P.V. 17.522</span>
              </div>
            </div>

            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-[#91A7BB]/30 shadow-xs text-xs font-bold text-[#2A2A2A]">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-emerald-200" />
              <span>Disponible para Consultas</span>
            </div>
          </div>

          {/* Profile Details Column */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black uppercase tracking-widest text-[#4D76B4] bg-[#4D76B4]/10 px-3 py-1 rounded-full">
                  Fundador y Psicólogo Clínico Colegiado
                </span>
                <span className="text-xs font-black bg-[#FFE571] text-[#2A2A2A] px-2.5 py-1 rounded-full">
                  F.P.V. 17.522
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#2A2A2A]">
                Andrés Rojas
              </h2>
              <p className="text-xs font-semibold text-[#91A7BB]">
                Caracas, Venezuela / Consulta Global Online • Licenciado en Psicología & Administrador de Recursos Humanos
              </p>
            </div>

            <blockquote className="border-l-4 border-[#FFE571] pl-4 py-1 italic text-sm text-[#2A2A2A]/85 bg-white/60 rounded-r-xl">
              "{brandConfig.andresMissionStatement}"
            </blockquote>

            <p className="text-sm text-[#2A2A2A]/80 leading-relaxed font-normal">
              {andresUser.clinicalExperience ||
                'Psicólogo y administrador de recursos humanos con experiencia en análisis funcional de la conducta en entornos clínicos y organizacionales.'}
            </p>

            {/* Techniques & Disorders Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-[#91A7BB]/25 space-y-2">
                <span className="text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider block">
                  Técnicas Conductuales Principales:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(andresUser.behavioralTechniques || [
                    'Análisis Funcional (ABC)',
                    'Activación Conductual (BA)',
                    'Terapia Contextual (ACT)',
                    'Psicoterapia FAP'
                  ]).map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-[#4D76B4]/10 text-[#4D76B4] px-2 py-0.5 rounded-md font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-[#91A7BB]/25 space-y-2">
                <span className="text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider block">
                  Trastornos Clínicos Atendidos:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(andresUser.disordersAddressed || [
                    'Ansiedad y Fobias',
                    'Depresión Mayor',
                    'TOC',
                    'Autismo (TEA)',
                    'Conflictos Interpersonales'
                  ]).map((dis, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-gray-100 text-[#2A2A2A] px-2 py-0.5 rounded-md font-medium"
                    >
                      {dis}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA to book with Andres */}
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => onOpenBookingModal('sesion-individual')}
                className="px-6 py-3 rounded-2xl bg-[#FFE571] text-[#2A2A2A] font-black text-xs sm:text-sm shadow-md hover:bg-[#ffe04d] transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#2A2A2A]" />
                <span>Agendar Consulta Directa con Andrés Rojas</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* EXCLUSIVE PROMOTION CARD FOR ANDRÉS ROJAS (Visible strictly in Mis tarifas if active AND visible) */}
      {brandConfig?.promotionConfig?.isActive && brandConfig?.promotionConfig?.isVisible !== false && (
        <div className="bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 rounded-3xl border-2 border-amber-300 p-6 sm:p-8 shadow-lg relative overflow-hidden space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 flex-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-200 text-amber-900 text-xs font-black uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{brandConfig.promotionConfig.badgeText || 'Promoción Exclusiva • Lic. Andrés Rojas'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#2A2A2A]">
                {brandConfig.promotionConfig.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#2A2A2A]/80 leading-relaxed max-w-2xl">
                {brandConfig.promotionConfig.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-white px-4 py-2.5 rounded-2xl border border-amber-300 shadow-xs text-center min-w-28">
                <span className="text-[10px] font-bold text-[#91A7BB] uppercase block">Descuento</span>
                <span className="text-2xl font-black text-amber-700">
                  {brandConfig.promotionConfig.discountPercent}% OFF
                </span>
              </div>
              <div className="bg-white px-4 py-2.5 rounded-2xl border border-amber-300 shadow-xs text-center min-w-28">
                <span className="text-[10px] font-bold text-[#91A7BB] uppercase block">Cupos Disponibles</span>
                <span className="text-2xl font-black text-[#4D76B4]">
                  {brandConfig.promotionConfig.remainingSlots} / {brandConfig.promotionConfig.totalSlots}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-amber-200">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-900 bg-amber-100/80 px-3.5 py-1.5 rounded-xl border border-amber-200">
              <span>CÓDIGO: {brandConfig.promotionConfig.code || 'CONDUCTA2026'}</span>
              <span className="text-[11px] font-sans font-medium text-amber-800">• Máximo {brandConfig.promotionConfig.maxUsagePerPatient || 1} uso por consultante</span>
            </div>

            <button
              onClick={() => onOpenBookingModal('sesion-individual', brandConfig.promotionConfig.id)}
              className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-[#FFE571] hover:bg-[#ffe04d] text-[#2A2A2A] font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
            >
              <Calendar className="w-4 h-4 text-[#2A2A2A]" />
              <span>Agendar Consulta con Promoción ({brandConfig.promotionConfig.discountPercent}% OFF)</span>
            </button>
          </div>
        </div>
      )}

      {/* LIVE STATISTICAL IMPACT RECALCULATION PANEL (Toggleable via Control Panel) */}
      {brandConfig?.statsVisibility?.isStatsImpactSectionVisible !== false && (
        <div className="bg-gradient-to-r from-[#4D76B4]/10 via-[#6BD4FF]/10 to-[#FFE571]/15 rounded-3xl border border-[#4D76B4]/30 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#4D76B4] uppercase tracking-wider">
                <TrendingUp className="w-4 h-4" />
                Impacto Estadístico en la Plataforma en Vivo
              </div>
              <h3 className="text-xl font-black text-[#2A2A2A]">
                Efecto de "Mis tarifas" en el Promedio, Mediana y Moda
              </h3>
              <p className="text-xs text-[#2A2A2A]/75">
                Cualquier modificación en estos valores altera automáticamente las métricas de transparencia arancelaria para toda la comunidad.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-[#91A7BB]/30 shadow-xs">
              <Scale className="w-4 h-4 text-[#4D76B4]" />
              <span className="text-xs font-bold text-[#2A2A2A]">Muestreo Activo en Vivo</span>
            </div>
          </div>

          {/* Global Summary Cards - Each Variable Independently Toggleable via Control Panel */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {brandConfig?.statsVisibility?.showMean !== false && (
              <div className="bg-white p-5 rounded-2xl border border-[#4D76B4]/20 shadow-xs text-center space-y-1">
                <span className="text-[11px] font-bold text-[#91A7BB] uppercase tracking-wider block">
                  Promedio General (Media)
                </span>
                <span className="text-3xl font-black text-[#4D76B4]">
                  ${generalStat ? generalStat.mean.toFixed(1) : baseRateInput} USD
                </span>
                <span className="text-[11px] text-[#2A2A2A]/70 block">
                  Por sesión clínica individual
                </span>
              </div>
            )}

            {brandConfig?.statsVisibility?.showMedian !== false && (
              <div className="bg-white p-5 rounded-2xl border border-[#4D76B4]/20 shadow-xs text-center space-y-1">
                <span className="text-[11px] font-bold text-[#91A7BB] uppercase tracking-wider block">
                  Mediana General
                </span>
                <span className="text-3xl font-black text-[#2A2A2A]">
                  ${generalStat ? generalStat.median : baseRateInput} USD
                </span>
                <span className="text-[11px] text-[#2A2A2A]/70 block">
                  Punto medio de la muestra
                </span>
              </div>
            )}

            {brandConfig?.statsVisibility?.showMode !== false && (
              <div className="bg-white p-5 rounded-2xl border border-[#4D76B4]/20 shadow-xs text-center space-y-1">
                <span className="text-[11px] font-bold text-[#91A7BB] uppercase tracking-wider block">
                  Moda General
                </span>
                <span className="text-3xl font-black text-[#7a6400]">
                  ${generalStat ? generalStat.mode : baseRateInput} USD
                </span>
                <span className="text-[11px] text-[#2A2A2A]/70 block">
                  Valor más frecuente entre profesionales
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* EDITABLE RATES FORM (FOR ANDRÉS ROJAS / SUPERADMIN) - RESTRUCTURED TO RESEMBLE INICIO CARDS */}
      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl border border-[#91A7BB]/30 p-6 sm:p-8 shadow-md space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#91A7BB]/20">
          <div>
            <h3 className="text-xl font-black text-[#2A2A2A]">
              Baremos y Tarifas por Consulta de Andrés Rojas
            </h3>
            <p className="text-xs text-[#2A2A2A]/70">
              Ajusta tu tarifa general y los aranceles específicos para cada problemática clínica con diseño modular idéntico a la portada.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isSuperAdmin && (
              <>
                <button
                  type="button"
                  onClick={() => setShowAddRateModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-300 font-bold text-xs hover:bg-emerald-100 transition-all shadow-xs"
                >
                  <Plus className="w-4 h-4 text-emerald-600" />
                  <span>Agregar Categoría</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#4D76B4] text-white font-bold text-xs shadow-md hover:bg-[#3d629a] transition-all"
                >
                  <Save className="w-4 h-4 text-[#FFE571]" />
                  <span>Guardar y Actualizar Baremos</span>
                </button>
              </>
            )}
          </div>
        </div>

        {isSavedRecently && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Tus honorarios se han actualizado exitosamente. El promedio, mediana y moda se han recalculado en vivo.</span>
          </div>
        )}

        {/* Base Session Rate Input */}
        <div className="max-w-md p-5 rounded-2xl bg-[#4D76B4]/5 border border-[#4D76B4]/20 space-y-2">
          <label className="block text-xs font-bold text-[#4D76B4] uppercase tracking-wider">
            Tarifa Base General por Sesión Clínica ($ USD)
          </label>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#91A7BB]">
                $
              </span>
              <input
                type="number"
                min="10"
                max={brandConfig.maxSessionRateLimitUsd || 100}
                value={baseRateInput}
                onChange={(e) => setBaseRateInput(Number(e.target.value))}
                disabled={!isSuperAdmin}
                className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-[#91A7BB]/40 text-sm font-black text-[#2A2A2A] focus:outline-hidden focus:border-[#4D76B4] disabled:bg-gray-100"
              />
            </div>
            <span className="text-xs font-bold text-[#91A7BB]">USD / Sesión</span>
          </div>
          <span className="text-[11px] text-[#91A7BB] block">
            Tope arancelario fijado en la plataforma: ${brandConfig.maxSessionRateLimitUsd || 100} USD.
          </span>
        </div>

        {/* Problem-Specific Rates Grid - Styled similarly to Inicio (Home) Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-black text-[#2A2A2A] uppercase tracking-wider">
              Cuadros de Tarifas por Problemática Clínica ({problemRatesState.length} Áreas):
            </h4>
            <span className="text-xs text-[#91A7BB] font-semibold">
              Estructura geométrica empírica
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {problemRatesState.map((pr, index) => {
              // Find matching stat for this disorder
              const matchedStat = liveStats.find(
                (s) =>
                  s.disorderName.toLowerCase().includes(pr.disorder.toLowerCase()) ||
                  pr.disorder.toLowerCase().includes(s.disorderName.toLowerCase())
              );

              // Palette for badges matching Inicio pillars
              const badgeColors = [
                'bg-[#4D76B4]/15 text-[#4D76B4]',
                'bg-[#6BD4FF]/25 text-[#007da8]',
                'bg-[#FFE571]/40 text-[#7a6400]',
                'bg-[#4D94FF]/20 text-[#2563eb]',
                'bg-emerald-100 text-emerald-800',
                'bg-purple-100 text-purple-800'
              ];
              const badgeStyle = badgeColors[index % badgeColors.length];

              return (
                <div
                  key={pr.id || pr.disorder || index}
                  className="ar-card p-6 space-y-4 relative group flex flex-col justify-between rounded-3xl border border-[#91A7BB]/25 bg-white shadow-xs hover:shadow-md hover:border-[#4D76B4]/40 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl ${badgeStyle} flex items-center justify-center font-black text-lg`}>
                        {String(index + 1).padStart(2, '0')}
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] font-bold text-[#91A7BB] uppercase block">Honorario Andrés Rojas</span>
                        <span className="text-xl font-black text-[#4D76B4]">
                          ${pr.priceUsd} USD
                        </span>
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-[#2A2A2A] leading-snug">
                      {pr.disorder}
                    </h3>

                    <p className="text-xs text-[#91A7BB] font-semibold">
                      {pr.clinicalFocus || 'Intervención y abordaje funcional basado en evidencia empírica.'}
                    </p>

                    {matchedStat && (
                      <div className="p-2.5 rounded-xl bg-[#4D76B4]/5 border border-[#4D76B4]/15 text-[11px] text-[#2A2A2A]/80 flex items-center justify-between">
                        <span>Promedio global:</span>
                        <span className="font-bold text-[#4D76B4]">${matchedStat.mean.toFixed(1)} USD</span>
                      </div>
                    )}
                  </div>

                  {/* SuperAdmin in-place editor controls */}
                  {isSuperAdmin && (
                    <div className="pt-3 border-t border-gray-100 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1 text-xs">
                          <span className="text-[11px] font-bold text-gray-500">Tarifa:</span>
                          <div className="relative w-24">
                            <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">$</span>
                            <input
                              type="number"
                              min="10"
                              max={brandConfig.maxSessionRateLimitUsd || 100}
                              value={pr.priceUsd}
                              onChange={(e) => handlePriceChange(pr.disorder, Number(e.target.value))}
                              className="w-full pl-6 pr-2 py-1 rounded-lg border border-gray-300 text-xs font-black text-right text-[#2A2A2A]"
                            />
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteRate(pr.disorder)}
                          className="p-1.5 text-gray-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors"
                          title="Eliminar este baremo"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <input
                        type="text"
                        value={pr.clinicalFocus || ''}
                        onChange={(e) => handleFocusChange(pr.disorder, e.target.value)}
                        placeholder="Descripción / foco clínico..."
                        className="w-full px-2.5 py-1 text-[11px] rounded-lg border border-gray-200 text-[#2A2A2A]"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {isSuperAdmin && (
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-100">
            <span className="text-xs text-[#91A7BB]">
              Modifica, agrega o elimina cualquier categoría de baremo libremente.
            </span>
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3 rounded-2xl bg-[#4D76B4] text-white font-bold text-xs shadow-md hover:bg-[#3d629a] transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4 text-[#FFE571]" />
              <span>Guardar Cambios de Mis Tarifas</span>
            </button>
          </div>
        )}
      </form>

      {/* Modal to Add New Rate Category */}
      {showAddRateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-gray-200 space-y-5 animate-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#4D76B4]/10 text-[#4D76B4] flex items-center justify-center">
                  <Plus className="w-4 h-4" />
                </div>
                <h3 className="font-black text-base text-[#2A2A2A]">
                  Agregar Nuevo Baremo
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddRateModal(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddNewRate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                  Nombre del Trastorno / Categoría *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Trastorno de Pánico y Agorafobia"
                  value={newDisorderName}
                  onChange={(e) => setNewDisorderName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-bold focus:border-[#4D76B4] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                  Honorario Andrés Rojas ($ USD) *
                </label>
                <input
                  type="number"
                  min="10"
                  max={brandConfig.maxSessionRateLimitUsd || 100}
                  required
                  value={newPriceUsd}
                  onChange={(e) => setNewPriceUsd(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs font-black focus:border-[#4D76B4] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                  Abordaje / Foco Clínico
                </label>
                <textarea
                  rows={2}
                  placeholder="Ej: Exposición interoceptiva y aceptación psicológica contextual..."
                  value={newClinicalFocus}
                  onChange={(e) => setNewClinicalFocus(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-xs focus:border-[#4D76B4] focus:outline-hidden"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddRateModal(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#4D76B4] text-white text-xs font-bold hover:bg-[#3d629a] shadow-sm flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4 text-[#FFE571]" />
                  <span>Agregar Baremo</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
