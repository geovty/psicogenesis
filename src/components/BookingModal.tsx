import React, { useState, useEffect } from 'react';
import { TherapyRate, AppointmentBooking, SiteBrandConfig, PromotionConfig } from '../types';
import {
  X,
  Calendar,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Video,
  MapPin,
  Tag,
  AlertCircle,
  FileText,
  DollarSign,
  HelpCircle,
  Lock
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  rates: TherapyRate[];
  selectedServiceId?: string;
  prefilledReason?: string;
  prefilledPromoId?: string;
  brandConfig?: SiteBrandConfig;
  existingBookings?: AppointmentBooking[];
  onSaveBooking: (booking: Omit<AppointmentBooking, 'id' | 'status' | 'createdAt'>) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  rates,
  selectedServiceId,
  prefilledReason = '',
  prefilledPromoId,
  brandConfig,
  existingBookings = [],
  onSaveBooking
}) => {
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [consultationReason, setConsultationReason] = useState(prefilledReason);
  const [modality, setModality] = useState<'Online (Videollamada)' | 'Presencial (Caracas / Consultorio)'>('Online (Videollamada)');
  const [preferredSchedule, setPreferredSchedule] = useState('');
  const [serviceId, setServiceId] = useState(selectedServiceId || (rates[0]?.id || 'sesion-individual'));
  const [selectedDuration, setSelectedDuration] = useState<60 | 90 | 120>(60);
  const [selectedPromoId, setSelectedPromoId] = useState<string>(prefilledPromoId || '');
  const [informedConsentAccepted, setInformedConsentAccepted] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledReason) {
      setConsultationReason(prefilledReason);
    }
  }, [prefilledReason]);

  useEffect(() => {
    if (prefilledPromoId) {
      setSelectedPromoId(prefilledPromoId);
    }
  }, [prefilledPromoId]);

  if (!isOpen) return null;

  const promoConfig = brandConfig?.promotionConfig;
  const isPromoActive = promoConfig && promoConfig.isActive;
  const hourlyConfig = brandConfig?.hourlyRateConfig;
  const isHourlyActive = hourlyConfig?.isHourlyCalculatorEnabled;

  const selectedRate = rates.find((r) => r.id === serviceId);
  const baseRateUsd = selectedRate?.priceUsd || brandConfig?.andresSessionRateUsd || 45;

  // Calculate pricing based on duration multiplier:
  // 1 hr = 100%, 1.5 hr = +50% (1.5x), 2 hr = +100% (2x)
  let calculatedPrice = baseRateUsd;
  if (isHourlyActive) {
    if (selectedDuration === 90) {
      calculatedPrice = Math.round(baseRateUsd * 1.5 * 10) / 10;
    } else if (selectedDuration === 120) {
      calculatedPrice = baseRateUsd * 2;
    }
  }

  // Calculate discount if promo applied
  let discountUsd = 0;
  let finalPrice = calculatedPrice;

  const applyingPromo = isPromoActive && selectedPromoId === promoConfig.id;
  if (applyingPromo && promoConfig) {
    discountUsd = Math.round(((calculatedPrice * promoConfig.discountPercent) / 100) * 10) / 10;
    finalPrice = Math.max(1, calculatedPrice - discountUsd);
  }

  // Validation: Restricción Unipersonal (Un paciente no puede aplicar la misma promo más de N veces)
  const checkPatientPromoUsage = (email: string) => {
    if (!applyingPromo || !promoConfig) return { allowed: true };
    const timesUsed = existingBookings.filter(
      (b) =>
        b.appliedPromotionId === promoConfig.id &&
        b.patientEmail.trim().toLowerCase() === email.trim().toLowerCase() &&
        b.status !== 'Cancelada'
    ).length;

    if (timesUsed >= (promoConfig.maxUsagePerPatient || 1)) {
      return {
        allowed: false,
        message: `Ya has aplicado previamente a la promoción "${promoConfig.title}" (${timesUsed} uso(s)). El límite establecido es de ${promoConfig.maxUsagePerPatient} uso por consultante.`
      };
    }

    if (promoConfig.remainingSlots <= 0) {
      return {
        allowed: false,
        message: `Los cupos promocionales para "${promoConfig.title}" se encuentran agotados.`
      };
    }

    return { allowed: true };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    if (!patientName.trim() || !patientEmail.trim() || !consultationReason.trim()) {
      setValidationError('Por favor completa todos los campos obligatorios (*).');
      return;
    }

    if (!informedConsentAccepted) {
      setValidationError('Debes leer y aceptar el Consentimiento Informado y Marco Ético para continuar.');
      return;
    }

    // Check promo restriction
    const promoUsageCheck = checkPatientPromoUsage(patientEmail);
    if (!promoUsageCheck.allowed) {
      setValidationError(promoUsageCheck.message || 'Restricción de promoción activa.');
      return;
    }

    onSaveBooking({
      patientName: patientName.trim(),
      patientEmail: patientEmail.trim(),
      patientPhone: patientPhone.trim(),
      consultationReason: consultationReason.trim(),
      modality,
      preferredSchedule: preferredSchedule || 'Horario a convenir con coordinación',
      serviceId,
      hourlyDurationMinutes: selectedDuration,
      appliedPromotionId: applyingPromo && promoConfig ? promoConfig.id : undefined,
      appliedPromotionTitle: applyingPromo && promoConfig ? promoConfig.title : undefined,
      discountUsd: applyingPromo ? discountUsd : undefined,
      finalPriceUsd: finalPrice,
      informedConsentAccepted: true
    });

    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setPatientName('');
    setPatientEmail('');
    setPatientPhone('');
    setConsultationReason('');
    setPreferredSchedule('');
    setSelectedPromoId('');
    setInformedConsentAccepted(false);
    setValidationError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A2A2A]/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-[#91A7BB]/30 max-h-[92vh] overflow-y-auto relative">
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#91A7BB] hover:text-[#2A2A2A] hover:bg-gray-100 transition-colors"
          aria-label="Cerrar ventana de agendamiento"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-5 animate-in fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
                Solicitud Registrada con Éxito
              </span>
              <h3 className="text-2xl font-black text-[#2A2A2A]">
                ¡Consulta Agendada!
              </h3>
            </div>
            <p className="text-sm text-[#2A2A2A]/80 max-w-md mx-auto leading-relaxed">
              Gracias, <strong>{patientName}</strong>. El Lic. Andrés Rojas (FPV 17522) o su equipo de coordinación revisará tu motivo de consulta y se comunicará contigo vía WhatsApp ({patientPhone}) o correo ({patientEmail}) para coordinar la fecha exacta.
            </p>

            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-xs text-[#2A2A2A] text-left max-w-md mx-auto space-y-1.5 font-medium">
              <div>• <strong>Modalidad:</strong> {modality}</div>
              <div>• <strong>Duración:</strong> {selectedDuration} minutos</div>
              <div>• <strong>Inversión Estimada:</strong> ${finalPrice} USD {discountUsd > 0 && <span className="text-emerald-700 font-bold">(Descuento de ${discountUsd} aplicado)</span>}</div>
              <div>• <strong>Motivo registrado:</strong> {consultationReason}</div>
              <div>• <strong>Consentimiento informado:</strong> Aceptado formalmente</div>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 max-w-md mx-auto">
              <strong>Próximo Paso:</strong> Una vez confirmado el pago con el comprobante bancario, el SuperAdmin emitirá tu <strong>Token de Acceso (PSI-2026-XXX)</strong> para ingresar a la Sala Virtual de Zoom.
            </div>

            <button
              onClick={handleResetAndClose}
              className="px-7 py-3 rounded-2xl bg-[#4D76B4] text-white font-bold text-sm shadow-md hover:bg-[#3d629a] transition-all"
            >
              Entendido, volver a la plataforma
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Header */}
            <div className="border-b border-gray-100 pb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="p-2 rounded-xl bg-[#4D76B4]/10 text-[#4D76B4]">
                  <Calendar className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#2A2A2A]">
                    Agendar Consulta Clínica
                  </h3>
                  <p className="text-xs text-[#91A7BB]">
                    Atención psicológica guiada por Análisis de la Conducta • Lic. Andrés Rojas (FPV 17522)
                  </p>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {validationError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* PROMOTION SELECTOR (Only accessible when booked directly via Mis tarifas and promo is active) */}
            {isPromoActive && promoConfig && prefilledPromoId === promoConfig.id && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-300 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-black uppercase text-amber-900 tracking-wider">
                    <Tag className="w-4 h-4 text-amber-700" />
                    <span>Promoción Disponible: {promoConfig.badgeText}</span>
                  </div>
                  <span className="text-[11px] font-bold text-amber-800 bg-white px-2 py-0.5 rounded-full border border-amber-300">
                    {promoConfig.remainingSlots} cupo(s) restantes
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold text-[#2A2A2A]">
                      {promoConfig.title} ({promoConfig.discountPercent}% OFF)
                    </h4>
                    <p className="text-xs text-[#2A2A2A]/70">
                      {promoConfig.description}
                    </p>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer flex-shrink-0">
                    <input
                      type="checkbox"
                      checked={selectedPromoId === promoConfig.id}
                      onChange={(e) => setSelectedPromoId(e.target.checked ? promoConfig.id : '')}
                      disabled={promoConfig.remainingSlots <= 0}
                      className="w-4 h-4 text-[#4D76B4] rounded-sm focus:ring-[#4D76B4]"
                    />
                    <span className="text-xs font-bold text-[#2A2A2A]">
                      {selectedPromoId === promoConfig.id ? 'Aplicada' : 'Aplicar Promo'}
                    </span>
                  </label>
                </div>
              </div>
            )}

            {/* Service & Duration Selection */}
            {/* Service & Duration Selection */}
            {(() => {
              const cms = brandConfig?.bookingFlowCmsConfig;
              const isHourlyCalcVisible =
                brandConfig?.hourlyRateConfig?.isVisible !== false &&
                brandConfig?.hourlyRateConfig?.isHourlyCalculatorEnabled !== false;
              const points =
                cms?.firstSessionPoints && cms.firstSessionPoints.length > 0
                  ? cms.firstSessionPoints
                  : [
                      'Entrevista clínica y registro de antecedentes / respuestas / consecuencias (A-B-C).',
                      'Establecimiento de línea base funcional y descarte de emergencias psiquiátricas.',
                      'Propuesta operativa de objetivos conductuales cuantificables.'
                    ];

              return (
                <>
                  <div className={`grid grid-cols-1 ${isHourlyCalcVisible ? 'sm:grid-cols-2' : ''} gap-4`}>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#4D76B4] mb-1.5">
                        {cms?.serviceModalLabel || 'MODALIDAD O SERVICIO *'}
                      </label>
                      <select
                        value={serviceId}
                        onChange={(e) => setServiceId(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#91A7BB]/40 text-xs sm:text-sm focus:outline-hidden focus:border-[#4D76B4] bg-white font-medium text-[#2A2A2A]"
                      >
                        {rates.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.title} — ${r.priceUsd} USD
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Hourly Duration Selector (1h, 1.5h, 2h) - Only visible if Hourly Calculator is visible */}
                    {isHourlyCalcVisible && (
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#4D76B4] mb-1.5 flex items-center justify-between">
                          <span>{cms?.durationModalLabel || 'DURACIÓN DE LA SESIÓN *'}</span>
                          <span className="text-[10px] text-[#91A7BB] lowercase font-normal">
                            {cms?.durationSubtitle || '(1h base / 1.5h / 2h)'}
                          </span>
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedDuration(60)}
                            className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                              selectedDuration === 60
                                ? 'border-[#4D76B4] bg-[#4D76B4] text-white shadow-2xs'
                                : 'border-gray-200 bg-gray-50 text-[#2A2A2A] hover:bg-gray-100'
                            }`}
                          >
                            {brandConfig?.hourlyRateConfig?.label1Hour || cms?.duration1HourLabel || '1 Hora (60m)'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedDuration(90)}
                            className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                              selectedDuration === 90
                                ? 'border-[#4D76B4] bg-[#4D76B4] text-white shadow-2xs'
                                : 'border-gray-200 bg-gray-50 text-[#2A2A2A] hover:bg-gray-100'
                            }`}
                          >
                            {brandConfig?.hourlyRateConfig?.label1_5Hour || cms?.duration1_5HourLabel || '1.5 Horas (+50%)'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedDuration(120)}
                            className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                              selectedDuration === 120
                                ? 'border-[#4D76B4] bg-[#4D76B4] text-white shadow-2xs'
                                : 'border-gray-200 bg-gray-50 text-[#2A2A2A] hover:bg-gray-100'
                            }`}
                          >
                            {brandConfig?.hourlyRateConfig?.label2Hours || cms?.duration2HourLabel || '2 Horas (2x)'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* TRANSPARENT PRICING & FIRST SESSION BREAKDOWN CARD */}
                  <div className="p-4 rounded-2xl bg-[#4D76B4]/5 border border-[#4D76B4]/20 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#4D76B4] uppercase tracking-wider">
                        {cms?.ratesBreakdownTitle || 'DESGLOSE DE TARIFAS Y PRIMERA SESIÓN: $45 USD'}
                      </span>
                      <div className="text-right">
                        {discountUsd > 0 && (
                          <span className="text-xs text-gray-400 line-through mr-2">
                            ${calculatedPrice} USD
                          </span>
                        )}
                        <span className="text-base font-black text-[#2A2A2A]">
                          ${finalPrice} USD
                        </span>
                      </div>
                    </div>

                    <div className="text-xs text-[#2A2A2A]/80 space-y-1">
                      <div className="flex items-center gap-1.5 font-semibold text-[#2A2A2A]">
                        <Clock className="w-3.5 h-3.5 text-[#4D76B4]" />
                        <span>{cms?.ratesBreakdownSubtitle || 'Duración de 50-60 minutos estándar por bloque clínico.'}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-white border border-[#4D76B4]/15 space-y-1 text-[11px]">
                        <strong>{cms?.firstSessionStructureTitle || 'Estructura de la Primera Sesión (Evaluación + Triaje):'}</strong>
                        <ul className="list-disc pl-4 space-y-0.5 text-[#2A2A2A]/75">
                          {points.map((pt, i) => (
                            <li key={i}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </>
              );
            })()}

            {/* Modality Radio */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#4D76B4] mb-1.5">
                Formato de la Consulta *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                    modality === 'Online (Videollamada)'
                      ? 'border-[#4D76B4] bg-[#4D76B4]/10 text-[#4D76B4]'
                      : 'border-[#91A7BB]/30 text-[#2A2A2A]'
                  }`}
                >
                  <input
                    type="radio"
                    name="modality"
                    value="Online (Videollamada)"
                    checked={modality === 'Online (Videollamada)'}
                    onChange={() => setModality('Online (Videollamada)')}
                    className="sr-only"
                  />
                  <Video className="w-4 h-4 flex-shrink-0" />
                  <span>Online (Sala Virtual de Zoom por Token)</span>
                </label>

                <label
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                    modality === 'Presencial (Caracas / Consultorio)'
                      ? 'border-[#4D76B4] bg-[#4D76B4]/10 text-[#4D76B4]'
                      : 'border-[#91A7BB]/30 text-[#2A2A2A]'
                  }`}
                >
                  <input
                    type="radio"
                    name="modality"
                    value="Presencial (Caracas / Consultorio)"
                    checked={modality === 'Presencial (Caracas / Consultorio)'}
                    onChange={() => setModality('Presencial (Caracas / Consultorio)')}
                    className="sr-only"
                  />
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span>Presencial (Caracas, Venezuela)</span>
                </label>
              </div>
            </div>

            {/* Personal Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#2A2A2A] mb-1">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Valentina Ramos"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#91A7BB]/40 text-xs sm:text-sm focus:outline-hidden focus:border-[#4D76B4]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2A2A2A] mb-1">
                  Correo Electrónico *
                </label>
                <input
                  type="email"
                  required
                  placeholder="ejemplo@correo.com"
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#91A7BB]/40 text-xs sm:text-sm focus:outline-hidden focus:border-[#4D76B4]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#2A2A2A] mb-1">
                  Teléfono / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+58 412 1234567"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#91A7BB]/40 text-xs sm:text-sm focus:outline-hidden focus:border-[#4D76B4]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2A2A2A] mb-1">
                  Horario o Días Preferidos
                </label>
                <input
                  type="text"
                  placeholder="Ej. Martes o Jueves por la tarde"
                  value={preferredSchedule}
                  onChange={(e) => setPreferredSchedule(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#91A7BB]/40 text-xs sm:text-sm focus:outline-hidden focus:border-[#4D76B4]"
                />
              </div>
            </div>

            {/* Consultation Reason (Pre-loaded from A-Z modal or categories) */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-[#4D76B4] uppercase tracking-wider">
                Motivo Principal de Consulta *
              </label>
              <textarea
                required
                rows={3}
                placeholder="Describe qué estás experimentando, qué conductas quisieras modificar o qué malestar estás enfrentando actualmente..."
                value={consultationReason}
                onChange={(e) => setConsultationReason(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#91A7BB]/40 text-xs sm:text-sm focus:outline-hidden focus:border-[#4D76B4]"
              />
            </div>

            {/* MANDATORY INFORMED CONSENT CHECKBOX */}
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={informedConsentAccepted}
                  onChange={(e) => setInformedConsentAccepted(e.target.checked)}
                  className="w-4 h-4 text-[#4D76B4] rounded-sm focus:ring-[#4D76B4] mt-0.5"
                />
                <span className="text-xs text-[#2A2A2A] leading-relaxed">
                  <strong>Consentimiento Informado Obligatorio:</strong> Acepto el marco ético y
                  deontológico de la consulta psicológica clínica, el acuerdo de confidencialidad
                  profesional (FPV 17522) y el encuadre terapéutico online. Comprendo que este servicio
                  no atiende urgencias psiquiátricas inmediatas de riesgo vital.
                </span>
              </label>
            </div>

            {/* Submit buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-[#2A2A2A] hover:bg-gray-100 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-7 py-3 rounded-2xl bg-[#FFE571] hover:bg-[#ffe04d] text-[#2A2A2A] font-black text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 text-[#4D76B4]" />
                <span>Confirmar y Enviar Solicitud</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
