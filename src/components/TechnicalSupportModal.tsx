import React, { useState } from 'react';
import { X, Wrench, Send, CheckCircle2, AlertCircle, FileText, LifeBuoy } from 'lucide-react';
import { TechnicalSupportTicket } from '../types';

interface TechnicalSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserEmail?: string;
  currentUserName?: string;
  onSaveTicket: (ticket: TechnicalSupportTicket) => void;
}

export const TechnicalSupportModal: React.FC<TechnicalSupportModalProps> = ({
  isOpen,
  onClose,
  currentUserEmail = '',
  currentUserName = '',
  onSaveTicket
}) => {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [userEmail, setUserEmail] = useState(currentUserEmail);
  const [userName, setUserName] = useState(currentUserName);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  // Calculate word count
  const countWords = (text: string): number => {
    const trimmed = text.trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  };

  const wordCount = countWords(summary);
  const MAX_WORDS = 500;

  const handleSummaryChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    const words = countWords(text);
    if (words > MAX_WORDS) {
      // Truncate to 500 words
      const truncated = text.trim().split(/\s+/).slice(0, MAX_WORDS).join(' ');
      setSummary(truncated);
      setErrorMsg(`Has alcanzado el límite máximo permitido de ${MAX_WORDS} palabras.`);
    } else {
      setErrorMsg('');
      setSummary(text);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title.trim()) {
      setErrorMsg('Por favor escribe el título del motivo del problema.');
      return;
    }

    if (!summary.trim()) {
      setErrorMsg('Por favor escribe el resumen descriptivo del problema.');
      return;
    }

    if (wordCount > MAX_WORDS) {
      setErrorMsg(`El resumen no puede exceder las ${MAX_WORDS} palabras (actual: ${wordCount}).`);
      return;
    }

    const newTicket: TechnicalSupportTicket = {
      id: `ticket-${Date.now()}`,
      title: title.trim(),
      summary: summary.trim(),
      createdAt: new Date().toISOString(),
      userEmail: userEmail.trim() || undefined,
      userName: userName.trim() || undefined,
      status: 'Abierto'
    };

    onSaveTicket(newTicket);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setTitle('');
      setSummary('');
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A2A2A]/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#91A7BB]/30 space-y-6 relative overflow-hidden">
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#4D76B4]/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#91A7BB]/20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#4D76B4]/10 text-[#4D76B4]">
              <Wrench className="w-5 h-5 text-[#4D76B4]" />
            </div>
            <div>
              <h3 className="text-lg font-black text-[#2A2A2A]">
                Contactar con Soporte Técnico
              </h3>
              <p className="text-xs text-[#91A7BB]">
                Bandeja de incidencias y asistencia técnica de Psicogénesis
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Cerrar modal de soporte técnico"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-6 text-center space-y-3 bg-emerald-50 rounded-2xl border border-emerald-200 animate-in zoom-in-95">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-emerald-950">
              ¡Reporte enviado exitosamente!
            </h4>
            <p className="text-xs text-emerald-800 leading-relaxed">
              Hemos registrado tu incidencia con el equipo técnico. Si proporcionaste correo electrónico, nos pondremos en contacto a la brevedad.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-600" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Optional contact info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                  Tu Nombre (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ej. Valentina Ramos"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#91A7BB]/40 focus:outline-hidden focus:border-[#4D76B4] text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                  Correo Electrónico de Contacto
                </label>
                <input
                  type="email"
                  placeholder="tu-correo@ejemplo.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#91A7BB]/40 focus:outline-hidden focus:border-[#4D76B4] text-xs"
                />
              </div>
            </div>

            {/* Título del motivo del problema */}
            <div>
              <label className="block font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                Título del motivo del problema *
              </label>
              <input
                type="text"
                required
                placeholder="Ej. Error al validar token en sala virtual / Dificultad para agendar"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#91A7BB]/40 focus:outline-hidden focus:border-[#4D76B4] text-xs font-semibold text-[#2A2A2A]"
              />
            </div>

            {/* Resumen del problema (500 palabras) */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-bold text-[#4D76B4] uppercase tracking-wider">
                  Resumen del problema (Máx. 500 palabras) *
                </label>
                <span
                  className={`text-[11px] font-mono font-bold ${
                    wordCount > MAX_WORDS ? 'text-red-600' : 'text-[#91A7BB]'
                  }`}
                >
                  {wordCount} / {MAX_WORDS} palabras
                </span>
              </div>
              <textarea
                required
                rows={6}
                placeholder="Describe con precisión qué ocurrió, en qué sección de la plataforma, qué mensaje de error apareció o cómo podemos reproducir la incidencia..."
                value={summary}
                onChange={handleSummaryChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#91A7BB]/40 focus:outline-hidden focus:border-[#4D76B4] text-xs leading-relaxed text-[#2A2A2A] resize-y"
              />
              <span className="text-[10px] text-[#91A7BB] block mt-1">
                Escribe un resumen detallado de hasta 500 palabras para que el soporte técnico pueda resolver tu consulta rápidamente.
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#91A7BB]/20">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-[#2A2A2A] hover:bg-gray-100 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#4D76B4] text-white font-bold text-xs shadow-md hover:bg-[#3d629a] transition-all flex items-center gap-1.5 active:scale-95"
              >
                <Send className="w-3.5 h-3.5 text-[#FFE571]" />
                <span>Enviar Reporte a Soporte</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
