import React from 'react';

/**
 * 1. RECTÁNGULO REDONDEADO
 * Tarjeta contenedora responsiva con fondo claro, borde sutil, paddings equilibrados y border-radius: 12px (rounded-xl)
 */
export interface RoundedRectangleCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  variant?: 'white' | 'subtle' | 'accent';
}

export const RoundedRectangleCard: React.FC<RoundedRectangleCardProps> = ({
  children,
  className = '',
  variant = 'white',
  ...props
}) => {
  const variantStyles = {
    white: 'bg-white border-[#91A7BB]/30 shadow-xs',
    subtle: 'bg-gray-50/80 border-[#91A7BB]/20 shadow-2xs',
    accent: 'bg-[#4D76B4]/5 border-[#4D76B4]/25 shadow-xs'
  }[variant];

  return (
    <div
      style={{ borderRadius: '12px' }}
      className={`p-5 sm:p-6 border transition-all duration-200 ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * 2. CÍRCULO PERFECTO
 * Contenedor simétrico para fotos de perfil con border-radius: 50% (rounded-full), centrado de imagen automático y object-cover
 */
export interface PerfectCircleAvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  badge?: React.ReactNode;
}

export const PerfectCircleAvatar: React.FC<PerfectCircleAvatarProps> = ({
  src,
  alt,
  size = 'md',
  className = '',
  badge
}) => {
  const sizeStyles = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-36 h-36'
  }[size];

  return (
    <div className={`relative inline-block ${className}`}>
      <div
        style={{ borderRadius: '50%' }}
        className={`${sizeStyles} overflow-hidden ring-2 ring-[#4D76B4]/20 border-2 border-white shadow-sm flex items-center justify-center bg-gray-100 flex-shrink-0`}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
      </div>
      {badge && <div className="absolute bottom-0 right-0">{badge}</div>}
    </div>
  );
};

/**
 * 3. CUADRADO PERFECTO
 * Caja contenedora para enfoques terapéuticos manteniendo proporción 1:1 mediante aspect-ratio: 1 / 1 y esquinas de 8px (rounded-lg)
 */
export interface PerfectSquareBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export const PerfectSquareBox: React.FC<PerfectSquareBoxProps> = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <div
      style={{ aspectRatio: '1 / 1', borderRadius: '8px' }}
      className={`p-4 border border-[#91A7BB]/30 bg-white shadow-2xs hover:border-[#4D76B4]/60 hover:shadow-xs transition-all flex flex-col items-center justify-center text-center ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * 4. LÍNEA HORIZONTAL DELGADA
 * Divisor <hr> minimalista de 1px a 2px en tono gris suave con márgenes verticales equilibrados
 */
export interface ThinHorizontalLineProps {
  thickness?: 1 | 2;
  colorClass?: string;
  my?: string;
}

export const ThinHorizontalLine: React.FC<ThinHorizontalLineProps> = ({
  thickness = 1,
  colorClass = 'border-[#91A7BB]/25',
  my = 'my-6'
}) => {
  return (
    <hr
      className={`w-full border-t border-0 ${colorClass} ${my}`}
      style={{ borderTopWidth: `${thickness}px` }}
      aria-hidden="true"
    />
  );
};

/**
 * 5. ÓVALO / PÍLDORA
 * Botón interactivo para filtros de problemáticas con border-radius: 50px (rounded-full) y transiciones hover suaves
 */
export interface PillOvalButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isActive?: boolean;
  className?: string;
}

export const PillOvalButton: React.FC<PillOvalButtonProps> = ({
  children,
  isActive = false,
  className = '',
  ...props
}) => {
  return (
    <button
      style={{ borderRadius: '50px' }}
      className={`px-4 py-2 text-xs font-bold transition-all duration-200 shadow-2xs cursor-pointer flex items-center justify-center gap-1.5 active:scale-98 ${
        isActive
          ? 'bg-[#4D76B4] text-white shadow-xs'
          : 'bg-white text-[#2A2A2A] border border-[#91A7BB]/35 hover:bg-[#4D76B4]/10 hover:text-[#4D76B4] hover:border-[#4D76B4]/50'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

/**
 * Showcase component demonstrating all 5 geometric UI components
 */
export const GeometricDesignSystemShowcase: React.FC = () => {
  return (
    <div className="p-6 rounded-3xl bg-white border border-[#91A7BB]/30 shadow-lg space-y-6">
      <div className="space-y-1">
        <span className="text-xs font-bold text-[#4D76B4] uppercase tracking-wider">
          UI Design System • Psicogénesis
        </span>
        <h3 className="text-xl font-black text-[#2A2A2A]">
          Librería de Componentes Geométricos Base
        </h3>
        <p className="text-xs text-[#2A2A2A]/70">
          Conjunto de 5 elementos base con especificaciones CSS precisas y responsivas.
        </p>
      </div>

      <ThinHorizontalLine thickness={1} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 1. Rectángulo Redondeado */}
        <RoundedRectangleCard variant="accent">
          <span className="text-[10px] font-mono font-bold text-[#4D76B4] uppercase">
            1. Rectángulo Redondeado (12px)
          </span>
          <h4 className="text-sm font-bold text-[#2A2A2A] mt-1">
            Tarjeta Contenedora Clínica
          </h4>
          <p className="text-xs text-[#2A2A2A]/70 mt-1">
            Fondo claro, padding balanceado y border-radius de 12px.
          </p>
        </RoundedRectangleCard>

        {/* 2. Círculo Perfecto */}
        <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-2xl border border-gray-200 text-center space-y-2">
          <span className="text-[10px] font-mono font-bold text-[#4D76B4] uppercase">
            2. Círculo Perfecto (50%)
          </span>
          <PerfectCircleAvatar
            src="/assets/aistudio/584007706_32422646247350895_2090936131343737151_n-2_88d0f364.jpg"
            alt="Andrés Rojas"
            size="md"
          />
          <span className="text-xs font-bold text-[#2A2A2A]">Andrés Rojas • FPV 17522</span>
        </div>

        {/* 3. Cuadrado Perfecto */}
        <div className="flex flex-col items-center justify-center space-y-2">
          <span className="text-[10px] font-mono font-bold text-[#4D76B4] uppercase">
            3. Cuadrado Perfecto (1:1 / 8px)
          </span>
          <PerfectSquareBox className="w-28 h-28 bg-[#FFE571]/20 border-[#FFE571]/60">
            <span className="text-xs font-black text-[#2A2A2A]">ACT / BATD</span>
            <span className="text-[10px] text-[#2A2A2A]/70 mt-1">Enfoque 1:1</span>
          </PerfectSquareBox>
        </div>
      </div>

      <ThinHorizontalLine thickness={2} />

      {/* 5. Óvalo / Píldora */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono font-bold text-[#4D76B4] uppercase block">
          5. Óvalos / Píldoras (border-radius: 50px)
        </span>
        <div className="flex flex-wrap gap-2">
          <PillOvalButton isActive={true}>Ansiedad & Pánico (Activo)</PillOvalButton>
          <PillOvalButton isActive={false}>Depresión & Motivación</PillOvalButton>
          <PillOvalButton isActive={false}>Regulación DBT</PillOvalButton>
          <PillOvalButton isActive={false}>Relaciones FAP</PillOvalButton>
          <PillOvalButton isActive={false}>Burnout & Procrastinación</PillOvalButton>
        </div>
      </div>
    </div>
  );
};

export const GeometricShowcase = GeometricDesignSystemShowcase;
