import React, { useState } from 'react';
import { AppointmentBooking, SimulatedEmail } from '../types';
import {
  Mail,
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle2,
  X,
  Send,
  UserCheck,
  RefreshCw
} from 'lucide-react';

interface PatientRescheduleEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  email: SimulatedEmail;
  booking: AppointmentBooking;
  onConfirmReschedule: (bookingId: string, newSchedule: string) => void;
}

export const PatientRescheduleEmailModal: React.FC<PatientRescheduleEmailModalProps> = ({
  isOpen,
  onClose,
  email,
  booking,
  onConfirmReschedule
}) => {
  const [selectedSlot, setSelectedSlot] = useState('');
  const [patientNotes, setPatientNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot.trim()) return;
    onConfirmReschedule(booking.id, selectedSlot.trim() + (patientNotes ? ` (${patientNotes})` : ''));
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A2A2A]/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#91A7BB]/30 max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in-95 duration-200 space-y-6">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#91A7BB] hover:text-[#2A2A2A] hover:bg-gray-100 transition-colors"
          aria-label="Cerrar modal de reagendación"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Email Header Simulation */}
        <div className="border-b border-gray-200 pb-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#4D76B4] uppercase tracking-wider">
            <Mail className="w-4 h-4" />
            <span>Correo Electrónico Recibido (Simulación en Vivo)</span>
          </div>
          <h2 className="text-xl font-black text-[#2A2A2A]">{email.subject}</h2>
          <div className="text-xs text-[#91A7BB] space-y-0.5">
            <div>
              <strong>De:</strong> {email.fromName} &lt;consultas@psicogenesis.org&gt;
            </div>
            <div>
              <strong>Para:</strong> {email.toName} &lt;{email.toEmail}&gt;
            </div>
            <div>
              <strong>Fecha:</strong> {new Date(email.date).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Email Body */}
        <div className="space-y-4 text-xs sm:text-sm text-[#2A2A2A]/85 leading-relaxed bg-gray-50 p-5 rounded-2xl border border-gray-100">
          <p>{email.body}</p>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-amber-900 text-xs">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>Horarios Disponibles Ofrecidos por el Psicólogo:</span>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-amber-200/80 font-mono text-xs font-bold text-[#2A2A2A]">
              {email.availableSlotsText}
            </div>
          </div>

          <p className="text-xs text-[#2A2A2A]/70">
            Por favor, ingresa en la plataforma con tu usuario activo y selecciona un nuevo intervalo dentro de los horarios indicados arriba para confirmar tu nueva cita.
          </p>
        </div>

        {/* Reschedule Action Form */}
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#4D76B4] uppercase tracking-wider">
              Selecciona tu Nueva Hora de Consulta (Dentro del Intérvalo Ofrecido):
            </label>
            <input
              type="text"
              required
              placeholder="Ejemplo: Lunes 28 de Octubre a las 4:00 PM"
              value={selectedSlot}
              onChange={(e) => setSelectedSlot(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#91A7BB]/40 text-xs sm:text-sm text-[#2A2A2A] focus:outline-hidden focus:border-[#4D76B4]"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#91A7BB] uppercase tracking-wider">
              Nota o confirmación adicional (opcional):
            </label>
            <input
              type="text"
              placeholder="Ejemplo: De acuerdo, me conectaré por videollamada a esa hora."
              value={patientNotes}
              onChange={(e) => setPatientNotes(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#91A7BB]/30 text-xs text-[#2A2A2A] focus:outline-hidden focus:border-[#4D76B4]"
            />
          </div>

          {isSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>¡Cita reagendada exitosamente con tu psicólogo!</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#2A2A2A] hover:bg-gray-100"
            >
              Cerrar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#4D76B4] text-white font-bold text-xs shadow-md hover:bg-[#3d629a] transition-all flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4 text-[#FFE571]" />
              <span>Confirmar Reagendación de Cita</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface PsychologistReschedulePromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  psychologist: { id: string; name: string };
  affectedBookings: AppointmentBooking[];
  onConfirmUnavailabilityWithReschedule: (
    newScheduleHours: string,
    affectedBookingIds: string[]
  ) => void;
}

export const PsychologistReschedulePromptModal: React.FC<PsychologistReschedulePromptModalProps> = ({
  isOpen,
  onClose,
  psychologist,
  affectedBookings,
  onConfirmUnavailabilityWithReschedule
}) => {
  const [newScheduleInput, setNewScheduleInput] = useState(
    'Lunes a Jueves: 2:00 PM - 6:00 PM | Sábados: 10:00 AM - 1:00 PM'
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newScheduleInput.trim()) return;
    onConfirmUnavailabilityWithReschedule(
      newScheduleInput.trim(),
      affectedBookings.map((b) => b.id)
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A2A2A]/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-rose-200 max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in-95 duration-200 space-y-6">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#91A7BB] hover:text-[#2A2A2A] hover:bg-gray-100 transition-colors"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider">
            <AlertCircle className="w-4 h-4 text-rose-600" />
            <span>Protocolo de Reagendación de Pacientes</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-[#2A2A2A]">
            Declaración de No Disponibilidad
          </h2>
          <p className="text-xs text-[#2A2A2A]/75 leading-relaxed">
            Tienes <strong>{affectedBookings.length} cita(s) agendada(s)</strong> con paciente(s) durante este horario. Para asegurar la continuidad clínica ética, debes colocar de nuevo tus horarios disponibles. Cada paciente recibirá un correo electrónico con estos horarios para reagendar.
          </p>
        </div>

        {/* Affected Bookings List */}
        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2">
          <span className="text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider block">
            Pacientes con citas agendadas:
          </span>
          {affectedBookings.map((b) => (
            <div
              key={b.id}
              className="p-2.5 rounded-xl bg-white border border-gray-200 flex items-center justify-between text-xs"
            >
              <div>
                <span className="font-bold text-[#2A2A2A] block">{b.patientName}</span>
                <span className="text-[11px] text-[#91A7BB]">{b.preferredSchedule}</span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                Requiere Reagendar
              </span>
            </div>
          ))}
        </div>

        {/* New Available Hours Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#4D76B4] uppercase tracking-wider">
              Nuevos Horarios Disponibles que Ofreces al Paciente:
            </label>
            <textarea
              required
              rows={3}
              value={newScheduleInput}
              onChange={(e) => setNewScheduleInput(e.target.value)}
              placeholder="Ejemplo: Lunes a Jueves: 2:00 PM a 6:00 PM | Sábados: 9:00 AM a 1:00 PM"
              className="w-full px-4 py-3 rounded-xl border border-[#91A7BB]/40 text-xs sm:text-sm text-[#2A2A2A] focus:outline-hidden focus:border-[#4D76B4]"
            />
            <span className="text-[11px] text-[#91A7BB] block">
              Este texto se enviará por correo electrónico a cada paciente para que elija su nuevo horario.
            </span>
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
              className="px-6 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs shadow-md hover:bg-rose-700 transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Notificar y Enviar Solicitud a Pacientes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
