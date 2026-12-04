import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

interface WhatsAppFloatingButtonProps {
  phoneNumber?: string;
  prefilledText?: string;
  customUrl?: string;
  texto?: string;
  titulo?: string;
  mensaje?: string;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({
  phoneNumber = '584162464877',
  prefilledText = 'Hola, Lic. Andrés Rojas. Me comunico desde la plataforma Psicogénesis para solicitar información y disponibilidad para una consulta clínica.',
  customUrl,
  texto = 'Contáctame',
  titulo = 'Escríbeme por WhatsApp',
  mensaje = '¿Quieres consultar disponibilidad? Escríbeme y coordinamos tu primera cita.',
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const encodedText = encodeURIComponent(prefilledText);
  const fallbackWaUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodedText}`;
  const directUrl = customUrl && customUrl.trim().length > 0 ? customUrl.trim() : fallbackWaUrl;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      {/* Interactive Tooltip bubble */}
      {showTooltip && (
        <div className="bg-white rounded-2xl shadow-2xl border border-emerald-200 p-3.5 max-w-xs text-xs text-[#2A2A2A] relative animate-in fade-in slide-in-from-bottom-2 duration-200">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1 right-1 text-gray-500 hover:text-gray-700 p-1.5"
            aria-label="Cerrar mensaje"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold text-emerald-800">{titulo}</span>
          </div>
          <p className="text-[11px] text-[#2A2A2A]/80 leading-relaxed">
            {mensaje}
          </p>
        </div>
      )}

      {/* Main Floating Button with Official WhatsApp Green */}
      <a
        href={directUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onFocus={() => setShowTooltip(true)}
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0F7A40] hover:bg-[#0B6534] text-white outline-none focus-visible:ring-4 focus-visible:ring-[#FFE571] shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95"
        aria-label={`${texto} por WhatsApp`}
      >
        {/* Pulsing beacon */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-amber-300" />
        </span>

        {/* Official WhatsApp SVG Isotype */}
        <svg
          aria-hidden="true"
          className="w-6 h-6 fill-current flex-shrink-0"
          viewBox="0 0 24 24"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.698.077-1.119-.059-.275-.089-.63-.223-1.082-.418-1.925-.83-3.182-2.766-3.277-2.894-.096-.128-.779-1.036-.779-1.975 0-.938.487-1.401.66-1.595.174-.194.382-.243.509-.243.128 0 .256.002.368.007.119.006.278-.045.435.334.162.392.553 1.348.601 1.447.049.098.081.213.016.342-.065.128-.098.209-.195.321-.097.112-.205.251-.293.337-.098.096-.201.2-.086.398.115.197.51 1.054 1.157 1.63 1.002.893 1.848 1.169 2.109 1.299.261.13.414.113.567-.065.153-.178.655-.764.83-1.025.174-.261.349-.219.585-.131.236.087 1.493.704 1.749.832.257.128.428.192.49.299.062.107.062.624-.082 1.029zM12 2C6.477 2 2 6.477 2 12c0 1.891.526 3.662 1.439 5.177L2 22l4.981-1.398C8.429 21.493 10.155 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
        </svg>

        <span className="font-bold text-xs sm:text-sm tracking-wide">
          {texto}
        </span>
      </a>
    </div>
  );
};
