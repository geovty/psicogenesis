import React, { useState, useMemo } from 'react';
import { ALPHABETICAL_CLINICAL_REASONS } from '../data/mockData';
import { AlphabeticalReasonItem } from '../types';
import {
  Search,
  X,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  HeartPulse,
  Filter
} from 'lucide-react';

interface AlphabeticalReasonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTerm?: (term: string) => void;
  onSelectReason?: (item: AlphabeticalReasonItem) => void;
}

const ALPHABET = [
  'TODOS',
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'L',
  'M',
  'O',
  'P',
  'R',
  'S',
  'T',
  'V'
];

export const AlphabeticalReasonModal: React.FC<AlphabeticalReasonModalProps> = ({
  isOpen,
  onClose,
  onSelectTerm,
  onSelectReason
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLetter, setSelectedLetter] = useState('TODOS');

  // Filter terms by letter and search term
  const filteredTerms = useMemo(() => {
    let result = ALPHABETICAL_CLINICAL_REASONS;

    if (selectedLetter !== 'TODOS') {
      result = result.filter(
        (item) => item.letter.toUpperCase() === selectedLetter.toUpperCase()
      );
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (item) =>
          item.term.toLowerCase().includes(q) ||
          item.categoryTitle.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return result;
  }, [searchTerm, selectedLetter]);

  if (!isOpen) return null;

  const handleChoose = (item: AlphabeticalReasonItem) => {
    if (onSelectReason) onSelectReason(item);
    if (onSelectTerm) onSelectTerm(item.term);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#2A2A2A]/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full h-[92vh] max-h-[820px] shadow-2xl border border-[#91A7BB]/30 flex flex-col overflow-hidden relative">
        {/* Modal Top Bar */}
        <div className="p-5 sm:p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 via-white to-gray-50 flex-shrink-0 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#4D76B4]/10 text-[#4D76B4] text-xs font-bold uppercase tracking-wider">
                <HeartPulse className="w-3.5 h-3.5 text-[#4D76B4]" />
                Índice Clínico Alfabético • Búsqueda Reactiva
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#2A2A2A]">
                Especificar Motivo de Consulta
              </h2>
            </div>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full text-[#91A7BB] hover:text-[#2A2A2A] hover:bg-gray-100 transition-colors"
              aria-label="Cerrar buscador"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#91A7BB]" />
            <input
              type="text"
              autoFocus
              placeholder="Buscar por síntoma, problema conductual o término (Ej: Pánico, Burnout, Pareja, Fobia, Rumiación)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white border-2 border-[#91A7BB]/30 focus:border-[#4D76B4] focus:outline-hidden text-sm sm:text-base font-medium text-[#2A2A2A] shadow-xs transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* A-Z Letter Button Bar */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 pt-1 scrollbar-thin">
            {ALPHABET.map((letter) => {
              const count =
                letter === 'TODOS'
                  ? ALPHABETICAL_CLINICAL_REASONS.length
                  : ALPHABETICAL_CLINICAL_REASONS.filter((i) => i.letter === letter).length;
              const isSelected = selectedLetter === letter;

              return (
                <button
                  key={letter}
                  onClick={() => setSelectedLetter(letter)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 flex-shrink-0 ${
                    isSelected
                      ? 'bg-[#4D76B4] text-white shadow-xs scale-105'
                      : count > 0
                      ? 'bg-gray-100 hover:bg-gray-200 text-[#2A2A2A]'
                      : 'bg-transparent text-gray-300 cursor-not-allowed'
                  }`}
                  disabled={count === 0}
                >
                  <span>{letter}</span>
                  {letter !== 'TODOS' && count > 0 && (
                    <span className="text-[10px] opacity-75">({count})</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between text-xs text-[#91A7BB] font-semibold pb-2">
            <span>
              Mostrando {filteredTerms.length} término(s) clínico(s) de conducta
            </span>
            <span>Selecciona uno para transferirlo a tu solicitud de cita</span>
          </div>

          {filteredTerms.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-14 h-14 rounded-full bg-gray-100 mx-auto flex items-center justify-center text-gray-400">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-[#2A2A2A]">
                No encontramos términos coincidentes
              </h4>
              <p className="text-xs text-[#2A2A2A]/70 max-w-sm mx-auto">
                Intenta con otra palabra clave o selecciona "TODOS" en el índice alfabético para
                explorar el catálogo completo.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredTerms.map((item, idx) => (
                <div
                  key={`${item.letter}-${item.term}-${idx}`}
                  onClick={() => handleChoose(item)}
                  className="p-4 rounded-2xl border border-[#91A7BB]/30 bg-white hover:border-[#4D76B4] hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between space-y-3 relative"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-[#4D76B4]/10 text-[#4D76B4] font-black font-mono text-xs flex items-center justify-center">
                          {item.letter}
                        </span>
                        <h4 className="font-bold text-sm sm:text-base text-[#2A2A2A] group-hover:text-[#4D76B4] transition-colors">
                          {item.term}
                        </h4>
                      </div>
                      <span className="text-[10px] uppercase font-bold text-[#91A7BB] tracking-wider px-2 py-0.5 rounded-md bg-gray-100">
                        {item.categoryTitle.split(',')[0]}
                      </span>
                    </div>

                    <p className="text-xs text-[#2A2A2A]/75 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="pt-1 flex items-start gap-1.5 text-[11px] text-emerald-800 bg-emerald-50/70 p-2 rounded-xl border border-emerald-200/60">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="line-clamp-2">
                        <strong>Abordaje:</strong> {item.clinicalApproach}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                    <div className="flex flex-wrap gap-1">
                      {item.tags.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-full bg-gray-100 text-[10px] text-[#2A2A2A]/70 font-medium"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>

                    <span className="text-xs font-bold text-[#4D76B4] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>Seleccionar</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-gray-100 bg-gray-50/90 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#2A2A2A]/70 flex-shrink-0">
          <span>
            ¿Tienes dudas sobre cómo describir tu caso? Puedes describirlo con tus propias palabras
            en la entrevista clínica inicial.
          </span>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gray-200 hover:bg-gray-300 font-bold text-xs text-[#2A2A2A] transition-colors"
          >
            Cerrar Buscador
          </button>
        </div>
      </div>
    </div>
  );
};
