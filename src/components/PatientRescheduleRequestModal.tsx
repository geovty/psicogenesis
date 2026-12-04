import React, { useState } from 'react';
import { AppointmentBooking } from '../types';
import {
  RefreshCw,
  X,
  Calendar,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Shield,
  Users
} from 'lucide-react';

interface PatientRescheduleRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking?: AppointmentBooking | null;
  patientBooking?: AppointmentBooking | null;
  onConfirmRescheduleRequest?: (
    bookingId: string,
    newPreferredSchedule: string,
    reason: string
  ) => void;
  onSubmitRescheduleRequest?: (
    bookingId: string,
    newPreferredSchedule: string,
    reason: string
  ) => void;
}

export const PatientRescheduleRequestModal: React.FC<PatientRescheduleRequestModalProps> = ({
  isOpen,
  onClose,
  booking,
  patientBooking,
  onConfirmRescheduleRequest,
  onSubmitRescheduleRequest
}) => {
  const activeBooking = booking || patientBooking;
  const dispatchSubmit = onConfirmRescheduleRequest || onSubmitRescheduleRequest || (() => {});
  const [newSchedule, setNewSchedule] = useState('');
  const [reason, setReason] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen || !activeBooking) return null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchedule.trim() || !reason.trim() || !activeBooking) return;

    dispatchSubmit(activeBooking.id, newSchedule.trim(), reason.trim());
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A2A2A]/70 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#4D76B4]/30 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#91A7BB] hover:text-[#2A2A2A] hover:bg-gray-100 transition-colors"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-[#2A2A2A]">
              ¡Solicitud de Reagendación Enviada!
            </h3>
            <p className="text-xs sm:text-sm text-[#2A2A2A]/75 leading-relaxed">
              Tu solicitud ha sido remitida con éxito a los <strong>tres canales autorizados</strong>:{' '}
              el <strong>Admi General</strong>, el <strong>Moderador</strong> y tu{' '}
              <strong>Psicólogo asignado</strong> ({activeBooking?.psychologistName || 'Lic. Andrés Rojas'}).
            </p>
          </div>
        ) : (
          <form onSubmit={handleFormSubmit} className="space-y-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4D76B4]/10 text-[#4D76B4] text-xs font-bold uppercase tracking-wider">
                <RefreshCw className="w-3.5 h-3.5 text-[#4D76B4]" />
                Protocolo de Reagendación de Cita
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#2A2A2A]">
                Solicitar Reagendar Cita
              </h2>
              <p className="text-xs text-[#2A2A2A]/70">
                Solo puedes mantener una cita activa en curso. Completa tus nuevos horarios deseados
                para coordinar la reprogramación.
              </p>
            </div>

            {/* Current Booking Info Box */}
            <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-xs space-y-1.5">
              <span className="text-[#4D76B4] font-bold block uppercase tracking-wider text-[10px]">
                Cita Agendada Actualmente:
              </span>
              <div className="font-bold text-[#2A2A2A]">
                {activeBooking.preferredSchedule} • {activeBooking.modality}
              </div>
              <div className="text-[#91A7BB]">
                Especialista: {activeBooking.psychologistName || 'Lic. Andrés Rojas (FPV 17522)'}
              </div>
            </div>

            {/* Target notification alert */}
            <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-[11px] text-blue-900 flex items-start gap-2">
              <Users className="w-4 h-4 text-[#4D76B4] flex-shrink-0 mt-0.5" />
              <span>
                Esta solicitud notificará simultáneamente al <strong>Admi General</strong>, al{' '}
                <strong>Moderador</strong> y al <strong>Psicólogo</strong> para asegurar máxima
                agilidad en la confirmación.
              </span>
            </div>

            {/* New Desired Schedule Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#2A2A2A] uppercase tracking-wider">
                Nuevo Horario o Intervalo Deseado:
              </label>
              <input
                type="text"
                required
                placeholder="Ejemplo: Martes o Jueves entre 3:00 PM y 6:00 PM"
                value={newSchedule}
                onChange={(e) => setNewSchedule(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#91A7BB]/40 focus:border-[#4D76B4] focus:outline-hidden text-xs sm:text-sm text-[#2A2A2A]"
              />
            </div>

            {/* Reason for rescheduling */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#2A2A2A] uppercase tracking-wider">
                Motivo de la Reagendación:
              </label>
              <textarea
                required
                rows={3}
                placeholder="Indica brevemente el motivo del cambio (ajuste laboral, choque de horario, viaje, etc.)..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-[#91A7BB]/40 focus:border-[#4D76B4] focus:outline-hidden text-xs text-[#2A2A2A]"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#2A2A2A] hover:bg-gray-100"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#4D76B4] hover:bg-[#3d629a] text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5 text-[#FFE571]" />
                <span>Enviar Solicitud a Admi, Moderador y Psicólogo</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
