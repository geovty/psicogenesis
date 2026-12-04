import React, { useState } from 'react';
import {
  User,
  BehavioralTechnique,
  SiteBrandConfig,
  DashboardWidget,
  HomeCmsConfig,
  ComunidadCmsConfig,
  BookingFlowCmsConfig,
  RegistrationCmsConfig,
  ProblemRate,
  HomeHeroCard,
  AppointmentBooking,
  ForumReply,
  VirtualRoomConfig,
  PromotionConfig,
  PaymentMethodConfig,
  HourlyRateConfig,
  EmergencyCrisisConfig,
  FloatingDraggableMedia,
  HeroMediaAboveHeadline,
  FooterConfig,
  FooterSectionLink
} from '../types';
import { computeRateStatistics } from '../utils/rbac';
import {
  GripVertical,
  Maximize2,
  Minimize2,
  X,
  Plus,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Check,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Type,
  LayoutGrid,
  TrendingUp,
  Sliders,
  DollarSign,
  UserCheck,
  UserX,
  Sparkles,
  Info,
  Calendar,
  Layers,
  RotateCcw,
  Video,
  Key,
  QrCode,
  MessageSquare,
  AlertTriangle,
  Tag,
  Copy,
  ExternalLink,
  ToggleLeft,
  ToggleRight,
  Clock,
  PhoneCall
} from 'lucide-react';

interface DraggableDashboardProps {
  currentUser: User;
  users: User[];
  techniques: BehavioralTechnique[];
  brandConfig: SiteBrandConfig;
  onUpdateBrandConfig: (newConfig: Partial<SiteBrandConfig>) => void;
  onApprovePsychologist: (userId: string) => void;
  onRejectPsychologist: (userId: string, reason: string) => void;
  onApproveProfileEdits: (userId: string) => void;
  onRejectProfileEdits: (userId: string, reason: string) => void;
  onAddTechnique: (tech: BehavioralTechnique) => void;
  onUpdateTechnique: (tech: BehavioralTechnique) => void;
  onDeleteTechnique: (id: string) => void;
  onUpdateAndresRates?: (baseRateUsd: number, problemRates: ProblemRate[]) => void;
  bookings?: AppointmentBooking[];
  onConfirmPaymentAndGenerateToken?: (bookingId: string) => void;
  pendingComments?: ForumReply[];
  onApproveComment?: (commentId: string) => void;
  onRejectComment?: (commentId: string) => void;
  onToggleRescheduling?: (allow: boolean) => void;
}

export const DraggableDashboard: React.FC<DraggableDashboardProps> = ({
  currentUser,
  users,
  techniques,
  brandConfig,
  onUpdateBrandConfig,
  onApprovePsychologist,
  onRejectPsychologist,
  onApproveProfileEdits,
  onRejectProfileEdits,
  onAddTechnique,
  onUpdateTechnique,
  onDeleteTechnique,
  onUpdateAndresRates,
  bookings = [],
  onConfirmPaymentAndGenerateToken,
  pendingComments = [],
  onApproveComment,
  onRejectComment,
  onToggleRescheduling
}) => {
  // Widget state (Draggable and Resizable Grid Dashboard)
  const defaultWidgets: DashboardWidget[] = brandConfig.dashboardWidgets || [
    {
      id: 'w-mod-powers',
      title: 'Poderes y Funciones del Moderador',
      componentKey: 'moderator_powers',
      colSpan: 2,
      order: 1,
      isVisible: true,
      description: 'Especificación de funciones y poderes del Moderador vs Admi'
    },
    {
      id: 'w-profile-approvals',
      title: 'Aprobaciones de Perfiles y Ediciones',
      componentKey: 'profile_approvals',
      colSpan: 1,
      order: 2,
      isVisible: true,
      description: 'Cola de aprobación de altas y ediciones de psicólogos'
    },
    {
      id: 'w-mis-tarifas',
      title: 'Menú "Mis tarifas" (Admi)',
      componentKey: 'mis_tarifas_toggle',
      colSpan: 1,
      order: 3,
      isVisible: true,
      description: 'Visibilidad en encabezado y baremos que alteran la estadística'
    },
    {
      id: 'w-cms-inicio',
      title: 'Editor CMS: Toda la Sección Inicio',
      componentKey: 'cms_inicio',
      colSpan: 2,
      order: 4,
      isVisible: true,
      description: 'Textos, imágenes, tamaños y cuadros de la portada'
    },
    {
      id: 'w-cms-tecnicas',
      title: 'Editor CMS: Sección Técnicas',
      componentKey: 'cms_tecnicas',
      colSpan: 2,
      order: 5,
      isVisible: true,
      description: 'Agregar y editar cuadros, textos, imágenes y tamaños'
    },
    {
      id: 'w-cms-aliados',
      title: 'Editor CMS: Psicólogos aliados',
      componentKey: 'cms_aliados',
      colSpan: 1,
      order: 6,
      isVisible: true,
      description: 'Textos, imágenes y tamaño de los cuadros de perfiles'
    },
    {
      id: 'w-cms-booking',
      title: 'Editor CMS: Agendar Cita',
      componentKey: 'cms_booking',
      colSpan: 1,
      order: 7,
      isVisible: true,
      description: 'Configuración y campos del flujo de agendar cita'
    },
    {
      id: 'w-cms-registro',
      title: 'Editor CMS: Registro de Usuario',
      componentKey: 'cms_registro',
      colSpan: 1,
      order: 8,
      isVisible: true,
      description: 'Textos y requisitos de admisión para psicólogos y pacientes'
    },
    {
      id: 'w-rate-stats',
      title: 'Métricas Estadísticas de Baremos',
      componentKey: 'rate_stats',
      colSpan: 1,
      order: 9,
      isVisible: true,
      description: 'Promedio, Mediana y Moda calculados en tiempo real'
    },
    {
      id: 'w-virtual-room',
      title: 'Sala Virtual de Zoom por Token',
      componentKey: 'virtual_room',
      colSpan: 1,
      order: 10,
      isVisible: true,
      description: 'Control de activación ON/OFF y gestión de tokens institucionales PSI-2026'
    },
    {
      id: 'w-promotions-cms',
      title: 'Gestor de Promociones y Plan Especial',
      componentKey: 'promotions_cms',
      colSpan: 2,
      order: 11,
      isVisible: true,
      description: 'Flyer interactivo, cupos limitados y validación de uso único por paciente'
    },
    {
      id: 'w-payment-methods',
      title: 'Métodos de Pago y Códigos QR',
      componentKey: 'payment_methods',
      colSpan: 2,
      order: 12,
      isVisible: true,
      description: 'Configuración de pagos nacionales e internacionales con previsualización de QR'
    },
    {
      id: 'w-hourly-calculator',
      title: 'Calculadora de Tarifas por Hora',
      componentKey: 'hourly_calculator',
      colSpan: 1,
      order: 13,
      isVisible: true,
      description: 'Conversión por lapsos de 1h (100%), 1.5h (+50%) y 2h (+100%)'
    },
    {
      id: 'w-comments-moderation',
      title: 'Moderación de Comentarios (Vlog & Debate)',
      componentKey: 'comments_moderation',
      colSpan: 2,
      order: 14,
      isVisible: true,
      description: 'Aprobación y rechazo previo de comentarios comunitarios'
    },
    {
      id: 'w-crisis-config',
      title: 'Aviso de Crisis y Líneas de Emergencia',
      componentKey: 'crisis_config',
      colSpan: 1,
      order: 15,
      isVisible: true,
      description: 'Interruptor de banner preventivo y directorio telefónico por país'
    },
    {
      id: 'w-floating-media',
      title: 'Gestor de Medios Flotantes y Portada',
      componentKey: 'floating_media',
      colSpan: 2,
      order: 16,
      isVisible: true,
      description: 'Imágenes arrastrables por la pantalla y medio superior sobre el titular'
    },
    {
      id: 'w-footer-cms',
      title: 'Editor CMS: Pie de Página (SECCIONES)',
      componentKey: 'footer_cms',
      colSpan: 2,
      order: 17,
      isVisible: true,
      description: 'Gestor dinámico de visibilidad, textos, enlaces, colores e imágenes de SECCIONES'
    }
  ];

  const [widgets, setWidgets] = useState<DashboardWidget[]>(defaultWidgets);
  const [draggedWidgetId, setDraggedWidgetId] = useState<string | null>(null);
  const [dragOverWidgetId, setDragOverWidgetId] = useState<string | null>(null);
  const [showAddWidgetModal, setShowAddWidgetModal] = useState(false);

  // Technique Edit Modal State
  const [editingTech, setEditingTech] = useState<BehavioralTechnique | null>(null);
  const [showNewTechModal, setShowNewTechModal] = useState(false);
  const [newTechForm, setNewTechForm] = useState<Partial<BehavioralTechnique>>({
    category: 'Análisis Funcional',
    clinicalApplications: ['Ansiedad Generalizada', 'Evitación'],
    stepByStepProcedure: ['1. Evaluación funcional', '2. Intervención operativa'],
    keyAuthors: ['B.F. Skinner'],
    textSize: 'md',
    isVisible: true
  });

  // Home CMS State
  const [homeConfigState, setHomeConfigState] = useState<HomeCmsConfig>(
    brandConfig.homeCmsConfig || {
      heroBadge: 'Psicología Clínica Basada en Evidencia',
      heroHeadline: 'Ciencia de la Conducta para una vida con sentido y dirección.',
      heroSubheadline:
        'Atención clínica especializada guiada estrictamente por el Análisis de la Conducta, el Conductismo Radical, el Interconductismo y las Terapias de Tercera Generación.',
      heroImageUrl: brandConfig.andresPhotoUrl,
      heroTextSize: 'md',
      featuresHeadline: 'Los 4 Pilares Inamovibles de Nuestra Práctica',
      featuresSubheadline: 'Una línea epistemológica coherente y depurada de mitos y especulaciones no científicas.',
      featuresCards: [
        {
          id: 'box-1',
          title: 'Conductismo Radical',
          description: 'La conducta humana no depende de fuerzas ocultas intrapsíquicas, sino de la interacción funcional entre las respuestas del organismo y las consecuencias ambientales.',
          linkSection: 'tecnicas',
          textSize: 'md'
        },
        {
          id: 'box-2',
          title: 'Interconductismo',
          description: 'Superamos el dualismo cartesiano comprendiendo el campo psicológico total: la historia interconductual y los factores disposicionales.',
          linkSection: 'tecnicas',
          textSize: 'md'
        }
      ],
      quoteText: brandConfig.andresMissionStatement,
      quoteAuthor: 'Andrés Rojas - admi'
    }
  );

  // Comunidad CMS State
  const [comunidadConfigState, setComunidadConfigState] = useState<ComunidadCmsConfig>(
    brandConfig.comunidadCmsConfig || {
      title: 'Psicólogos aliados',
      subtitle: 'Conoce a los profesionales de la salud mental afiliados a Psicogénesis, sus áreas de especialización y disponibilidad horaria en tiempo real.',
      cardSize: 'mediano',
      textSize: 'md',
      showDirectBookingButton: true
    }
  );

  // Booking CMS State
  const [bookingConfigState, setBookingConfigState] = useState<BookingFlowCmsConfig>(
    brandConfig.bookingFlowCmsConfig || {
      title: 'Agendar Consulta Clínica',
      subtitle: 'Completa tus datos para coordinar tu cita clínica basada en evidencia.',
      disclaimerText: 'La atención clínica se fundamenta de forma estricta en protocolos validados y código deontológico.',
      allowPresencial: true,
      allowOnline: true,
      requireIdCard: true,
      requirePhone: true,
      requireDsmCategory: true
    }
  );

  // Registration CMS State
  const [regConfigState, setRegConfigState] = useState<RegistrationCmsConfig>(
    brandConfig.registrationCmsConfig || {
      psychologistWelcomeText: 'Regístrate como psicólogo colegiado en Psicogénesis. Toda postulación es verificada por el admi.',
      patientWelcomeText: 'Crea tu usuario para acceder a consultas, gestionar tus citas y participar en El Vlog.',
      requireFpvVerification: true,
      requireTitleUpload: true,
      requireProfilePhoto: true
    }
  );

  // Andres Rates quick state inside widget
  const [andresBaseRate, setAndresBaseRate] = useState<number>(
    brandConfig.andresSessionRateUsd || 45
  );

  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  // Virtual Room State
  const [virtualRoomState, setVirtualRoomState] = useState<VirtualRoomConfig>(
    brandConfig.virtualRoomConfig || {
      isVirtualRoomEnabled: true,
      maintenanceNotice: 'La Sala Virtual de Zoom se encuentra actualmente en mantenimiento programado. Los pacientes no podrán ingresar hasta su reactivación.',
      defaultMeetingUrl: 'https://us05web.zoom.us/j/84920194820',
      zoomPasscode: 'PSI2026',
      hostDisplayName: 'Psicogénesis - Sala de Atención Clínica'
    }
  );

  // Promotions State
  const [promoForm, setPromoForm] = useState<PromotionConfig>(
    brandConfig.promotionConfig || {
      id: 'promo-conducta-2026',
      title: 'Plan Especial de Evaluación Clínica Inicial',
      description: 'Tarifa preferencial para la primera sesión de triaje, entrevista conductual y diseño de línea base funcional.',
      discountPercent: 25,
      originalPriceUsd: 45,
      discountedPriceUsd: 33.75,
      flyerUrl: '/assets/aistudio/584007706_32422646247350895_2090936131343737151_n-2_88d0f364.jpg',
      totalSlots: 10,
      remainingSlots: 4,
      maxUsagePerPatient: 1,
      maxMonthlySlots: 20,
      isActive: true,
      code: 'CONDUCTA2026',
      badgeText: 'Cupos Limitados'
    }
  );

  // Hourly Rate Config State
  const [hourlyConfigState, setHourlyConfigState] = useState<HourlyRateConfig>(
    brandConfig.hourlyRateConfig || {
      isHourlyCalculatorEnabled: true,
      baseSessionMinutes: 60,
      surchargeOneAndHalfHourPercent: 50,
      surchargeTwoHoursPercent: 100,
      allowCustomMinuteCalculation: true
    }
  );

  // Stats Visibility State (Master toggle + 3 independent variables)
  const [statsVisibilityState, setStatsVisibilityState] = useState(
    brandConfig.statsVisibility || {
      isStatsImpactSectionVisible: true,
      showMean: true,
      showMedian: true,
      showMode: true
    }
  );

  // Andres Problem Rates State for in-panel CRUD
  const [andresProblemRatesState, setAndresProblemRatesState] = useState<ProblemRate[]>(
    brandConfig.andresProblemRates || [
      { id: 'pr-1', disorder: 'Trastorno del Espectro Autista (TEA)', priceUsd: 50, clinicalFocus: 'Evaluación funcional de contingencias y habilidades adaptativas' },
      { id: 'pr-2', disorder: 'Trastorno Obsesivo-Compulsivo (TOC)', priceUsd: 45, clinicalFocus: 'Exposición con Prevención de Respuesta (EPR) y defusión' },
      { id: 'pr-3', disorder: 'Ansiedad Generalizada y Fobias', priceUsd: 45, clinicalFocus: 'Desensibilización sistemática y aceptación conductual (ACT)' },
      { id: 'pr-4', disorder: 'Depresión Mayor y Distimia', priceUsd: 45, clinicalFocus: 'Activación Conductual (BATD) y refuerzo positivo' },
      { id: 'pr-5', disorder: 'Conflictos de Pareja e Interpersonales', priceUsd: 50, clinicalFocus: 'Psicoterapia Analítico Funcional (FAP) y asertividad' },
      { id: 'pr-6', disorder: 'Dolor Crónico y Somático', priceUsd: 45, clinicalFocus: 'Manejo contextual del malestar y flexibilidad' }
    ]
  );
  const [newAndresDisorder, setNewAndresDisorder] = useState('');
  const [newAndresPrice, setNewAndresPrice] = useState(45);
  const [newAndresFocus, setNewAndresFocus] = useState('');
  const [showAddProblemRateForm, setShowAddProblemRateForm] = useState(false);

  // Footer Config State (SECCIONES dynamic block)
  const [footerConfigState, setFooterConfigState] = useState<FooterConfig>(
    brandConfig.footerConfig || {
      manifestoText: 'Servicio de Psicología Clínica fundamentado en Análisis de la Conducta.',
      rigorCommitmentText: 'Rechazamos modelos pseudocientíficos.',
      contactEmail: 'RojasBandres@gmail.com',
      contactPhone: '+58 416-2464877 (WhatsApp)',
      locationText: 'Caracas, Venezuela / Consulta Online Global',
      showSectionsBlock: true,
      sectionsTitle: 'SECCIONES',
      sectionsTitleColor: '#4D76B4',
      sectionLinks: [
        { id: 'sec-1', label: 'Inicio', targetSection: 'inicio', isVisible: true, textColor: '#2A2A2A' },
        { id: 'sec-2', label: 'Tarifas y Modalidades', targetSection: 'tarifas', isVisible: true, textColor: '#2A2A2A' },
        { id: 'sec-3', label: 'Catálogo de Técnicas', targetSection: 'tecnicas', isVisible: true, textColor: '#2A2A2A' },
        { id: 'sec-4', label: 'Psicólogos aliados', targetSection: 'psicologos_aliados', isVisible: true, textColor: '#2A2A2A' },
        { id: 'sec-5', label: 'El Vlog Científico', targetSection: 'vlog', isVisible: true, textColor: '#2A2A2A' },
        { id: 'sec-6', label: 'Debate Sociedad', targetSection: 'debate-sociedad', isVisible: true, textColor: '#2A2A2A' }
      ]
    }
  );
  const [newSectionLabel, setNewSectionLabel] = useState('');
  const [newSectionTarget, setNewSectionTarget] = useState('inicio');
  const [newSectionColor, setNewSectionColor] = useState('#2A2A2A');
  const [newSectionImageUrl, setNewSectionImageUrl] = useState('');

  // Booking Structure Points Input
  const [newFirstSessionPointInput, setNewFirstSessionPointInput] = useState('');

  // Crisis Config State
  const initialHotlines = brandConfig.emergencyCrisisConfig?.hotlines || (brandConfig.emergencyCrisisConfig?.crisisHotlines as any[]) || [
    { country: 'Venezuela', phone: '0800-7742673', serviceName: 'Línea de Ayuda Psicológica FPV', hours: 'Lunes a Viernes 8:00 AM - 6:00 PM', isTollFree: true },
    { country: 'Internacional / España', phone: '024 / 717 003 717', serviceName: 'Teléfono de la Esperanza / Prevención Suicida', hours: '24 horas / 365 días', isTollFree: true },
    { country: 'USA & Global', phone: '988 (Llamada o SMS)', serviceName: 'Suicide & Crisis Lifeline (Español)', hours: '24 horas / 7 días', isTollFree: true },
    { country: 'Colombia', phone: 'Marcación rápida 106', serviceName: 'Línea 106 de Salud Mental', hours: '24 horas / 7 días', isTollFree: true },
    { country: 'México', phone: '800 911 2000', serviceName: 'Línea de la Vida (Secretaría de Salud)', hours: '24 horas / 365 días', isTollFree: true }
  ];

  const [crisisConfigState, setCrisisConfigState] = useState<EmergencyCrisisConfig>({
    isEmergencyBannerVisible: brandConfig.emergencyCrisisConfig?.isEmergencyBannerVisible ?? true,
    bannerText: brandConfig.emergencyCrisisConfig?.bannerText || '¿Estás atravesando una emergencia psicológica o riesgo inmediato? No estás solo. Consulta nuestras líneas gratuitas de intervención en crisis.',
    warningNotice: brandConfig.emergencyCrisisConfig?.warningNotice || 'Psicogénesis es un servicio para atención ambulatoria programada y no atiende urgencias psiquiátricas inmediatas ni crisis agudas de riesgo vital. Si te encuentras en una situación de crisis grave, comunícate de inmediato con las líneas de auxilio.',
    hotlines: initialHotlines,
    crisisHotlines: initialHotlines
  });

  const [newHotlineCountry, setNewHotlineCountry] = useState('');
  const [newHotlinePhone, setNewHotlinePhone] = useState('');
  const [newHotlineService, setNewHotlineService] = useState('');
  const [newHotlineHours, setNewHotlineHours] = useState('24 horas / 7 días');

  // WhatsApp Config State
  const [whatsAppUrlInput, setWhatsAppUrlInput] = useState<string>(
    brandConfig.whatsAppCustomUrl || 'https://wa.me/584162464877'
  );

  const handleSaveWhatsAppUrl = () => {
    onUpdateBrandConfig({ whatsAppCustomUrl: whatsAppUrlInput.trim() });
    setSaveNotice('Enlace personalizado de WhatsApp guardado.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleAddHotline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHotlineCountry.trim() || !newHotlinePhone.trim()) return;
    const item = {
      country: newHotlineCountry.trim(),
      phone: newHotlinePhone.trim(),
      number: newHotlinePhone.trim(),
      serviceName: newHotlineService.trim() || 'Línea de Ayuda en Crisis',
      orgName: newHotlineService.trim() || 'Línea de Ayuda en Crisis',
      hours: newHotlineHours.trim() || '24 horas / 7 días',
      isTollFree: true
    };
    const updated = [...(crisisConfigState.hotlines || []), item];
    const newConfig = {
      ...crisisConfigState,
      hotlines: updated,
      crisisHotlines: updated
    };
    setCrisisConfigState(newConfig);
    onUpdateBrandConfig({ emergencyCrisisConfig: newConfig });
    setNewHotlineCountry('');
    setNewHotlinePhone('');
    setNewHotlineService('');
    setSaveNotice('Nuevo número agregado al directorio telefónico de crisis.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleDeleteHotline = (idx: number) => {
    const list = [...(crisisConfigState.hotlines || [])];
    list.splice(idx, 1);
    const newConfig = {
      ...crisisConfigState,
      hotlines: list,
      crisisHotlines: list
    };
    setCrisisConfigState(newConfig);
    onUpdateBrandConfig({ emergencyCrisisConfig: newConfig });
    setSaveNotice('Número eliminado del directorio telefónico.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  // Hero Media Above Headline State
  const [heroMediaState, setHeroMediaState] = useState<HeroMediaAboveHeadline>(
    brandConfig.heroMediaAboveHeadline || {
      enabled: false,
      type: 'image',
      url: '',
      caption: '',
      heightPx: 220
    }
  );

  // Token Copy Toast state
  const [copiedTokenText, setCopiedTokenText] = useState<string | null>(null);

  const handleCopyTokenMessage = (booking: AppointmentBooking) => {
    const token = booking.zoomAccessToken || 'PSI-2026-X89';
    const passcode = booking.zoomPasscode || virtualRoomState.zoomPasscode || 'PSI2026';
    const msg = `Estimado/a ${booking.patientName}, tu pago ha sido validado exitosamente en Psicogénesis.\n\n` +
      `Tu sesión clínica está confirmada. Puedes ingresar a la Sala Virtual de Zoom con los siguientes datos:\n` +
      `• Token Institucional: ${token}\n` +
      `• Contraseña de Zoom: ${passcode}\n` +
      `• Enlace directo: https://psicogenesis.org/sala-virtual\n\n` +
      `Te esperamos a la hora pautada (${booking.preferredSchedule}).`;

    navigator.clipboard.writeText(msg);
    setCopiedTokenText(`Mensaje copiado para ${booking.patientName}!`);
    setTimeout(() => setCopiedTokenText(null), 3500);
  };

  const handleSaveVirtualRoomConfig = () => {
    onUpdateBrandConfig({ virtualRoomConfig: virtualRoomState });
    setSaveNotice('Configuración de Sala Virtual guardada.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleSavePromoConfig = () => {
    onUpdateBrandConfig({ promotionConfig: promoForm });
    setSaveNotice('Promoción y cupos actualizados.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleSaveHourlyConfig = () => {
    onUpdateBrandConfig({ hourlyRateConfig: hourlyConfigState });
    setSaveNotice('Calculadora de tarifas por hora actualizada.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleSaveCrisisConfig = () => {
    onUpdateBrandConfig({ emergencyCrisisConfig: crisisConfigState });
    setSaveNotice('Banner y directorio de crisis guardados.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleSaveHeroMedia = () => {
    onUpdateBrandConfig({ heroMediaAboveHeadline: heroMediaState });
    setSaveNotice('Medio de portada sobre titular guardado.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleToggleRateDisplayMode = (mode: 'stats' | 'general') => {
    onUpdateBrandConfig({ rateDisplayMode: mode });
    setSaveNotice(`Modo de tarifas cambiado a: ${mode === 'general' ? 'Tarifa General (Promedio)' : 'Estadísticas (Promedio, Mediana, Moda)'}`);
    setTimeout(() => setSaveNotice(null), 3000);
  };

  // Stats Impact and Individual Variables Toggles
  const handleToggleStatsImpactSection = () => {
    const updated = {
      ...statsVisibilityState,
      isStatsImpactSectionVisible: statsVisibilityState.isStatsImpactSectionVisible === false ? true : false
    };
    setStatsVisibilityState(updated);
    onUpdateBrandConfig({ statsVisibility: updated });
    setSaveNotice(
      updated.isStatsImpactSectionVisible
        ? 'Sección de Impacto Estadístico visibilizada.'
        : 'Sección de Impacto Estadístico invisibilizada.'
    );
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleToggleStatVariable = (variable: 'showMean' | 'showMedian' | 'showMode') => {
    const updated = {
      ...statsVisibilityState,
      [variable]: !statsVisibilityState[variable]
    };
    setStatsVisibilityState(updated);
    onUpdateBrandConfig({ statsVisibility: updated });
    const labels = {
      showMean: 'Promedio General',
      showMedian: 'Mediana General',
      showMode: 'Moda General'
    };
    setSaveNotice(
      updated[variable]
        ? `${labels[variable]} visibilizado.`
        : `${labels[variable]} invisibilizado.`
    );
    setTimeout(() => setSaveNotice(null), 3000);
  };

  // Andres Problem Rates CRUD Handlers
  const handleAddAndresProblemRate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAndresDisorder.trim()) return;
    const newRate: ProblemRate = {
      id: `pr-${Date.now()}`,
      disorder: newAndresDisorder.trim(),
      priceUsd: Number(newAndresPrice) || 45,
      clinicalFocus: newAndresFocus.trim() || 'Intervención conductual basada en evidencia'
    };
    const updated = [...andresProblemRatesState, newRate];
    setAndresProblemRatesState(updated);
    onUpdateBrandConfig({ andresProblemRates: updated });
    if (onUpdateAndresRates) {
      onUpdateAndresRates(andresBaseRate, updated);
    }
    setNewAndresDisorder('');
    setNewAndresPrice(45);
    setNewAndresFocus('');
    setShowAddProblemRateForm(false);
    setSaveNotice('Nuevo baremo clínico agregado exitosamente.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleDeleteAndresProblemRate = (disorder: string) => {
    const updated = andresProblemRatesState.filter((item) => item.disorder !== disorder);
    setAndresProblemRatesState(updated);
    onUpdateBrandConfig({ andresProblemRates: updated });
    if (onUpdateAndresRates) {
      onUpdateAndresRates(andresBaseRate, updated);
    }
    setSaveNotice('Baremo clínico eliminado.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleUpdateAndresProblemRatePrice = (disorder: string, price: number) => {
    const updated = andresProblemRatesState.map((item) =>
      item.disorder === disorder ? { ...item, priceUsd: Math.max(1, price) } : item
    );
    setAndresProblemRatesState(updated);
    onUpdateBrandConfig({ andresProblemRates: updated });
    if (onUpdateAndresRates) {
      onUpdateAndresRates(andresBaseRate, updated);
    }
  };

  // Footer CMS SECCIONES Handlers
  const handleToggleFooterSectionsBlock = () => {
    const updated = {
      ...footerConfigState,
      showSectionsBlock: footerConfigState.showSectionsBlock === false ? true : false
    };
    setFooterConfigState(updated);
    onUpdateBrandConfig({ footerConfig: updated });
    setSaveNotice(
      updated.showSectionsBlock
        ? 'Bloque SECCIONES del pie de página visibilizado.'
        : 'Bloque SECCIONES del pie de página invisibilizado.'
    );
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleSaveFooterConfig = () => {
    onUpdateBrandConfig({ footerConfig: footerConfigState });
    setSaveNotice('Pie de página (SECCIONES) actualizado exitosamente.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleAddFooterSectionLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSectionLabel.trim()) return;
    const newLink: FooterSectionLink = {
      id: `sec-${Date.now()}`,
      label: newSectionLabel.trim(),
      targetSection: newSectionTarget.trim() || 'inicio',
      textColor: newSectionColor || '#2A2A2A',
      iconOrImageUrl: newSectionImageUrl.trim() || undefined,
      isVisible: true
    };
    const currentLinks = footerConfigState.sectionLinks || [];
    const updated = {
      ...footerConfigState,
      sectionLinks: [...currentLinks, newLink]
    };
    setFooterConfigState(updated);
    onUpdateBrandConfig({ footerConfig: updated });
    setNewSectionLabel('');
    setNewSectionTarget('inicio');
    setNewSectionColor('#2A2A2A');
    setNewSectionImageUrl('');
    setSaveNotice('Nuevo enlace agregado a SECCIONES.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleToggleFooterSectionLink = (id: string) => {
    const currentLinks = footerConfigState.sectionLinks || [];
    const updatedLinks = currentLinks.map((l) =>
      l.id === id ? { ...l, isVisible: !l.isVisible } : l
    );
    const updated = { ...footerConfigState, sectionLinks: updatedLinks };
    setFooterConfigState(updated);
    onUpdateBrandConfig({ footerConfig: updated });
  };

  const handleRemoveFooterSectionLink = (id: string) => {
    const currentLinks = footerConfigState.sectionLinks || [];
    const updatedLinks = currentLinks.filter((l) => l.id !== id);
    const updated = { ...footerConfigState, sectionLinks: updatedLinks };
    setFooterConfigState(updated);
    onUpdateBrandConfig({ footerConfig: updated });
    setSaveNotice('Enlace eliminado de SECCIONES.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  // Booking Flow Structure Points Handlers
  const handleAddFirstSessionPoint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFirstSessionPointInput.trim()) return;
    const currentPoints = bookingConfigState.firstSessionPoints || [
      'Entrevista clínica y registro de antecedentes / respuestas / consecuencias (A-B-C).',
      'Establecimiento de línea base funcional y descarte de emergencias psiquiátricas.',
      'Propuesta operativa de objetivos conductuales cuantificables.'
    ];
    const updated = {
      ...bookingConfigState,
      firstSessionPoints: [...currentPoints, newFirstSessionPointInput.trim()]
    };
    setBookingConfigState(updated);
    onUpdateBrandConfig({ bookingFlowCmsConfig: updated });
    setNewFirstSessionPointInput('');
    setSaveNotice('Punto agregado a la estructura de la primera sesión.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  const handleRemoveFirstSessionPoint = (index: number) => {
    const currentPoints = [...(bookingConfigState.firstSessionPoints || [
      'Entrevista clínica y registro de antecedentes / respuestas / consecuencias (A-B-C).',
      'Establecimiento de línea base funcional y descarte de emergencias psiquiátricas.',
      'Propuesta operativa de objetivos conductuales cuantificables.'
    ])];
    currentPoints.splice(index, 1);
    const updated = { ...bookingConfigState, firstSessionPoints: currentPoints };
    setBookingConfigState(updated);
    onUpdateBrandConfig({ bookingFlowCmsConfig: updated });
    setSaveNotice('Punto eliminado.');
    setTimeout(() => setSaveNotice(null), 3000);
  };

  // Inspection state for diploma / edits
  const [inspectingUser, setInspectingUser] = useState<User | null>(null);

  // Is "Mis tarifas" active in nav?
  const isMisTarifasVisible = Boolean(
    brandConfig.navMenuItems.find((i) => i.id === 'mis_tarifas')?.isVisible
  );

  const toggleMisTarifasNav = () => {
    const updatedNav = brandConfig.navMenuItems.map((item) =>
      item.id === 'mis_tarifas' ? { ...item, isVisible: !item.isVisible } : item
    );
    onUpdateBrandConfig({ navMenuItems: updatedNav });
  };

  // 1. DRAG AND DROP HANDLERS
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
    setDraggedWidgetId(id);
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    if (draggedWidgetId !== id) {
      setDragOverWidgetId(id);
    }
  };

  const handleDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    const sourceId = e.dataTransfer.getData('text/plain') || draggedWidgetId;
    if (!sourceId || sourceId === targetId) {
      setDraggedWidgetId(null);
      setDragOverWidgetId(null);
      return;
    }

    const sourceIndex = widgets.findIndex((w) => w.id === sourceId);
    const targetIndex = widgets.findIndex((w) => w.id === targetId);
    if (sourceIndex === -1 || targetIndex === -1) return;

    const newWidgets = [...widgets];
    const [movedWidget] = newWidgets.splice(sourceIndex, 1);
    newWidgets.splice(targetIndex, 0, movedWidget);

    // Update order values
    const ordered = newWidgets.map((w, idx) => ({ ...w, order: idx + 1 }));
    setWidgets(ordered);
    onUpdateBrandConfig({ dashboardWidgets: ordered });

    setDraggedWidgetId(null);
    setDragOverWidgetId(null);
  };

  // 2. DYNAMIC RESIZE HANDLER (1 Col, 2 Cols, 3 Cols)
  const handleColSpanChange = (id: string, colSpan: 1 | 2 | 3) => {
    const updated = widgets.map((w) => (w.id === id ? { ...w, colSpan } : w));
    setWidgets(updated);
    onUpdateBrandConfig({ dashboardWidgets: updated });
  };

  // 3. WIDGET DISMISSAL ("X")
  const handleDismissWidget = (id: string) => {
    const updated = widgets.map((w) => (w.id === id ? { ...w, isVisible: false } : w));
    setWidgets(updated);
    onUpdateBrandConfig({ dashboardWidgets: updated });
  };

  // 4. DYNAMIC WIDGET INSERTION
  const handleRestoreWidget = (id: string) => {
    const updated = widgets.map((w) => (w.id === id ? { ...w, isVisible: true } : w));
    setWidgets(updated);
    onUpdateBrandConfig({ dashboardWidgets: updated });
  };

  const handleResetWidgets = () => {
    setWidgets(defaultWidgets);
    onUpdateBrandConfig({ dashboardWidgets: defaultWidgets });
  };

  // Profile approvals pending list
  const pendingApplicants = users.filter((u) => u.role === 'Psicologo' && !u.isVerified);
  const pendingEditsUsers = users.filter((u) => u.pendingProfileEdits);

  // Live statistical calculation
  const liveStats = computeRateStatistics(users);
  const generalStat = liveStats.find((s) => s.disorderId === 'general');

  // Save Home CMS
  const handleSaveHomeCms = () => {
    onUpdateBrandConfig({ homeCmsConfig: homeConfigState });
    alert('Configuración de la sección Inicio actualizada.');
  };

  // Save Comunidad CMS
  const handleSaveComunidadCms = () => {
    onUpdateBrandConfig({ comunidadCmsConfig: comunidadConfigState });
    alert('Configuración de Psicólogos Aliados actualizada.');
  };

  // Save Booking CMS
  const handleSaveBookingCms = () => {
    onUpdateBrandConfig({ bookingFlowCmsConfig: bookingConfigState });
    alert('Configuración del flujo de Agendar Cita actualizada.');
  };

  // Save Registration CMS
  const handleSaveRegCms = () => {
    onUpdateBrandConfig({ registrationCmsConfig: regConfigState });
    alert('Configuración de Registro de Usuarios actualizada.');
  };

  // Add Home Feature Card
  const handleAddHomeCard = () => {
    const newCard: HomeHeroCard = {
      id: `box-${Date.now()}`,
      title: 'Nuevo Cuadro / Pilar',
      description: 'Descripción operativa del principio conductual aplicado.',
      linkSection: 'tecnicas',
      textSize: 'md'
    };
    const updatedCards = [...(homeConfigState.featuresCards || []), newCard];
    const newConfig = { ...homeConfigState, featuresCards: updatedCards };
    setHomeConfigState(newConfig);
    onUpdateBrandConfig({ homeCmsConfig: newConfig });
  };

  const handleRemoveHomeCard = (cardId: string) => {
    const updatedCards = (homeConfigState.featuresCards || []).filter((c) => c.id !== cardId);
    const newConfig = { ...homeConfigState, featuresCards: updatedCards };
    setHomeConfigState(newConfig);
    onUpdateBrandConfig({ homeCmsConfig: newConfig });
  };

  const handleSaveTechniqueEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTech) return;
    onUpdateTechnique(editingTech);
    setEditingTech(null);
  };

  const handleCreateTechnique = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTechForm.name || !newTechForm.description) return;
    const tech: BehavioralTechnique = {
      id: `tech-${Date.now()}`,
      name: newTechForm.name,
      acronym: newTechForm.acronym,
      category: newTechForm.category || 'Análisis Funcional',
      description: newTechForm.description,
      empiricalEvidence: newTechForm.empiricalEvidence || 'Evidencia tipo I con réplica experimental.',
      clinicalApplications: newTechForm.clinicalApplications || ['Ansiedad'],
      stepByStepProcedure: newTechForm.stepByStepProcedure || ['1. Evaluación'],
      keyAuthors: newTechForm.keyAuthors || ['B.F. Skinner'],
      imageUrl: newTechForm.imageUrl,
      textSize: newTechForm.textSize || 'md',
      isVisible: true
    };
    onAddTechnique(tech);
    setShowNewTechModal(false);
  };

  const visibleWidgets = widgets.filter((w) => w.isVisible);
  const dismissedWidgets = widgets.filter((w) => !w.isVisible);

  return (
    <div className="space-y-8">
      {/* ACTION BAR: Dynamic Insertion & Controls */}
      <div className="bg-white p-5 rounded-3xl border border-[#91A7BB]/30 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-[#4D76B4]" />
            <h2 className="text-lg font-black text-[#2A2A2A]">
              Panel de Control Dinámico (Draggable & Resizable Grid)
            </h2>
          </div>
          <p className="text-xs text-[#2A2A2A]/70">
            Organiza tus cuadros con <strong>Arrastrar y Soltar</strong>, ajusta su ancho (1, 2 o 3 columnas), elimínalos con la <strong>Equis (X)</strong> y agrega nuevos con el botón de inserción dinámica.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setShowAddWidgetModal(true)}
            className="px-4 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs shadow-xs hover:bg-[#3d629a] transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4 text-[#FFE571]" />
            <span>+ Agregar Cuadro / Widget ({dismissedWidgets.length})</span>
          </button>

          <button
            onClick={handleResetWidgets}
            className="px-3.5 py-2 rounded-xl border border-gray-200 text-[#2A2A2A] font-semibold text-xs hover:bg-gray-50 transition-all flex items-center gap-1.5"
            title="Restablecer disposición por defecto"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#91A7BB]" />
            <span>Restablecer</span>
          </button>
        </div>
      </div>

      {/* DYNAMIC GRID LAYOUT */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
        {visibleWidgets.map((widget) => {
          const colSpanClass =
            widget.colSpan === 3
              ? 'col-span-1 md:col-span-2 lg:col-span-3'
              : widget.colSpan === 2
              ? 'col-span-1 md:col-span-2'
              : 'col-span-1';

          const isBeingDragged = draggedWidgetId === widget.id;
          const isOver = dragOverWidgetId === widget.id;

          return (
            <div
              key={widget.id}
              draggable={true}
              onDragStart={(e) => handleDragStart(e, widget.id)}
              onDragOver={(e) => handleDragOver(e, widget.id)}
              onDrop={(e) => handleDrop(e, widget.id)}
              className={`${colSpanClass} bg-white rounded-3xl border transition-all duration-200 flex flex-col justify-between shadow-xs ${
                isBeingDragged
                  ? 'opacity-40 border-dashed border-[#4D76B4] scale-98'
                  : isOver
                  ? 'border-2 border-[#FFE571] ring-4 ring-[#FFE571]/20'
                  : 'border-[#91A7BB]/30 hover:border-[#4D76B4]/50 hover:shadow-md'
              }`}
            >
              {/* WIDGET HEADER: Grab handle, Title, ColSpan & Dismissal (X) */}
              <div className="px-5 py-4 border-b border-[#91A7BB]/20 flex items-center justify-between gap-3 bg-gray-50/70 rounded-t-3xl cursor-grab active:cursor-grabbing">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-1 rounded-md text-[#91A7BB] hover:text-[#4D76B4] hover:bg-gray-200/50">
                    <GripVertical className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-[#2A2A2A] truncate">
                    {widget.title}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {/* Resizable Width Controls */}
                  <div className="flex items-center bg-white border border-gray-200 rounded-lg p-0.5 text-[10px] font-bold">
                    <button
                      onClick={() => handleColSpanChange(widget.id, 1)}
                      className={`px-1.5 py-0.5 rounded ${
                        widget.colSpan === 1
                          ? 'bg-[#4D76B4] text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                      title="1 Columna"
                    >
                      1
                    </button>
                    <button
                      onClick={() => handleColSpanChange(widget.id, 2)}
                      className={`px-1.5 py-0.5 rounded ${
                        widget.colSpan === 2
                          ? 'bg-[#4D76B4] text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                      title="2 Columnas"
                    >
                      2
                    </button>
                    <button
                      onClick={() => handleColSpanChange(widget.id, 3)}
                      className={`px-1.5 py-0.5 rounded ${
                        widget.colSpan === 3
                          ? 'bg-[#4D76B4] text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                      title="Ancho Completo"
                    >
                      3
                    </button>
                  </div>

                  {/* Widget Dismissal: Equis (X) */}
                  <button
                    onClick={() => handleDismissWidget(widget.id)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Remover cuadro (X)"
                    aria-label={`Remover widget ${widget.title}`}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* WIDGET BODY CONTENT */}
              <div className="p-5 flex-1 space-y-4">
                {/* 1. MODERATOR POWERS SPECIFICATION WIDGET */}
                {widget.componentKey === 'moderator_powers' && (
                  <div className="space-y-4">
                    <p className="text-xs text-[#2A2A2A]/75 leading-relaxed">
                      Especificación de alcances normativos y funciones autorizadas para el rol de <strong>Moderador</strong> en Psicogénesis, en contraste con los poderes exclusivos de la Dirección General (Andrés Rojas).
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Moderator Powers */}
                      <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase tracking-wider">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          <span>Funciones y Poderes del Moderador</span>
                        </div>
                        <ul className="text-xs text-emerald-950 space-y-1.5 font-medium">
                          <li className="flex items-start gap-1.5">
                            <span className="text-emerald-600 font-bold">•</span>
                            <span>Supervisión y aprobación previa de posts en El Vlog y Debate Sociedad.</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="text-emerald-600 font-bold">•</span>
                            <span>Fijar temas de discusión prioritarios (Pin).</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="text-emerald-600 font-bold">•</span>
                            <span>Cerrar debates o hilos conflictivos (Close).</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="text-emerald-600 font-bold">•</span>
                            <span>Censurar respuestas que promuevan pseudociencias.</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="text-emerald-600 font-bold">•</span>
                            <span>Sancionar o suspender usuarios infractores por spam.</span>
                          </li>
                        </ul>
                      </div>

                      {/* Exclusives to General Admi */}
                      <div className="p-4 rounded-2xl bg-[#4D76B4]/5 border border-[#4D76B4]/20 space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#4D76B4] uppercase tracking-wider">
                          <Shield className="w-4 h-4 text-[#4D76B4]" />
                          <span>Poderes Exclusivos del Admi General</span>
                        </div>
                        <ul className="text-xs text-[#2A2A2A] space-y-1.5 font-medium">
                          <li className="flex items-start gap-1.5">
                            <span className="text-[#4D76B4] font-bold">•</span>
                            <span>Validar y autorizar títulos a fondo negro y FPV de nuevos psicólogos.</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="text-[#4D76B4] font-bold">•</span>
                            <span>Revisar y aprobar ediciones de perfil de psicólogos aliados.</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="text-[#4D76B4] font-bold">•</span>
                            <span>Modificar y autorizar los baremos de tarifas de la plataforma.</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="text-[#4D76B4] font-bold">•</span>
                            <span>Modificar el CMS de Inicio, Técnicas, Aliados y Registro.</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="text-[#4D76B4] font-bold">•</span>
                            <span>Reasignar roles y acceder a mensajes confidenciales de pacientes.</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. PROFILE APPROVALS & EDITS WIDGET */}
                {widget.componentKey === 'profile_approvals' && (
                  <div className="space-y-4">
                    {/* New Registrations */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#4D76B4] block">
                        Nuevas Postulaciones Pendientes ({pendingApplicants.length}):
                      </span>

                      {pendingApplicants.length === 0 ? (
                        <p className="text-xs text-[#91A7BB] italic p-3 bg-gray-50 rounded-xl">
                          No hay registros de psicólogos pendientes de validación.
                        </p>
                      ) : (
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                          {pendingApplicants.map((applicant) => (
                            <div
                              key={applicant.id}
                              className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <span className="font-bold text-xs text-[#2A2A2A] block truncate">
                                  {applicant.name} (FPV {applicant.fpvNumber})
                                </span>
                                <span className="text-[10px] text-[#91A7BB] truncate block">
                                  {applicant.titleDocumentName || 'Título en fondo negro'}
                                </span>
                              </div>
                              <div className="flex items-center gap-1.5 flex-shrink-0">
                                <button
                                  onClick={() => onApprovePsychologist(applicant.id)}
                                  className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                                  title="Aprobar Psicólogo"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => onRejectPsychologist(applicant.id, 'Documento no válido')}
                                  className="p-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700"
                                  title="Rechazar"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Profile Edits Submitted by Allied Psychologists */}
                    <div className="space-y-2 pt-2 border-t border-gray-100">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#4D76B4] block">
                        Ediciones de Perfil Pendientes ({pendingEditsUsers.length}):
                      </span>

                      {pendingEditsUsers.length === 0 ? (
                        <p className="text-xs text-[#91A7BB] italic p-3 bg-gray-50 rounded-xl">
                          No hay ediciones de perfil pendientes de revisión.
                        </p>
                      ) : (
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                          {pendingEditsUsers.map((u) => (
                            <div
                              key={u.id}
                              className="p-3 rounded-xl border border-blue-200 bg-blue-50/50 space-y-2"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-bold text-xs text-[#2A2A2A]">
                                  {u.name}
                                </span>
                                <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-md font-bold">
                                  Edición
                                </span>
                              </div>

                              <div className="text-[11px] text-[#2A2A2A]/80 space-y-1 bg-white p-2.5 rounded-lg border border-blue-100">
                                {u.pendingProfileEdits?.avatarUrl && (
                                  <div className="flex items-center gap-2">
                                    <span className="text-[#91A7BB]">Nueva foto:</span>
                                    <img
                                      src={u.pendingProfileEdits.avatarUrl}
                                      alt="Nueva foto"
                                      className="w-6 h-6 rounded-full object-cover"
                                    />
                                  </div>
                                )}
                                {u.pendingProfileEdits?.bio && (
                                  <div>
                                    <span className="text-[#91A7BB]">Bio editada:</span>{' '}
                                    <span className="italic">{u.pendingProfileEdits.bio}</span>
                                  </div>
                                )}
                                {u.pendingProfileEdits?.city && (
                                  <div>
                                    <span className="text-[#91A7BB]">Ciudad:</span>{' '}
                                    {u.pendingProfileEdits.city}
                                  </div>
                                )}
                              </div>

                              <div className="flex items-center justify-end gap-2 pt-1">
                                <button
                                  onClick={() => onApproveProfileEdits(u.id)}
                                  className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[11px] hover:bg-emerald-700 flex items-center gap-1"
                                >
                                  <Check className="w-3 h-3" />
                                  <span>Aprobar Edición</span>
                                </button>
                                <button
                                  onClick={() => onRejectProfileEdits(u.id, 'No cumple con las pautas de bio')}
                                  className="px-3 py-1 rounded-lg bg-rose-600 text-white font-bold text-[11px] hover:bg-rose-700 flex items-center gap-1"
                                >
                                  <X className="w-3 h-3" />
                                  <span>Rechazar</span>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 3. "MIS TARIFAS" TOGGLE & QUICK ACCESS WIDGET */}
                {widget.componentKey === 'mis_tarifas_toggle' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#4D76B4]/5 border border-[#4D76B4]/20">
                      <div>
                        <span className="text-xs font-bold text-[#2A2A2A] block">
                          Menú "Mis tarifas" en Encabezado
                        </span>
                        <span className="text-[11px] text-[#91A7BB]">
                          {isMisTarifasVisible ? 'Visible en la navegación' : 'Invisible (oculto por defecto)'}
                        </span>
                      </div>
                      <button
                        onClick={toggleMisTarifasNav}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5 ${
                          isMisTarifasVisible
                            ? 'bg-emerald-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {isMisTarifasVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        <span>{isMisTarifasVisible ? 'Activado' : 'Desactivado'}</span>
                      </button>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 text-[11px] text-amber-900 space-y-1">
                      <div className="font-bold flex items-center gap-1">
                        <Info className="w-3.5 h-3.5 text-amber-700" />
                        <span>Regla de Exclusividad:</span>
                      </div>
                      <p>
                        Si "Mis tarifas" está activo, Andrés Rojas <strong>solamente aparecerá en la sección de Mis tarifas</strong>, excluyéndose de "Psicólogos aliados" para evitar duplicidad.
                      </p>
                    </div>

                    {/* Quick rate update */}
                    <div className="space-y-2 pt-1 border-t border-gray-100">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4D76B4]">
                        Tarifa Base General de Andrés Rojas ($ USD):
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={andresBaseRate}
                          onChange={(e) => setAndresBaseRate(Number(e.target.value))}
                          className="w-28 px-3 py-1.5 rounded-xl border border-gray-300 text-xs font-bold"
                        />
                        <button
                          onClick={() => {
                            if (onUpdateAndresRates) {
                              onUpdateAndresRates(andresBaseRate, andresProblemRatesState);
                              setSaveNotice('Tarifas de Andrés Rojas actualizadas. Promedio, mediana y moda recalculados.');
                              setTimeout(() => setSaveNotice(null), 3000);
                            }
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#4D76B4] text-white text-xs font-bold hover:bg-[#3d629a]"
                        >
                          Actualizar Baremos
                        </button>
                      </div>
                    </div>

                    {/* Problem Rates Management in Control Panel */}
                    <div className="pt-3 border-t border-gray-100 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#2A2A2A]">
                          Cuadros de Baremos de Andrés Rojas ({andresProblemRatesState.length}):
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowAddProblemRateForm(!showAddProblemRateForm)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold hover:bg-emerald-100 flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{showAddProblemRateForm ? 'Cerrar' : '+ Agregar'}</span>
                        </button>
                      </div>

                      {showAddProblemRateForm && (
                        <form
                          onSubmit={handleAddAndresProblemRate}
                          className="p-3 bg-gray-50 rounded-2xl border border-gray-200 space-y-2 animate-in fade-in text-xs"
                        >
                          <div className="font-bold text-[#4D76B4]">Nuevo Baremo Clínico:</div>
                          <input
                            type="text"
                            required
                            placeholder="Nombre del trastorno o área clínica"
                            value={newAndresDisorder}
                            onChange={(e) => setNewAndresDisorder(e.target.value)}
                            className="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs font-bold bg-white"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[10px] text-gray-500 block mb-0.5">Precio ($ USD):</label>
                              <input
                                type="number"
                                min="10"
                                max={brandConfig.maxSessionRateLimitUsd || 100}
                                required
                                value={newAndresPrice}
                                onChange={(e) => setNewAndresPrice(Number(e.target.value))}
                                className="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs font-black bg-white"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] text-gray-500 block mb-0.5">Foco / Abordaje:</label>
                              <input
                                type="text"
                                placeholder="Ej: EPR, ACT, FAP..."
                                value={newAndresFocus}
                                onChange={(e) => setNewAndresFocus(e.target.value)}
                                className="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs bg-white"
                              />
                            </div>
                          </div>
                          <div className="flex justify-end gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => setShowAddProblemRateForm(false)}
                              className="px-3 py-1 text-gray-500 text-xs font-bold"
                            >
                              Cancelar
                            </button>
                            <button
                              type="submit"
                              className="px-3.5 py-1 rounded-xl bg-[#4D76B4] text-white text-xs font-bold hover:bg-[#3d629a]"
                            >
                              Guardar Baremo
                            </button>
                          </div>
                        </form>
                      )}

                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {andresProblemRatesState.map((pr) => (
                          <div
                            key={pr.id || pr.disorder}
                            className="p-2.5 rounded-xl border border-gray-200 bg-white shadow-2xs flex items-center justify-between gap-2 text-xs"
                          >
                            <div className="min-w-0 flex-1">
                              <span className="font-bold text-[#2A2A2A] block truncate">{pr.disorder}</span>
                              <span className="text-[10px] text-gray-500 block truncate">
                                {pr.clinicalFocus || 'Intervención conductual'}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              <div className="relative w-16">
                                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400">$</span>
                                <input
                                  type="number"
                                  min="10"
                                  max={brandConfig.maxSessionRateLimitUsd || 100}
                                  value={pr.priceUsd}
                                  onChange={(e) => handleUpdateAndresProblemRatePrice(pr.disorder, Number(e.target.value))}
                                  className="w-full pl-4 pr-1 py-1 rounded-lg border border-gray-200 text-[11px] font-black text-right"
                                />
                              </div>
                              <button
                                type="button"
                                onClick={() => handleDeleteAndresProblemRate(pr.disorder)}
                                className="p-1 text-gray-400 hover:text-rose-600 rounded"
                                title="Eliminar baremo"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. CMS INICIO WIDGET */}
                {widget.componentKey === 'cms_inicio' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Titular de Portada (Headline)
                        </label>
                        <input
                          type="text"
                          value={homeConfigState.heroHeadline}
                          onChange={(e) =>
                            setHomeConfigState({ ...homeConfigState, heroHeadline: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Tamaño de Texto Portada
                        </label>
                        <select
                          value={homeConfigState.heroTextSize || 'md'}
                          onChange={(e) =>
                            setHomeConfigState({
                              ...homeConfigState,
                              heroTextSize: e.target.value as 'sm' | 'md' | 'lg'
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-medium"
                        >
                          <option value="sm">Pequeño (sm)</option>
                          <option value="md">Mediano estándar (md)</option>
                          <option value="lg">Grande destacado (lg)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        Subtítulo Explicativo (Subheadline)
                      </label>
                      <textarea
                        rows={2}
                        value={homeConfigState.heroSubheadline}
                        onChange={(e) =>
                          setHomeConfigState({ ...homeConfigState, heroSubheadline: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        URL de Imagen de Portada / Hero
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="url"
                          value={homeConfigState.heroImageUrl}
                          onChange={(e) =>
                            setHomeConfigState({ ...homeConfigState, heroImageUrl: e.target.value })
                          }
                          className="flex-1 px-3 py-2 rounded-xl border border-gray-300 text-xs"
                        />
                        {homeConfigState.heroImageUrl && (
                          <img
                            src={homeConfigState.heroImageUrl}
                            alt="Hero preview"
                            className="w-8 h-8 rounded-lg object-cover border"
                          />
                        )}
                      </div>
                    </div>

                    {/* Feature Cards / Boxes Management */}
                    <div className="pt-2 border-t border-gray-100 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#2A2A2A]">
                          Cuadros y Pilares de la Sección Inicio ({homeConfigState.featuresCards?.length || 0}):
                        </span>
                        <button
                          onClick={handleAddHomeCard}
                          className="px-2.5 py-1 rounded-lg bg-[#FFE571] text-[#2A2A2A] font-bold text-[11px] hover:bg-[#ffe04d]"
                        >
                          + Agregar Cuadro
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                        {(homeConfigState.featuresCards || []).map((card) => (
                          <div
                            key={card.id}
                            className="p-3 rounded-xl bg-gray-50 border border-gray-200 relative group space-y-1.5"
                          >
                            <button
                              onClick={() => handleRemoveHomeCard(card.id)}
                              className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-600 rounded"
                              title="Eliminar cuadro"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="text"
                              value={card.title}
                              onChange={(e) => {
                                const updated = homeConfigState.featuresCards.map((c) =>
                                  c.id === card.id ? { ...c, title: e.target.value } : c
                                );
                                setHomeConfigState({ ...homeConfigState, featuresCards: updated });
                              }}
                              className="w-5/6 px-2 py-1 text-xs font-bold border border-gray-300 rounded bg-white"
                            />
                            <textarea
                              rows={2}
                              value={card.description}
                              onChange={(e) => {
                                const updated = homeConfigState.featuresCards.map((c) =>
                                  c.id === card.id ? { ...c, description: e.target.value } : c
                                );
                                setHomeConfigState({ ...homeConfigState, featuresCards: updated });
                              }}
                              className="w-full px-2 py-1 text-[11px] border border-gray-200 rounded bg-white"
                            />
                            <div className="flex items-center justify-between text-[10px] text-[#91A7BB]">
                              <span>Tamaño de texto:</span>
                              <select
                                value={card.textSize || 'md'}
                                onChange={(e) => {
                                  const updated = homeConfigState.featuresCards.map((c) =>
                                    c.id === card.id
                                      ? { ...c, textSize: e.target.value as 'sm' | 'md' | 'lg' }
                                      : c
                                  );
                                  setHomeConfigState({ ...homeConfigState, featuresCards: updated });
                                }}
                                className="border rounded px-1 py-0.5 text-[10px]"
                              >
                                <option value="sm">Pequeño</option>
                                <option value="md">Mediano</option>
                                <option value="lg">Grande</option>
                              </select>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        onClick={handleSaveHomeCms}
                        className="px-5 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a]"
                      >
                        Guardar Cambios de Inicio
                      </button>
                    </div>
                  </div>
                )}

                {/* 5. CMS TECNICAS WIDGET */}
                {widget.componentKey === 'cms_tecnicas' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#2A2A2A]">
                        Catálogo de Técnicas Clínicas ({techniques.length})
                      </span>
                      <button
                        onClick={() => setShowNewTechModal(true)}
                        className="px-3 py-1.5 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a] flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5 text-[#FFE571]" />
                        <span>+ Nueva Técnica con Imagen</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto">
                      {techniques.map((t) => (
                        <div
                          key={t.id}
                          className="p-3 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {t.imageUrl ? (
                              <img
                                src={t.imageUrl}
                                alt={t.name}
                                className="w-9 h-9 rounded-lg object-cover border flex-shrink-0"
                              />
                            ) : (
                              <div className="w-9 h-9 rounded-lg bg-[#4D76B4]/10 text-[#4D76B4] flex items-center justify-center font-bold text-xs flex-shrink-0">
                                {t.acronym || 'TC'}
                              </div>
                            )}
                            <div className="min-w-0">
                              <span className="text-xs font-bold text-[#2A2A2A] block truncate">
                                {t.name}
                              </span>
                              <span className="text-[10px] text-[#91A7BB] truncate block">
                                {t.category} • Tamaño: {t.textSize || 'md'}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 flex-shrink-0">
                            <button
                              onClick={() => setEditingTech(t)}
                              className="p-1.5 rounded-lg text-gray-500 hover:text-[#4D76B4] hover:bg-white"
                              title="Editar Técnica"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => onDeleteTechnique(t.id)}
                              className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-white"
                              title="Eliminar Técnica"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. CMS ALIADOS WIDGET */}
                {widget.componentKey === 'cms_aliados' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        Título de la Sección Psicólogos Aliados
                      </label>
                      <input
                        type="text"
                        value={comunidadConfigState.title}
                        onChange={(e) =>
                          setComunidadConfigState({ ...comunidadConfigState, title: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        Subtítulo Explicativo
                      </label>
                      <textarea
                        rows={2}
                        value={comunidadConfigState.subtitle}
                        onChange={(e) =>
                          setComunidadConfigState({ ...comunidadConfigState, subtitle: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                      />
                    </div>

                    {/* Sizing of Psychologist Profile Cards */}
                    <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2">
                      <label className="block text-[11px] font-bold text-[#2A2A2A] uppercase tracking-wider">
                        Tamaño de los Cuadros de Perfiles de Psicólogos:
                      </label>
                      <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                        {(['pequeño', 'mediano', 'grande'] as const).map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              setComunidadConfigState({ ...comunidadConfigState, cardSize: size })
                            }
                            className={`py-2 rounded-xl border capitalize transition-all ${
                              comunidadConfigState.cardSize === size
                                ? 'bg-[#4D76B4] text-white border-[#4D76B4] shadow-xs'
                                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-100'
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Text Size Selector */}
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#91A7BB]">Tamaño de Textos:</span>
                      <select
                        value={comunidadConfigState.textSize || 'md'}
                        onChange={(e) =>
                          setComunidadConfigState({
                            ...comunidadConfigState,
                            textSize: e.target.value as 'sm' | 'md' | 'lg'
                          })
                        }
                        className="px-3 py-1 rounded-lg border text-xs"
                      >
                        <option value="sm">Pequeño</option>
                        <option value="md">Mediano</option>
                        <option value="lg">Grande</option>
                      </select>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        onClick={handleSaveComunidadCms}
                        className="px-5 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a]"
                      >
                        Guardar Cambios de Aliados
                      </button>
                    </div>
                  </div>
                )}

                {/* 7. CMS BOOKING WIDGET */}
                {widget.componentKey === 'cms_booking' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        Título del Modal de Agendar Cita
                      </label>
                      <input
                        type="text"
                        value={bookingConfigState.title}
                        onChange={(e) =>
                          setBookingConfigState({ ...bookingConfigState, title: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        Instrucciones / Subtítulo
                      </label>
                      <textarea
                        rows={2}
                        value={bookingConfigState.subtitle}
                        onChange={(e) =>
                          setBookingConfigState({ ...bookingConfigState, subtitle: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                      />
                    </div>

                    {/* Modal Labels Customization (Requested CMS) */}
                    <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-3 text-xs">
                      <span className="font-bold text-[#4D76B4] block uppercase tracking-wider">
                        Personalización de Etiquetas del Modal:
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <label className="text-[10px] text-gray-500 block mb-0.5">Etiqueta de Servicio:</label>
                          <input
                            type="text"
                            value={bookingConfigState.serviceModalLabel || 'MODALIDAD O SERVICIO *'}
                            onChange={(e) =>
                              setBookingConfigState({ ...bookingConfigState, serviceModalLabel: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-gray-500 block mb-0.5">Etiqueta de Duración:</label>
                          <input
                            type="text"
                            value={bookingConfigState.durationModalLabel || 'DURACIÓN DE LA SESIÓN *'}
                            onChange={(e) =>
                              setBookingConfigState({ ...bookingConfigState, durationModalLabel: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div>
                          <label className="text-[10px] text-gray-500 block mb-0.5">Botón 1 Hora:</label>
                          <input
                            type="text"
                            value={bookingConfigState.duration1HourLabel || '1 Hora (60m)'}
                            onChange={(e) =>
                              setBookingConfigState({ ...bookingConfigState, duration1HourLabel: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-gray-500 block mb-0.5">Botón 1.5 Horas:</label>
                          <input
                            type="text"
                            value={bookingConfigState.duration1_5HourLabel || '1.5 Horas (+50%)'}
                            onChange={(e) =>
                              setBookingConfigState({ ...bookingConfigState, duration1_5HourLabel: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-gray-500 block mb-0.5">Botón 2 Horas:</label>
                          <input
                            type="text"
                            value={bookingConfigState.duration2HourLabel || '2 Horas (2x)'}
                            onChange={(e) =>
                              setBookingConfigState({ ...bookingConfigState, duration2HourLabel: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs bg-white"
                          />
                        </div>
                      </div>

                      {/* Desglose de Tarifas & Estructura Primera Sesión */}
                      <div className="pt-2 border-t border-gray-200 space-y-2">
                        <span className="font-bold text-[#2A2A2A] text-xs block">
                          Desglose de Tarifas y Primera Sesión:
                        </span>

                        <div>
                          <label className="text-[10px] text-gray-500 block mb-0.5">Titular del Desglose:</label>
                          <input
                            type="text"
                            value={bookingConfigState.ratesBreakdownTitle || 'DESGLOSE DE TARIFAS Y PRIMERA SESIÓN: $45 USD'}
                            onChange={(e) =>
                              setBookingConfigState({ ...bookingConfigState, ratesBreakdownTitle: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-gray-500 block mb-0.5">Subtítulo de Duración:</label>
                          <input
                            type="text"
                            value={bookingConfigState.ratesBreakdownSubtitle || 'Duración de 50-60 minutos estándar por bloque clínico.'}
                            onChange={(e) =>
                              setBookingConfigState({ ...bookingConfigState, ratesBreakdownSubtitle: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs bg-white"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] text-gray-500 block mb-0.5">Titular de Estructura de Primera Sesión:</label>
                          <input
                            type="text"
                            value={bookingConfigState.firstSessionStructureTitle || 'Estructura de la Primera Sesión (Evaluación + Triaje):'}
                            onChange={(e) =>
                              setBookingConfigState({ ...bookingConfigState, firstSessionStructureTitle: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs font-bold bg-white"
                          />
                        </div>

                        {/* List of Structure Points */}
                        <div className="space-y-1.5 pt-1">
                          <label className="text-[10px] text-[#4D76B4] font-bold block uppercase tracking-wider">
                            Puntos de la Estructura (Viñetas):
                          </label>
                          {(bookingConfigState.firstSessionPoints || [
                            'Entrevista clínica y registro de antecedentes / respuestas / consecuencias (A-B-C).',
                            'Establecimiento de línea base funcional y descarte de emergencias psiquiátricas.',
                            'Propuesta operativa de objetivos conductuales cuantificables.'
                          ]).map((pt, idx) => (
                            <div key={idx} className="flex items-center justify-between gap-2 p-2 bg-white rounded-lg border border-gray-200 text-xs">
                              <span className="flex-1">{idx + 1}. {pt}</span>
                              <button
                                type="button"
                                onClick={() => handleRemoveFirstSessionPoint(idx)}
                                className="text-gray-400 hover:text-rose-600 p-1 rounded"
                                title="Eliminar punto"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}

                          <div className="flex items-center gap-2 pt-1">
                            <input
                              type="text"
                              placeholder="Agregar nuevo punto descriptivo..."
                              value={newFirstSessionPointInput}
                              onChange={(e) => setNewFirstSessionPointInput(e.target.value)}
                              className="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-300 text-xs bg-white"
                            />
                            <button
                              type="button"
                              onClick={handleAddFirstSessionPoint}
                              className="px-3 py-1.5 bg-[#4D76B4] text-white rounded-lg text-xs font-bold hover:bg-[#3d629a] flex items-center gap-1"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Agregar</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 text-xs">
                      <span className="font-bold text-[#2A2A2A] block">Modalidades y Campos Requeridos:</span>
                      <div className="grid grid-cols-2 gap-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={bookingConfigState.allowOnline}
                            onChange={(e) =>
                              setBookingConfigState({
                                ...bookingConfigState,
                                allowOnline: e.target.checked
                              })
                            }
                            className="rounded text-[#4D76B4]"
                          />
                          <span>Online (Videollamada)</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={bookingConfigState.allowPresencial}
                            onChange={(e) =>
                              setBookingConfigState({
                                ...bookingConfigState,
                                allowPresencial: e.target.checked
                              })
                            }
                            className="rounded text-[#4D76B4]"
                          />
                          <span>Presencial (Consultorio)</span>
                        </label>
                      </div>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        onClick={handleSaveBookingCms}
                        className="px-5 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a]"
                      >
                        Guardar Configuración
                      </button>
                    </div>
                  </div>
                )}

                {/* 8. CMS REGISTRO WIDGET */}
                {widget.componentKey === 'cms_registro' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        Mensaje de Bienvenida Psicólogos
                      </label>
                      <textarea
                        rows={2}
                        value={regConfigState.psychologistWelcomeText}
                        onChange={(e) =>
                          setRegConfigState({
                            ...regConfigState,
                            psychologistWelcomeText: e.target.value
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        Mensaje de Bienvenida Pacientes
                      </label>
                      <textarea
                        rows={2}
                        value={regConfigState.patientWelcomeText}
                        onChange={(e) =>
                          setRegConfigState({
                            ...regConfigState,
                            patientWelcomeText: e.target.value
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                      />
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        onClick={handleSaveRegCms}
                        className="px-5 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a]"
                      >
                        Guardar Textos de Registro
                      </button>
                    </div>
                  </div>
                )}

                {/* 9. STATS SUMMARY WIDGET */}
                {widget.componentKey === 'rate_stats' && (
                  <div className="space-y-4">
                    {/* Master Toggle for the Statistical Impact Section */}
                    <div className="p-3 bg-gray-50 rounded-2xl border flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-[#2A2A2A] block">
                          Sección "Efecto en Promedio, Mediana y Moda":
                        </span>
                        <span className="text-[10px] text-gray-500">
                          {statsVisibilityState.isStatsImpactSectionVisible !== false
                            ? 'Visible en la página "Mis tarifas"'
                            : 'Invisibilizada. No se muestra en "Mis tarifas"'}
                        </span>
                      </div>
                      <button
                        onClick={handleToggleStatsImpactSection}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-2xs ${
                          statsVisibilityState.isStatsImpactSectionVisible !== false
                            ? 'bg-[#4D76B4] text-white hover:bg-[#3d629a]'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {statsVisibilityState.isStatsImpactSectionVisible !== false ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Sección Visible</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Sección Invisible</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Independent Variable Toggles */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#4D76B4] block">
                        Visibilidad de Variables Estadísticas (Independientes):
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {/* Promedio General */}
                        <button
                          type="button"
                          onClick={() => handleToggleStatVariable('showMean')}
                          className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all flex flex-col items-center justify-center gap-1 ${
                            statsVisibilityState.showMean !== false
                              ? 'bg-blue-50 border-blue-300 text-blue-900 shadow-2xs'
                              : 'bg-gray-100 border-gray-200 text-gray-400 opacity-60'
                          }`}
                        >
                          <div className="flex items-center gap-1">
                            {statsVisibilityState.showMean !== false ? (
                              <Eye className="w-3 h-3 text-blue-600" />
                            ) : (
                              <EyeOff className="w-3 h-3 text-gray-400" />
                            )}
                            <span className="text-[10px] uppercase">Promedio</span>
                          </div>
                          <span className="text-sm font-black">
                            ${generalStat ? generalStat.mean.toFixed(1) : 45} USD
                          </span>
                          <span className="text-[10px] font-medium">
                            {statsVisibilityState.showMean !== false ? 'Visible' : 'Oculto'}
                          </span>
                        </button>

                        {/* Mediana General */}
                        <button
                          type="button"
                          onClick={() => handleToggleStatVariable('showMedian')}
                          className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all flex flex-col items-center justify-center gap-1 ${
                            statsVisibilityState.showMedian !== false
                              ? 'bg-purple-50 border-purple-300 text-purple-900 shadow-2xs'
                              : 'bg-gray-100 border-gray-200 text-gray-400 opacity-60'
                          }`}
                        >
                          <div className="flex items-center gap-1">
                            {statsVisibilityState.showMedian !== false ? (
                              <Eye className="w-3 h-3 text-purple-600" />
                            ) : (
                              <EyeOff className="w-3 h-3 text-gray-400" />
                            )}
                            <span className="text-[10px] uppercase">Mediana</span>
                          </div>
                          <span className="text-sm font-black">
                            ${generalStat ? generalStat.median : 45} USD
                          </span>
                          <span className="text-[10px] font-medium">
                            {statsVisibilityState.showMedian !== false ? 'Visible' : 'Oculto'}
                          </span>
                        </button>

                        {/* Moda General */}
                        <button
                          type="button"
                          onClick={() => handleToggleStatVariable('showMode')}
                          className={`p-2.5 rounded-xl border text-xs font-bold text-center transition-all flex flex-col items-center justify-center gap-1 ${
                            statsVisibilityState.showMode !== false
                              ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-2xs'
                              : 'bg-gray-100 border-gray-200 text-gray-400 opacity-60'
                          }`}
                        >
                          <div className="flex items-center gap-1">
                            {statsVisibilityState.showMode !== false ? (
                              <Eye className="w-3 h-3 text-amber-600" />
                            ) : (
                              <EyeOff className="w-3 h-3 text-gray-400" />
                            )}
                            <span className="text-[10px] uppercase">Moda</span>
                          </div>
                          <span className="text-sm font-black">
                            ${generalStat ? generalStat.mode : 45} USD
                          </span>
                          <span className="text-[10px] font-medium">
                            {statsVisibilityState.showMode !== false ? 'Visible' : 'Oculto'}
                          </span>
                        </button>
                      </div>
                    </div>

                    <p className="text-[11px] text-[#91A7BB] leading-relaxed">
                      Métricas calculadas en tiempo real a partir de las tarifas aprobadas. Puedes invisibilizar el panel completo o cada una de las 3 variables (promedio, mediana o moda) independientemente.
                    </p>
                  </div>
                )}

                {/* 10. VIRTUAL ROOM (ZOOM) WIDGET */}
                {widget.componentKey === 'virtual_room' && (
                  <div className="space-y-4">
                    {/* Master Toggle */}
                    <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#2A2A2A] block">
                          Estado de la Sala Virtual Zoom:
                        </span>
                        <span className="text-[11px] text-[#91A7BB] block">
                          {virtualRoomState.isVirtualRoomEnabled
                            ? 'Activa. Los pacientes pueden validar su token e ingresar.'
                            : 'Mantenimiento. Muestra aviso preventivo en la página.'}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          const updated = {
                            ...virtualRoomState,
                            isVirtualRoomEnabled: !virtualRoomState.isVirtualRoomEnabled
                          };
                          setVirtualRoomState(updated);
                          onUpdateBrandConfig({ virtualRoomConfig: updated });
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
                          virtualRoomState.isVirtualRoomEnabled
                            ? 'bg-emerald-600 text-white'
                            : 'bg-amber-500 text-white'
                        }`}
                      >
                        {virtualRoomState.isVirtualRoomEnabled ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>ON (Operativa)</span>
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>OFF (Mantenimiento)</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Header Menu Visibility Toggle */}
                    <div className="p-3 bg-gray-50 rounded-xl border flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-[#2A2A2A] block">
                          Visibilidad en Encabezado y Menús
                        </span>
                        <span className="text-[10px] text-gray-500">
                          {virtualRoomState.isVirtualRoomVisible !== false
                            ? 'Visible en la barra superior para los consultantes.'
                            : 'Invisible. Oculta de la barra superior y navegación.'}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          const updated = {
                            ...virtualRoomState,
                            isVirtualRoomVisible: virtualRoomState.isVirtualRoomVisible === false ? true : false
                          };
                          setVirtualRoomState(updated);
                          onUpdateBrandConfig({ virtualRoomConfig: updated });
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all ${
                          virtualRoomState.isVirtualRoomVisible !== false
                            ? 'bg-[#4D76B4] text-white'
                            : 'bg-gray-300 text-gray-700'
                        }`}
                      >
                        {virtualRoomState.isVirtualRoomVisible !== false ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Visible en Menú</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Invisible en Menú</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Passcode and Meeting URL Settings */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Contraseña Zoom Institucional
                        </label>
                        <input
                          type="text"
                          value={virtualRoomState.zoomPasscode || 'PSI2026'}
                          onChange={(e) =>
                            setVirtualRoomState({ ...virtualRoomState, zoomPasscode: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-mono font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Enlace de Sala Zoom (Reunión)
                        </label>
                        <input
                          type="url"
                          value={virtualRoomState.defaultMeetingUrl}
                          onChange={(e) =>
                            setVirtualRoomState({
                              ...virtualRoomState,
                              defaultMeetingUrl: e.target.value
                            })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={handleSaveVirtualRoomConfig}
                        className="px-4 py-1.5 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a]"
                      >
                        Guardar Parámetros de Sala
                      </button>
                    </div>

                    {/* Patient Appointments Tokens Manager */}
                    <div className="pt-2 border-t border-gray-200 space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#4D76B4] block">
                        Citas y Emisión de Tokens (Validar Pago):
                      </span>

                      {bookings.length === 0 ? (
                        <p className="text-xs text-[#91A7BB] italic p-3 bg-gray-50 rounded-xl">
                          No hay citas agendadas registradas.
                        </p>
                      ) : (
                        <div className="space-y-2 max-h-56 overflow-y-auto">
                          {bookings.slice(0, 8).map((b) => {
                            const isConfirmed = b.paymentStatus === 'PAGADA_Y_CONFIRMADA';
                            return (
                              <div
                                key={b.id}
                                className={`p-3 rounded-xl border text-xs space-y-2 transition-all ${
                                  isConfirmed
                                    ? 'bg-emerald-50/60 border-emerald-200'
                                    : 'bg-amber-50/60 border-amber-200'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <div>
                                    <span className="font-bold text-[#2A2A2A] block">{b.patientName}</span>
                                    <span className="text-[10px] text-gray-500 block">
                                      {b.psychologistName} • {b.preferredSchedule}
                                    </span>
                                  </div>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                      isConfirmed
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : 'bg-amber-100 text-amber-800'
                                    }`}
                                  >
                                    {b.paymentStatus || 'PENDIENTE_DE_PAGO'}
                                  </span>
                                </div>

                                <div className="flex items-center justify-between gap-2 pt-1">
                                  <div className="flex items-center gap-1.5 font-mono text-[11px]">
                                    <Key className="w-3.5 h-3.5 text-[#4D76B4]" />
                                    <span className="font-bold text-[#4D76B4]">
                                      {b.zoomAccessToken || 'Sin token'}
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-1.5">
                                    {!isConfirmed && onConfirmPaymentAndGenerateToken && (
                                      <button
                                        onClick={() => onConfirmPaymentAndGenerateToken(b.id)}
                                        className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] flex items-center gap-1 shadow-xs"
                                      >
                                        <Check className="w-3 h-3" />
                                        <span>Validar Pago y Generar Token</span>
                                      </button>
                                    )}

                                    {b.zoomAccessToken && (
                                      <button
                                        onClick={() => handleCopyTokenMessage(b)}
                                        className="px-2.5 py-1 rounded-lg bg-white border border-[#4D76B4]/30 text-[#4D76B4] hover:bg-[#4D76B4]/5 font-bold text-[11px] flex items-center gap-1"
                                        title="Copiar plantilla para WhatsApp o Correo"
                                      >
                                        <Copy className="w-3 h-3" />
                                        <span>Copiar Mensaje</span>
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* 11. PROMOTIONS CMS WIDGET */}
                {widget.componentKey === 'promotions_cms' && (
                  <div className="space-y-4">
                    {/* Master Plan Especial Visibility Toggle */}
                    <div className="p-3.5 bg-gray-50 rounded-2xl border flex items-center justify-between gap-3 text-xs">
                      <div>
                        <span className="font-bold text-[#2A2A2A] block">
                          Sección "Plan Especial de Evaluación Clínica Inicial":
                        </span>
                        <span className="text-[10px] text-gray-500">
                          {promoForm.isVisible !== false
                            ? 'Visible en la página "Mis tarifas".'
                            : 'Invisibilizada. Oculta de la página "Mis tarifas".'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = {
                            ...promoForm,
                            isVisible: promoForm.isVisible === false ? true : false
                          };
                          setPromoForm(updated);
                          onUpdateBrandConfig({ promotionConfig: updated });
                          setSaveNotice(
                            updated.isVisible
                              ? 'Sección Plan Especial visibilizada en Mis tarifas.'
                              : 'Sección Plan Especial invisibilizada en Mis tarifas.'
                          );
                          setTimeout(() => setSaveNotice(null), 3000);
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-2xs ${
                          promoForm.isVisible !== false
                            ? 'bg-[#4D76B4] text-white hover:bg-[#3d629a]'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {promoForm.isVisible !== false ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Sección Visible</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Sección Invisible</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Promotion Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Título del Plan Especial
                        </label>
                        <input
                          type="text"
                          value={promoForm.title}
                          onChange={(e) => setPromoForm({ ...promoForm, title: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold"
                          placeholder="Plan Especial de Evaluación..."
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Insignia / Badge
                        </label>
                        <input
                          type="text"
                          value={promoForm.badgeText || 'Cupos Limitados'}
                          onChange={(e) => setPromoForm({ ...promoForm, badgeText: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold text-amber-700"
                          placeholder="Ej. Cupos Limitados"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Código Promocional
                        </label>
                        <input
                          type="text"
                          value={promoForm.code || 'CONDUCTA2026'}
                          onChange={(e) => setPromoForm({ ...promoForm, code: e.target.value.toUpperCase() })}
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-mono font-bold"
                          placeholder="CONDUCTA2026"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        Descripción del Plan / Condiciones Clínicas
                      </label>
                      <textarea
                        rows={2}
                        value={promoForm.description}
                        onChange={(e) => setPromoForm({ ...promoForm, description: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                      />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Precio Original ($)
                        </label>
                        <input
                          type="number"
                          value={promoForm.originalPriceUsd || 45}
                          onChange={(e) => {
                            const orig = Number(e.target.value);
                            const disc = promoForm.discountPercent || 0;
                            setPromoForm({
                              ...promoForm,
                              originalPriceUsd: orig,
                              discountedPriceUsd: Math.round(orig - (orig * disc) / 100)
                            });
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Descuento (%)
                        </label>
                        <input
                          type="number"
                          value={promoForm.discountPercent}
                          onChange={(e) => {
                            const disc = Number(e.target.value);
                            const orig = promoForm.originalPriceUsd || 45;
                            setPromoForm({
                              ...promoForm,
                              discountPercent: disc,
                              discountedPriceUsd: Math.round(orig - (orig * disc) / 100)
                            });
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Precio Oferta ($)
                        </label>
                        <input
                          type="number"
                          value={promoForm.discountedPriceUsd || 30}
                          onChange={(e) =>
                            setPromoForm({ ...promoForm, discountedPriceUsd: Number(e.target.value) })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold text-emerald-700"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Cupos Restantes
                        </label>
                        <input
                          type="number"
                          value={promoForm.remainingSlots}
                          onChange={(e) =>
                            setPromoForm({ ...promoForm, remainingSlots: Number(e.target.value) })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold text-[#4D76B4]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Cupos Totales
                        </label>
                        <input
                          type="number"
                          value={promoForm.totalSlots}
                          onChange={(e) =>
                            setPromoForm({ ...promoForm, totalSlots: Number(e.target.value) })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        URL de Imagen / Flyer Promocional
                      </label>
                      <input
                        type="url"
                        value={promoForm.flyerUrl || ''}
                        onChange={(e) => setPromoForm({ ...promoForm, flyerUrl: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                        placeholder="https://..."
                      />
                    </div>

                    <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-300 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-bold text-amber-950 text-xs block">
                            Estado Global de Promociones
                          </span>
                          <span className="text-[11px] text-amber-800 block">
                            {promoForm.isActive
                              ? 'Promoción activa y visible exclusivamente en "Mis tarifas".'
                              : 'Promociones invisibilizadas. No se muestran en ninguna parte de la plataforma.'}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const updated = { ...promoForm, isActive: !promoForm.isActive };
                            setPromoForm(updated);
                            onUpdateBrandConfig({ promotionConfig: updated });
                            setSaveNotice(
                              updated.isActive
                                ? 'Promociones visibilizadas en Mis tarifas.'
                                : 'Promociones invisibilizadas en toda la plataforma.'
                            );
                            setTimeout(() => setSaveNotice(null), 3000);
                          }}
                          className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-xs transition-all ${
                            promoForm.isActive
                              ? 'bg-rose-600 hover:bg-rose-700 text-white'
                              : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          }`}
                        >
                          {promoForm.isActive ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>Invisibilizar promociones</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>Visibilizar promociones</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="text-[10px] text-amber-900 bg-white/70 p-2 rounded-xl border border-amber-200">
                        <strong>Nota arancelaria:</strong> Las promociones son potestad exclusiva de Andrés Rojas y solo se publican en <em>Mis tarifas</em>. Los psicólogos aliados no tienen promociones. Al invisibilizar promociones, no se mostrarán en ningún botón, modal o sección del sistema.
                      </div>
                    </div>

                    <div className="p-3 bg-gray-50 rounded-xl border flex items-center justify-between text-xs">
                      <label className="flex items-center gap-2 cursor-pointer font-bold text-[#2A2A2A]">
                        <input
                          type="checkbox"
                          checked={promoForm.maxUsagePerPatient === 1}
                          onChange={(e) =>
                            setPromoForm({ ...promoForm, maxUsagePerPatient: e.target.checked ? 1 : 99 })
                          }
                          className="rounded text-[#4D76B4]"
                        />
                        <span>Restricción Estricta: Máximo 1 uso por paciente</span>
                      </label>

                      <span className="text-[11px] font-bold text-[#4D76B4]">
                        {promoForm.remainingSlots} cupos restantes
                      </span>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        onClick={handleSavePromoConfig}
                        className="px-5 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a]"
                      >
                        Guardar Parámetros de Promoción
                      </button>
                    </div>
                  </div>
                )}

                {/* 12. PAYMENT METHODS WIDGET */}
                {widget.componentKey === 'payment_methods' && (
                  <div className="space-y-4">
                    <p className="text-xs text-[#2A2A2A]/75">
                      Configuración de pasarelas y métodos de pago nacionales e internacionales con soporte para códigos QR.
                    </p>

                    <div className="space-y-2 max-h-56 overflow-y-auto">
                      {(brandConfig.paymentMethods || []).map((pm) => (
                        <div
                          key={pm.id}
                          className="p-3 rounded-xl border border-gray-200 bg-white shadow-2xs flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {pm.qrCodeUrl ? (
                              <img
                                src={pm.qrCodeUrl}
                                alt="QR"
                                className="w-10 h-10 rounded-lg object-contain bg-white border p-0.5 flex-shrink-0"
                              />
                            ) : (
                              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                                <QrCode className="w-5 h-5 text-gray-400" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <span className="font-bold text-[#2A2A2A] block truncate">{pm.name}</span>
                              <span className="text-[10px] text-[#91A7BB] block truncate">
                                {pm.type === 'national' ? 'Nacional (Venezuela)' : 'Internacional'} • {pm.bankName || pm.email || pm.phone}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                pm.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-500'
                              }`}
                            >
                              {pm.isActive ? 'Activo' : 'Pausado'}
                            </span>
                            <button
                              onClick={() => {
                                const updated = (brandConfig.paymentMethods || []).map((m) =>
                                  m.id === pm.id ? { ...m, isActive: !m.isActive } : m
                                );
                                onUpdateBrandConfig({ paymentMethods: updated });
                              }}
                              className="p-1 text-gray-400 hover:text-[#4D76B4]"
                              title="Conmutar Estado"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 13. HOURLY RATE CALCULATOR & RATE DISPLAY MODE WIDGET */}
                {widget.componentKey === 'hourly_calculator' && (
                  <div className="space-y-4">
                    {/* Master Visibility Toggle for the Hourly Calculator */}
                    <div className="p-3.5 bg-gray-50 rounded-2xl border flex items-center justify-between gap-3 text-xs">
                      <div>
                        <span className="font-bold text-[#2A2A2A] block">
                          Calculadora de Tarifas por Hora:
                        </span>
                        <span className="text-[10px] text-gray-500">
                          {hourlyConfigState.isVisible !== false
                            ? 'Visible en la plataforma y en el modal de agendación.'
                            : 'Invisibilizada. Oculta de toda la plataforma.'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = {
                            ...hourlyConfigState,
                            isVisible: hourlyConfigState.isVisible === false ? true : false
                          };
                          setHourlyConfigState(updated);
                          onUpdateBrandConfig({ hourlyRateConfig: updated });
                          setSaveNotice(
                            updated.isVisible
                              ? 'Calculadora de tarifas visibilizada.'
                              : 'Calculadora de tarifas invisibilizada.'
                          );
                          setTimeout(() => setSaveNotice(null), 3000);
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-2xs ${
                          hourlyConfigState.isVisible !== false
                            ? 'bg-[#4D76B4] text-white hover:bg-[#3d629a]'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {hourlyConfigState.isVisible !== false ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Calculadora Visible</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Calculadora Invisible</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Rate Display Mode Toggle: stats vs general */}
                    <div className="p-3.5 rounded-2xl bg-[#4D76B4]/5 border border-[#4D76B4]/20 space-y-2">
                      <span className="text-xs font-bold text-[#4D76B4] block uppercase tracking-wider">
                        Modo de Visualización de Tarifas en Página:
                      </span>
                      <div className="grid grid-cols-2 gap-2 text-xs font-bold">
                        <button
                          onClick={() => handleToggleRateDisplayMode('stats')}
                          className={`py-2 px-3 rounded-xl border text-center transition-all ${
                            brandConfig.rateDisplayMode !== 'general'
                              ? 'bg-[#4D76B4] text-white border-[#4D76B4] shadow-xs'
                              : 'bg-white text-gray-700 hover:bg-gray-100 border-gray-200'
                          }`}
                        >
                          Promedio, Mediana y Moda
                        </button>
                        <button
                          onClick={() => handleToggleRateDisplayMode('general')}
                          className={`py-2 px-3 rounded-xl border text-center transition-all ${
                            brandConfig.rateDisplayMode === 'general'
                              ? 'bg-[#4D76B4] text-white border-[#4D76B4] shadow-xs'
                              : 'bg-white text-gray-700 hover:bg-gray-100 border-gray-200'
                          }`}
                        >
                          Tarifa General (Promedio)
                        </button>
                      </div>
                      <p className="text-[10px] text-[#91A7BB] leading-relaxed">
                        En 'Tarifa General', se oculta la descomposición tripartita y se muestra un valor único transparente igual a la media comunitaria.
                      </p>
                    </div>

                    {/* Duration Chip Labels CMS */}
                    <div className="p-3.5 bg-gray-50 rounded-2xl border space-y-2">
                      <span className="text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider block">
                        Etiquetas de Duración de Sesión (Botones / Chips)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-600 mb-1">
                            1 Hora (Base 60m)
                          </label>
                          <input
                            type="text"
                            value={hourlyConfigState.label1Hour || '1 Hora (60m)'}
                            onChange={(e) =>
                              setHourlyConfigState({ ...hourlyConfigState, label1Hour: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border text-xs"
                            placeholder="1 Hora (60m)"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-600 mb-1">
                            1.5 Horas (+50%)
                          </label>
                          <input
                            type="text"
                            value={hourlyConfigState.label1_5Hour || '1.5 Horas (+50%)'}
                            onChange={(e) =>
                              setHourlyConfigState({ ...hourlyConfigState, label1_5Hour: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border text-xs"
                            placeholder="1.5 Horas (+50%)"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-600 mb-1">
                            2 Horas (2x)
                          </label>
                          <input
                            type="text"
                            value={hourlyConfigState.label2Hours || '2 Horas (2x)'}
                            onChange={(e) =>
                              setHourlyConfigState({ ...hourlyConfigState, label2Hours: e.target.value })
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border text-xs"
                            placeholder="2 Horas (2x)"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Rescheduling Allowance Switch */}
                    <div className="p-3 bg-gray-50 rounded-xl border flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-[#2A2A2A] block">
                          Permitir Reagendación de Citas a Pacientes
                        </span>
                        <span className="text-[10px] text-gray-500">
                          Habilita el botón de reagendación en la esquina inferior izquierda.
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          const nextVal = brandConfig.allowRescheduling === false ? true : false;
                          onUpdateBrandConfig({ allowRescheduling: nextVal });
                          if (onToggleRescheduling) onToggleRescheduling(nextVal);
                        }}
                        className={`px-3 py-1 rounded-lg font-bold text-xs ${
                          brandConfig.allowRescheduling !== false
                            ? 'bg-emerald-600 text-white'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {brandConfig.allowRescheduling !== false ? 'Permitido' : 'Bloqueado'}
                      </button>
                    </div>

                    {/* Hourly Calculation Toggle */}
                    <div className="p-3 bg-gray-50 rounded-xl border flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-[#2A2A2A] block">
                          Motor de Cálculo Proporcional
                        </span>
                        <span className="text-[10px] text-gray-500">
                          1h = 100%, 1.5h = +50%, 2h = +100%
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          const updated = {
                            ...hourlyConfigState,
                            isHourlyCalculatorEnabled: !hourlyConfigState.isHourlyCalculatorEnabled
                          };
                          setHourlyConfigState(updated);
                          onUpdateBrandConfig({ hourlyRateConfig: updated });
                        }}
                        className={`px-3 py-1 rounded-lg font-bold text-xs ${
                          hourlyConfigState.isHourlyCalculatorEnabled
                            ? 'bg-emerald-600 text-white'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {hourlyConfigState.isHourlyCalculatorEnabled ? 'Activa' : 'Pausada'}
                      </button>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button
                        onClick={handleSaveHourlyConfig}
                        className="px-5 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a]"
                      >
                        Guardar Calculadora de Tarifas
                      </button>
                    </div>
                  </div>
                )}

                {/* 14. COMMENTS MODERATION WIDGET (VLOG & DEBATE) */}
                {widget.componentKey === 'comments_moderation' && (
                  <div className="space-y-4">
                    <p className="text-xs text-[#2A2A2A]/75">
                      Pre-moderación obligatoria de comentarios en los artículos científicos del Vlog y temas de Debate Sociedad.
                    </p>

                    {pendingComments.length === 0 ? (
                      <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-center space-y-1">
                        <Check className="w-5 h-5 text-emerald-600 mx-auto" />
                        <span className="text-xs font-bold text-emerald-900 block">
                          Todos los comentarios han sido revisados.
                        </span>
                        <span className="text-[11px] text-emerald-700">
                          No hay comentarios en cola de moderación.
                        </span>
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-56 overflow-y-auto">
                        {pendingComments.map((c) => (
                          <div
                            key={c.id}
                            className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 space-y-2 text-xs"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-[#2A2A2A]">
                                {c.authorName} ({c.authorRole})
                              </span>
                              <span className="text-[10px] text-gray-400">
                                {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : 'Reciente'}
                              </span>
                            </div>
                            <p className="text-gray-700 italic">"{c.content}"</p>
                            <div className="flex justify-end gap-1.5 pt-1">
                              {onApproveComment && (
                                <button
                                  onClick={() => onApproveComment(c.id)}
                                  className="px-3 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[11px]"
                                >
                                  Aprobar
                                </button>
                              )}
                              {onRejectComment && (
                                <button
                                  onClick={() => onRejectComment(c.id)}
                                  className="px-3 py-1 rounded-lg bg-rose-600 text-white font-bold text-[11px]"
                                >
                                  Censurar
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 15. CRISIS BANNER CONFIG WIDGET */}
                {widget.componentKey === 'crisis_config' && (
                  <div className="space-y-4">
                    <div className="p-3 bg-gray-50 rounded-xl border flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-[#2A2A2A] block">
                          Banner Preventivo de Crisis en Portada
                        </span>
                        <span className="text-[10px] text-gray-500">
                          Muestra advertencia con líneas gratuitas 24/7 en la parte superior.
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          const updated = {
                            ...crisisConfigState,
                            isEmergencyBannerVisible: !crisisConfigState.isEmergencyBannerVisible
                          };
                          setCrisisConfigState(updated);
                          onUpdateBrandConfig({ emergencyCrisisConfig: updated });
                        }}
                        className={`px-3 py-1 rounded-lg font-bold text-xs ${
                          crisisConfigState.isEmergencyBannerVisible
                            ? 'bg-rose-600 text-white'
                            : 'bg-gray-200 text-gray-700'
                        }`}
                      >
                        {crisisConfigState.isEmergencyBannerVisible ? 'Visible' : 'Oculto'}
                      </button>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        Texto de Alerta Preventiva en Portada
                      </label>
                      <textarea
                        rows={2}
                        value={crisisConfigState.bannerText}
                        onChange={(e) =>
                          setCrisisConfigState({ ...crisisConfigState, bannerText: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                        Aviso Descriptivo de Urgencias y Alcance Clínico
                      </label>
                      <textarea
                        rows={2}
                        value={crisisConfigState.warningNotice || ''}
                        onChange={(e) =>
                          setCrisisConfigState({ ...crisisConfigState, warningNotice: e.target.value })
                        }
                        placeholder="Aviso sobre que Psicogénesis no es servicio de urgencias psiquiátricas inmediatas..."
                        className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                      />
                    </div>

                    {/* DIRECTORIO TELEFÓNICO DE INTERVENCIÓN EN CRISIS (24/7) */}
                    <div className="pt-2 border-t border-gray-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#2A2A2A] uppercase tracking-wider flex items-center gap-1.5">
                          <PhoneCall className="w-4 h-4 text-rose-600" />
                          <span>Directorio Telefónico de Intervención en Crisis (24/7)</span>
                        </span>
                        <span className="text-[10px] text-[#91A7BB]">
                          {(crisisConfigState.hotlines || []).length} líneas configuradas
                        </span>
                      </div>

                      {/* Existing numbers list */}
                      <div className="space-y-2 max-h-56 overflow-y-auto">
                        {(crisisConfigState.hotlines || []).map((h, idx) => (
                          <div
                            key={idx}
                            className="p-3 bg-white border border-gray-200 rounded-xl flex items-center justify-between gap-3 text-xs shadow-2xs hover:border-[#4D76B4]/40 transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-[#2A2A2A]">{h.country}</span>
                                <span className="font-mono font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200 text-[11px]">
                                  {h.phone || h.number}
                                </span>
                              </div>
                              <span className="text-[11px] text-gray-600 block truncate">
                                {h.serviceName || h.orgName} • {h.hours || '24/7'}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleDeleteHotline(idx)}
                              className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 transition-colors flex-shrink-0"
                              title="Eliminar línea del directorio"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* Add New Crisis Line Form */}
                      <form onSubmit={handleAddHotline} className="p-3.5 bg-gray-50 rounded-2xl border border-gray-200 space-y-2.5">
                        <span className="text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider block">
                          + Agregar Nueva Línea de Emergencia al Directorio
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          <div>
                            <input
                              type="text"
                              required
                              placeholder="País (ej. Venezuela, Chile)"
                              value={newHotlineCountry}
                              onChange={(e) => setNewHotlineCountry(e.target.value)}
                              className="w-full px-3 py-1.5 rounded-lg border border-gray-300 text-xs"
                            />
                          </div>

                          <div>
                            <input
                              type="text"
                              required
                              placeholder="Número telefónico (ej. 0800-7742673)"
                              value={newHotlinePhone}
                              onChange={(e) => setNewHotlinePhone(e.target.value)}
                              className="w-full px-3 py-1.5 rounded-lg border border-gray-300 text-xs font-mono"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          <div>
                            <input
                              type="text"
                              placeholder="Organización (ej. Teléfono de la Esperanza)"
                              value={newHotlineService}
                              onChange={(e) => setNewHotlineService(e.target.value)}
                              className="w-full px-3 py-1.5 rounded-lg border border-gray-300 text-xs"
                            />
                          </div>

                          <div>
                            <input
                              type="text"
                              placeholder="Horario (ej. 24 horas / 7 días)"
                              value={newHotlineHours}
                              onChange={(e) => setNewHotlineHours(e.target.value)}
                              className="w-full px-3 py-1.5 rounded-lg border border-gray-300 text-xs"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end pt-1">
                          <button
                            type="submit"
                            className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Agregar al Directorio</span>
                          </button>
                        </div>
                      </form>
                    </div>

                    {/* ENLACE DIRECTO DE WHATSAPP ("CONTÁCTAME") */}
                    <div className="pt-3 border-t border-gray-200 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#2A2A2A] uppercase tracking-wider flex items-center gap-1.5">
                          <MessageSquare className="w-4 h-4 text-[#25D366]" />
                          <span>Configuración de Enlace de WhatsApp ("Contáctame")</span>
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500">
                        Ingresa el enlace directo oficial (ej. wa.link o wa.me) al que será dirigido el usuario al presionar el botón flotante "Contáctame".
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          placeholder="https://wa.me/584162464877 o https://wa.link/..."
                          value={whatsAppUrlInput}
                          onChange={(e) => setWhatsAppUrlInput(e.target.value)}
                          className="flex-1 px-3 py-2 rounded-xl border border-gray-300 text-xs font-mono"
                        />
                        <button
                          type="button"
                          onClick={handleSaveWhatsAppUrl}
                          className="px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs"
                        >
                          Guardar Enlace
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2 border-t border-gray-200">
                      <button
                        onClick={handleSaveCrisisConfig}
                        className="px-5 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a]"
                      >
                        Guardar Configuración y Directorio de Crisis
                      </button>
                    </div>
                  </div>
                )}

                {/* 16. FLOATING MEDIA & HEADLINE MEDIA WIDGET */}
                {widget.componentKey === 'floating_media' && (
                  <div className="space-y-4">
                    <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#2A2A2A]">
                          Medio Sobre el Titular Principal:
                        </span>
                        <button
                          onClick={() => {
                            const updated = { ...heroMediaState, enabled: !heroMediaState.enabled };
                            setHeroMediaState(updated);
                            onUpdateBrandConfig({ heroMediaAboveHeadline: updated });
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                            heroMediaState.enabled ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-700'
                          }`}
                        >
                          {heroMediaState.enabled ? 'Activo' : 'Desactivado'}
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">Tipo</label>
                          <select
                            value={heroMediaState.type}
                            onChange={(e) =>
                              setHeroMediaState({
                                ...heroMediaState,
                                type: e.target.value as 'image' | 'video'
                              })
                            }
                            className="w-full px-2 py-1.5 rounded-lg border text-xs"
                          >
                            <option value="image">Imagen</option>
                            <option value="video">Video (MP4)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">Pie / Leyenda</label>
                          <input
                            type="text"
                            value={heroMediaState.caption || ''}
                            onChange={(e) =>
                              setHeroMediaState({ ...heroMediaState, caption: e.target.value })
                            }
                            placeholder="Epígrafe del medio"
                            className="w-full px-2 py-1.5 rounded-lg border text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">URL del Recurso</label>
                        <input
                          type="url"
                          value={heroMediaState.url}
                          onChange={(e) =>
                            setHeroMediaState({ ...heroMediaState, url: e.target.value })
                          }
                          placeholder="https://..."
                          className="w-full px-2 py-1.5 rounded-lg border text-xs"
                        />
                      </div>

                      <div className="flex justify-end">
                        <button
                          onClick={handleSaveHeroMedia}
                          className="px-4 py-1.5 rounded-xl bg-[#4D76B4] text-white font-bold text-xs"
                        >
                          Guardar Medio
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 17. FOOTER CMS (SECCIONES) WIDGET */}
                {widget.componentKey === 'footer_cms' && (
                  <div className="space-y-4">
                    {/* Master Visibility Toggle for SECCIONES column */}
                    <div className="p-3.5 bg-gray-50 rounded-2xl border flex items-center justify-between gap-3 text-xs">
                      <div>
                        <span className="font-bold text-[#2A2A2A] block">
                          Columna "SECCIONES" en Pie de Página:
                        </span>
                        <span className="text-[10px] text-gray-500">
                          {footerConfigState.showSectionsBlock !== false
                            ? 'Visible en la parte inferior de todas las páginas.'
                            : 'Invisibilizada. Columna oculta del pie de página.'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleToggleFooterSectionsBlock}
                        className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-2xs ${
                          footerConfigState.showSectionsBlock !== false
                            ? 'bg-[#4D76B4] text-white hover:bg-[#3d629a]'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {footerConfigState.showSectionsBlock !== false ? (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Columna Visible</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Columna Invisible</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Block Title and Color Settings */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Título de la Sección (Cabecera)
                        </label>
                        <input
                          type="text"
                          value={footerConfigState.sectionsTitle || 'SECCIONES'}
                          onChange={(e) =>
                            setFooterConfigState({ ...footerConfigState, sectionsTitle: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold"
                          placeholder="SECCIONES"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#4D76B4] uppercase tracking-wider mb-1">
                          Color del Título
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={footerConfigState.sectionsTitleColor || '#4D76B4'}
                            onChange={(e) =>
                              setFooterConfigState({
                                ...footerConfigState,
                                sectionsTitleColor: e.target.value
                              })
                            }
                            className="w-8 h-8 rounded-lg cursor-pointer border p-0.5"
                          />
                          <input
                            type="text"
                            value={footerConfigState.sectionsTitleColor || '#4D76B4'}
                            onChange={(e) =>
                              setFooterConfigState({
                                ...footerConfigState,
                                sectionsTitleColor: e.target.value
                              })
                            }
                            className="flex-1 px-3 py-2 rounded-xl border border-gray-300 text-xs font-mono font-bold"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Section Links List (Editable items) */}
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#4D76B4] block">
                        Enlaces de SECCIONES (Modificables y Eliminables):
                      </span>

                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {(footerConfigState.sectionLinks || []).map((link) => (
                          <div
                            key={link.id}
                            className={`p-3 rounded-xl border text-xs space-y-2 transition-all ${
                              link.isVisible ? 'bg-white border-gray-200' : 'bg-gray-100 border-gray-200 opacity-60'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2 flex-1 min-w-0">
                                <button
                                  type="button"
                                  onClick={() => handleToggleFooterSectionLink(link.id)}
                                  className="text-gray-400 hover:text-[#4D76B4]"
                                  title={link.isVisible ? 'Invisibilizar este enlace' : 'Visibilizar este enlace'}
                                >
                                  {link.isVisible ? (
                                    <Eye className="w-4 h-4 text-[#4D76B4]" />
                                  ) : (
                                    <EyeOff className="w-4 h-4 text-gray-400" />
                                  )}
                                </button>
                                <input
                                  type="text"
                                  value={link.label}
                                  onChange={(e) => {
                                    const updatedLinks = (footerConfigState.sectionLinks || []).map((l) =>
                                      l.id === link.id ? { ...l, label: e.target.value } : l
                                    );
                                    setFooterConfigState({
                                      ...footerConfigState,
                                      sectionLinks: updatedLinks
                                    });
                                  }}
                                  className="font-bold text-xs px-2 py-1 rounded border border-gray-200 flex-1 min-w-0"
                                />
                              </div>

                              <div className="flex items-center gap-2">
                                <input
                                  type="color"
                                  value={link.textColor || '#2A2A2A'}
                                  onChange={(e) => {
                                    const updatedLinks = (footerConfigState.sectionLinks || []).map((l) =>
                                      l.id === link.id ? { ...l, textColor: e.target.value } : l
                                    );
                                    setFooterConfigState({
                                      ...footerConfigState,
                                      sectionLinks: updatedLinks
                                    });
                                  }}
                                  className="w-6 h-6 rounded cursor-pointer border p-0.5"
                                  title="Color del texto"
                                />
                                <button
                                  type="button"
                                  onClick={() => handleRemoveFooterSectionLink(link.id)}
                                  className="p-1 text-gray-400 hover:text-rose-600 rounded transition-colors"
                                  title="Eliminar este enlace"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                              <div>
                                <label className="block text-[9px] font-bold text-gray-500 uppercase">Destino / Sección</label>
                                <select
                                  value={link.targetSection}
                                  onChange={(e) => {
                                    const updatedLinks = (footerConfigState.sectionLinks || []).map((l) =>
                                      l.id === link.id ? { ...l, targetSection: e.target.value } : l
                                    );
                                    setFooterConfigState({
                                      ...footerConfigState,
                                      sectionLinks: updatedLinks
                                    });
                                  }}
                                  className="w-full px-2 py-1 rounded border border-gray-200 text-xs"
                                >
                                  <option value="inicio">Inicio</option>
                                  <option value="tarifas">Tarifas y Modalidades</option>
                                  <option value="mis_tarifas">Mis tarifas</option>
                                  <option value="tecnicas">Catálogo de Técnicas</option>
                                  <option value="psicologos_aliados">Psicólogos aliados</option>
                                  <option value="vlog">El Vlog Científico</option>
                                  <option value="debate-sociedad">Debate Sociedad</option>
                                  <option value="sala_virtual">Sala Virtual</option>
                                  <option value="reserva">Agendar Cita</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-[9px] font-bold text-gray-500 uppercase">Ícono o Imagen URL (Opcional)</label>
                                <input
                                  type="url"
                                  value={link.iconOrImageUrl || ''}
                                  onChange={(e) => {
                                    const updatedLinks = (footerConfigState.sectionLinks || []).map((l) =>
                                      l.id === link.id ? { ...l, iconOrImageUrl: e.target.value } : l
                                    );
                                    setFooterConfigState({
                                      ...footerConfigState,
                                      sectionLinks: updatedLinks
                                    });
                                  }}
                                  placeholder="https://... o vacío"
                                  className="w-full px-2 py-1 rounded border border-gray-200 text-xs"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Form to Add New Section Link */}
                    <form onSubmit={handleAddFooterSectionLink} className="p-3.5 bg-gray-50 rounded-2xl border space-y-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#4D76B4] block">
                        + Agregar Nuevo Enlace a SECCIONES:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-600 mb-1">Nombre / Texto del Enlace *</label>
                          <input
                            type="text"
                            required
                            value={newSectionLabel}
                            onChange={(e) => setNewSectionLabel(e.target.value)}
                            placeholder="Ej. Formación Continua"
                            className="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-600 mb-1">Sección Destino</label>
                          <select
                            value={newSectionTarget}
                            onChange={(e) => setNewSectionTarget(e.target.value)}
                            className="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs"
                          >
                            <option value="inicio">Inicio</option>
                            <option value="tarifas">Tarifas y Modalidades</option>
                            <option value="mis_tarifas">Mis tarifas</option>
                            <option value="tecnicas">Catálogo de Técnicas</option>
                            <option value="psicologos_aliados">Psicólogos aliados</option>
                            <option value="vlog">El Vlog Científico</option>
                            <option value="debate-sociedad">Debate Sociedad</option>
                            <option value="sala_virtual">Sala Virtual</option>
                            <option value="reserva">Agendar Cita</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div>
                          <label className="block text-[10px] font-bold text-gray-600 mb-1">Color del Texto</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              value={newSectionColor}
                              onChange={(e) => setNewSectionColor(e.target.value)}
                              className="w-7 h-7 rounded cursor-pointer border p-0.5"
                            />
                            <input
                              type="text"
                              value={newSectionColor}
                              onChange={(e) => setNewSectionColor(e.target.value)}
                              className="flex-1 px-2.5 py-1 rounded-lg border text-xs font-mono"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-gray-600 mb-1">Ícono o Imagen URL (Opcional)</label>
                          <input
                            type="url"
                            value={newSectionImageUrl}
                            onChange={(e) => setNewSectionImageUrl(e.target.value)}
                            placeholder="https://..."
                            className="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Agregar a SECCIONES</span>
                        </button>
                      </div>
                    </form>

                    <div className="flex justify-end pt-2 border-t border-gray-200">
                      <button
                        onClick={handleSaveFooterConfig}
                        className="px-5 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a]"
                      >
                        Guardar Configuración de Pie de Página (SECCIONES)
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating toast notification for copied token */}
      {copiedTokenText && (
        <div className="fixed top-6 right-6 z-50 bg-[#4D76B4] text-white px-5 py-3 rounded-2xl shadow-xl border border-white/20 font-bold text-xs flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4 text-[#FFE571]" />
          <span>{copiedTokenText}</span>
        </div>
      )}

      {/* DYNAMIC WIDGET INSERTION MODAL (+ Agregar Cuadro / Widget) */}
      {showAddWidgetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A2A2A]/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#91A7BB]/30 max-h-[85vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-3 border-b">
              <div>
                <h3 className="text-lg font-black text-[#2A2A2A]">
                  Inserción Dinámica de Cuadros (Widgets)
                </h3>
                <p className="text-xs text-[#91A7BB]">
                  Restaura o añade componentes a tu panel de control organizado en cuadrícula.
                </p>
              </div>
              <button
                onClick={() => setShowAddWidgetModal(false)}
                className="p-2 rounded-full text-gray-400 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              {dismissedWidgets.length === 0 ? (
                <div className="p-6 text-center bg-gray-50 rounded-2xl border space-y-2">
                  <Check className="w-8 h-8 text-emerald-600 mx-auto" />
                  <p className="text-xs font-bold text-[#2A2A2A]">
                    Todos los cuadros están actualmente activos en tu cuadrícula.
                  </p>
                  <p className="text-[11px] text-[#91A7BB]">
                    Puedes usar la "Equis" (X) en cualquiera de ellos para removerlo temporalmente.
                  </p>
                </div>
              ) : (
                dismissedWidgets.map((w) => (
                  <div
                    key={w.id}
                    className="p-4 rounded-2xl border border-gray-200 bg-gray-50 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="font-bold text-xs text-[#2A2A2A] block">{w.title}</span>
                      <span className="text-[11px] text-[#91A7BB] block">{w.description}</span>
                    </div>
                    <button
                      onClick={() => handleRestoreWidget(w.id)}
                      className="px-4 py-1.5 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a] flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Insertar</span>
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="flex justify-end pt-3">
              <button
                onClick={() => setShowAddWidgetModal(false)}
                className="px-5 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TECHNIQUE EDIT MODAL */}
      {editingTech && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A2A2A]/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#91A7BB]/30 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="text-lg font-bold text-[#2A2A2A]">Editar Cuadro de Técnica</h3>
              <button onClick={() => setEditingTech(null)} className="p-1.5 text-gray-400 hover:text-black">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTechniqueEdit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-[#4D76B4] uppercase mb-1">Nombre</label>
                <input
                  type="text"
                  required
                  value={editingTech.name}
                  onChange={(e) => setEditingTech({ ...editingTech, name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#4D76B4] uppercase mb-1">Descripción</label>
                <textarea
                  rows={3}
                  required
                  value={editingTech.description}
                  onChange={(e) => setEditingTech({ ...editingTech, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#4D76B4] uppercase mb-1">URL de Imagen</label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={editingTech.imageUrl || ''}
                    onChange={(e) => setEditingTech({ ...editingTech, imageUrl: e.target.value })}
                    className="w-full px-3 py-2 border rounded-xl text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-[#4D76B4] uppercase mb-1">Tamaño de Texto</label>
                  <select
                    value={editingTech.textSize || 'md'}
                    onChange={(e) =>
                      setEditingTech({
                        ...editingTech,
                        textSize: e.target.value as 'sm' | 'md' | 'lg'
                      })
                    }
                    className="w-full px-3 py-2 border rounded-xl text-xs"
                  >
                    <option value="sm">Pequeño</option>
                    <option value="md">Mediano</option>
                    <option value="lg">Grande</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#4D76B4] uppercase mb-1">Nivel de Evidencia</label>
                <input
                  type="text"
                  value={editingTech.empiricalEvidence}
                  onChange={(e) =>
                    setEditingTech({ ...editingTech, empiricalEvidence: e.target.value })
                  }
                  className="w-full px-3 py-2 border rounded-xl text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingTech(null)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a]"
                >
                  Guardar Cambios
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NEW TECHNIQUE WITH IMAGE MODAL */}
      {showNewTechModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A2A2A]/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-[#91A7BB]/30 max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between pb-2 border-b">
              <h3 className="text-lg font-bold text-[#2A2A2A]">Agregar Nueva Técnica al Menú</h3>
              <button onClick={() => setShowNewTechModal(false)} className="p-1.5 text-gray-400 hover:text-black">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTechnique} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-[#4D76B4] uppercase mb-1">Nombre de la Técnica *</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Desensibilización Sistemática"
                  value={newTechForm.name || ''}
                  onChange={(e) => setNewTechForm({ ...newTechForm, name: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#4D76B4] uppercase mb-1">Acrónimo</label>
                  <input
                    type="text"
                    placeholder="Ej. DS"
                    value={newTechForm.acronym || ''}
                    onChange={(e) => setNewTechForm({ ...newTechForm, acronym: e.target.value })}
                    className="w-full px-3 py-2 border rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#4D76B4] uppercase mb-1">Categoría</label>
                  <select
                    value={newTechForm.category || 'Análisis Funcional'}
                    onChange={(e) =>
                      setNewTechForm({
                        ...newTechForm,
                        category: e.target.value as BehavioralTechnique['category']
                      })
                    }
                    className="w-full px-3 py-2 border rounded-xl text-xs"
                  >
                    <option value="Análisis Funcional">Análisis Funcional</option>
                    <option value="Terapias Contextuales (3ra Gen)">Terapias Contextuales (3ra Gen)</option>
                    <option value="Condicionamiento Operante">Condicionamiento Operante</option>
                    <option value="Exposición y Desensibilización">Exposición y Desensibilización</option>
                    <option value="Interconductismo">Interconductismo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#4D76B4] uppercase mb-1">Descripción y Procedimiento *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Fundamentación y protocolo clínico..."
                  value={newTechForm.description || ''}
                  onChange={(e) => setNewTechForm({ ...newTechForm, description: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#4D76B4] uppercase mb-1">URL de Imagen Ilustrativa</label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={newTechForm.imageUrl || ''}
                    onChange={(e) => setNewTechForm({ ...newTechForm, imageUrl: e.target.value })}
                    className="w-full px-3 py-2 border rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#4D76B4] uppercase mb-1">Tamaño de Texto</label>
                  <select
                    value={newTechForm.textSize || 'md'}
                    onChange={(e) =>
                      setNewTechForm({
                        ...newTechForm,
                        textSize: e.target.value as 'sm' | 'md' | 'lg'
                      })
                    }
                    className="w-full px-3 py-2 border rounded-xl text-xs"
                  >
                    <option value="sm">Pequeño</option>
                    <option value="md">Mediano</option>
                    <option value="lg">Grande</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowNewTechModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#4D76B4] text-white font-bold text-xs hover:bg-[#3d629a]"
                >
                  Crear Técnica
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
