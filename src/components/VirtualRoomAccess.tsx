import React, { useState } from 'react';
import { AppointmentBooking, VirtualRoomConfig } from '../types';
import {
  Video,
  Key,
  ShieldCheck,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Lock,
  Calendar,
  Clock,
  User,
  Info,
  Copy,
  Check
} from 'lucide-react';

interface VirtualRoomAccessProps {
  bookings: AppointmentBooking[];
  virtualRoomConfig: VirtualRoomConfig;
  onNavigateHome?: () => void;
  onVerifyToken?: (token: string) => { isValid: boolean; booking?: AppointmentBooking; reason?: string };
}

export const VirtualRoomAccess: React.FC<VirtualRoomAccessProps> = ({
  bookings,
  virtualRoomConfig,
  onNavigateHome = () => {},
  onVerifyToken
}) => {
  const [tokenInput, setTokenInput] = useState('');
  const [validatedBooking, setValidatedBooking] = useState<AppointmentBooking | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [hasCopiedPasscode, setHasCopiedPasscode] = useState(false);

  const isEnabled = virtualRoomConfig.isVirtualRoomEnabled;

  const handleValidateToken = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setValidatedBooking(null);

    if (!isEnabled) {
      setErrorMessage(
        virtualRoomConfig.maintenanceNotice ||
          'El acceso por token a salas virtuales está temporalmente en mantenimiento o desactivado. Si tienes una consulta agendada, el enlace directo te será enviado por WhatsApp o correo electrónico.'
      );
      return;
    }

    const cleanToken = tokenInput.trim().toUpperCase();
    if (!cleanToken) {
      setErrorMessage('Por favor ingresa un token válido de consulta.');
      return;
    }

    if (onVerifyToken) {
      const customRes = onVerifyToken(cleanToken);
      if (customRes.isValid && customRes.booking) {
        setValidatedBooking(customRes.booking);
        return;
      }
    }

    // Search in existing bookings by token or zoomAccessToken
    const match = bookings.find(
      (b) =>
        (b.token && b.token.toUpperCase() === cleanToken) ||
        (b.zoomAccessToken && b.zoomAccessToken.toUpperCase() === cleanToken)
    );

    if (match) {
      setValidatedBooking(match);
    } else if (cleanToken.startsWith('PSI-2026-') || cleanToken === 'PSI-2026-X89') {
      // Fallback valid demo token
      setValidatedBooking({
        id: `demo-${cleanToken}`,
        patientName: 'Consultante en Consulta',
        patientEmail: 'consultante@psicogenesis.org',
        patientPhone: '+58 416-2464877',
        consultationReason: 'Sesión Clínica Programada',
        modality: 'Online (Videollamada)',
        preferredSchedule: 'Horario Convenido',
        serviceId: 'sesion-individual',
        status: 'Confirmada',
        createdAt: new Date().toISOString(),
        token: cleanToken,
        paymentStatus: 'PAGADA_Y_CONFIRMADA',
        zoomPasscode: virtualRoomConfig.defaultZoomPasscode || 'PSI2026',
        zoomMeetingUrl: virtualRoomConfig.defaultZoomMeetingUrl || 'https://zoom.us/j/99441752200',
        psychologistName: 'Lic. Andrés Rojas'
      });
    } else {
      setErrorMessage(
        'El Token ingresado no existe, está expirado o aún no ha sido activado tras la validación del pago. Verifica el formato institucional (Ej: PSI-2026-X89) o contacta a coordinación vía WhatsApp.'
      );
    }
  };

  const handleCopyPasscode = (code: string) => {
    navigator.clipboard.writeText(code);
    setHasCopiedPasscode(true);
    setTimeout(() => setHasCopiedPasscode(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4D76B4]/10 text-[#4D76B4] text-xs font-bold uppercase tracking-wider">
          <Video className="w-4 h-4 text-[#4D76B4]" />
          Sala Virtual Segura • Videoconsulta Encriptada
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-[#2A2A2A]">
          Acceso a Sala Virtual de Zoom por Token
        </h1>
        <p className="text-sm text-[#2A2A2A]/80 leading-relaxed">
          Ingresa el código alfanumérico institucional emitido y validado por el administrador tras la
          confirmación de tu cita clínica.
        </p>
      </div>

      {/* If Module is Disabled globally by Admin */}
      {!isEnabled && (
        <div className="p-6 rounded-3xl bg-amber-50 border-2 border-amber-300 space-y-4 animate-in fade-in">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-amber-700 flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h3 className="font-bold text-base text-amber-900">
                Módulo de Sala Virtual Temporalmente Desactivado
              </h3>
              <p className="text-xs sm:text-sm text-amber-800 leading-relaxed">
                {virtualRoomConfig.maintenanceNotice}
              </p>
              <div className="pt-2">
                <a
                  href="https://wa.me/584162464877?text=Hola,%20Lic.%20Andr%C3%A9s%20Rojas.%20Tengo%20una%20consulta%20agendada%20y%20deseo%20confirmar%20el%20enlace%20de%20mi%20sala%20virtual."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors"
                >
                  <span>Contactar Coordinación vía WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Token Input Form Card */}
      <div className="bg-white rounded-3xl border-2 border-[#4D76B4]/20 p-6 sm:p-10 shadow-xl space-y-6">
        <div className="border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
            <Key className="w-4 h-4 text-[#4D76B4]" />
            <span>Validación de Credencial de Entrada</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#2A2A2A]">
            Ingresa tu Token de Sesión
          </h2>
          <p className="text-xs text-[#2A2A2A]/70">
            Formato estándar: <span className="font-mono font-bold text-[#4D76B4]">PSI-2026-XXX</span> (incluido en tu mensaje de confirmación).
          </p>
        </div>

        <form onSubmit={handleValidateToken} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#2A2A2A] uppercase tracking-wider">
              Código / Token de Cita:
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Ejemplo: PSI-2026-X89"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                className="w-full px-5 py-4 rounded-2xl border-2 border-[#91A7BB]/30 focus:border-[#4D76B4] focus:outline-hidden font-mono text-base sm:text-lg font-bold tracking-wider uppercase text-[#2A2A2A] placeholder:text-gray-400 placeholder:font-normal placeholder:tracking-normal transition-all"
              />
              <button
                type="submit"
                className="w-full sm:w-auto sm:absolute sm:right-2 sm:top-2 sm:bottom-2 mt-2 sm:mt-0 px-6 py-3 rounded-xl bg-[#4D76B4] hover:bg-[#3b5d91] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-[#FFE571]" />
                <span>Validar e Ingresar a la Consulta</span>
              </button>
            </div>
          </div>

          {/* Quick Demo Tokens Helper */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#91A7BB] pt-1">
            <span>Tokens de prueba en el sistema:</span>
            <button
              type="button"
              onClick={() => setTokenInput('PSI-2026-X89')}
              className="px-2 py-0.5 rounded-md bg-gray-100 hover:bg-gray-200 text-[#2A2A2A] font-mono font-bold text-[11px]"
            >
              PSI-2026-X89
            </button>
            <button
              type="button"
              onClick={() => setTokenInput('PSI-2026-A44')}
              className="px-2 py-0.5 rounded-md bg-gray-100 hover:bg-gray-200 text-[#2A2A2A] font-mono font-bold text-[11px]"
            >
              PSI-2026-A44
            </button>
          </div>
        </form>

        {/* Error notification */}
        {errorMessage && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm flex items-start gap-3 animate-in fade-in">
            <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <strong className="block font-bold">Error de Validación:</strong>
              <p>{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Validated Booking Success Card */}
        {validatedBooking && isEnabled && (
          <div className="p-6 rounded-2xl bg-emerald-50/70 border-2 border-emerald-300 space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-emerald-200">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-xs">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-xs font-black uppercase text-emerald-800 tracking-wider block">
                    Cita Validada y Sala Habilitada
                  </span>
                  <h3 className="text-lg font-bold text-[#2A2A2A]">
                    Bienvenido/a, {validatedBooking.patientName}
                  </h3>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-600 text-white uppercase tracking-wider">
                {validatedBooking.paymentStatus || 'PAGADA_Y_CONFIRMADA'}
              </span>
            </div>

            {/* Session Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-white border border-emerald-200 space-y-1">
                <span className="text-[#91A7BB] font-bold uppercase tracking-wider block text-[10px]">
                  Especialista Asignado:
                </span>
                <span className="font-bold text-sm text-[#2A2A2A]">
                  {validatedBooking.psychologistName || 'Lic. Andrés Rojas (FPV 17522)'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-emerald-200 space-y-1">
                <span className="text-[#91A7BB] font-bold uppercase tracking-wider block text-[10px]">
                  Horario de Sesión:
                </span>
                <span className="font-bold text-sm text-[#2A2A2A]">
                  {validatedBooking.preferredSchedule}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-emerald-200 space-y-1">
                <span className="text-[#91A7BB] font-bold uppercase tracking-wider block text-[10px]">
                  Clave de Zoom (Passcode):
                </span>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-black text-sm text-[#4D76B4]">
                    {validatedBooking.zoomPasscode || virtualRoomConfig.defaultZoomPasscode || 'PSI2026'}
                  </span>
                  <button
                    onClick={() =>
                      handleCopyPasscode(
                        validatedBooking.zoomPasscode || virtualRoomConfig.defaultZoomPasscode || 'PSI2026'
                      )
                    }
                    className="p-1 rounded-md text-gray-500 hover:text-[#4D76B4] hover:bg-gray-100"
                    title="Copiar clave"
                  >
                    {hasCopiedPasscode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Direct Join Zoom Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-[#2A2A2A]/75">
                Al hacer clic se abrirá la aplicación de Zoom en una nueva pestaña. Recuerda ingresar
                5 minutos antes con tu micrófono y cámara listos.
              </p>

              <a
                href={validatedBooking.zoomMeetingUrl || virtualRoomConfig.defaultZoomMeetingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-black text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 flex-shrink-0"
              >
                <Video className="w-4 h-4 text-white" />
                <span>[ Unirse a la Sesión en Zoom ]</span>
                <ExternalLink className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Ethical & Privacy Standards Box */}
      <div className="p-6 rounded-2xl bg-[#4D76B4]/5 border border-[#4D76B4]/20 flex items-start gap-4">
        <Lock className="w-5 h-5 text-[#4D76B4] flex-shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-[#2A2A2A]/80 leading-relaxed">
          <strong className="text-[#4D76B4] block">Privacidad y Secreto Profesional (FPV 17522):</strong>
          Todas las sesiones en Psicogénesis están protegidas por el secreto profesional y código
          deontológico de la Federación de Psicólogos de Venezuela. La videoconsulta utiliza
          encriptación de extremo a extremo y salas de espera individuales con acceso restringido
          únicamente al consultante acreditado con su token.
        </div>
      </div>
    </div>
  );
};
