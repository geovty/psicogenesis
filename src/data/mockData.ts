import {
  User,
  BehavioralTechnique,
  TherapyRate,
  VlogArticle,
  ForumThread,
  ModerationLog,
  AppointmentBooking,
  PatientContactLead,
  SiteBrandConfig
} from '../types';

export const INITIAL_BRAND_CONFIG: SiteBrandConfig = {
  siteTitle: 'Psicogénesis',
  headerSubtitle: 'Por A. Rojas - F.P.V. 17.522',
  logoType: 'official_svg',
  andresMissionStatement:
    'He decidido crear esta página para que la investigación, la comunidad psicocientífica unan fuerzas a los que gritan ayuda.',
  andresPhotoUrl: '/assets/aistudio/584007706_32422646247350895_2090936131343737151_n-2_88d0f364.jpg',
  maxSessionRateLimitUsd: 100,
  andresSessionRateUsd: 45,
  andresProblemRates: [
    {
      id: 'pr-1',
      disorder: 'Trastorno del Espectro Autista (TEA)',
      priceUsd: 50,
      clinicalFocus: 'Evaluación funcional de contingencias, repertorios verbales y habilidades adaptativas.'
    },
    {
      id: 'pr-2',
      disorder: 'Trastorno Obsesivo-Compulsivo (TOC)',
      priceUsd: 45,
      clinicalFocus: 'Exposición con Prevención de Respuesta (EPR) y defusión cognitiva contextual.'
    },
    {
      id: 'pr-3',
      disorder: 'Ansiedad Generalizada y Fobias',
      priceUsd: 45,
      clinicalFocus: 'Desensibilización sistemática in vivo y Terapia de Aceptación y Compromiso (ACT).'
    },
    {
      id: 'pr-4',
      disorder: 'Depresión Mayor y Distimia',
      priceUsd: 45,
      clinicalFocus: 'Activación Conductual Breve (BATD) y reestructuración de contingencias de refuerzo.'
    },
    {
      id: 'pr-5',
      disorder: 'Conflictos de Pareja e Interpersonales',
      priceUsd: 50,
      clinicalFocus: 'Psicoterapia Analítico-Funcional (FAP) y entrenamiento en conductas clínicamente relevantes.'
    },
    {
      id: 'pr-6',
      disorder: 'Dolor Crónico y Somático',
      priceUsd: 45,
      clinicalFocus: 'Flexibilidad psicológica orientada a valores y tolerancia a la estimulación aversiva.'
    }
  ],
  navMenuItems: [
    { id: 'inicio', label: 'Inicio', isVisible: true },
    { id: 'tarifas', label: 'Tarifas', isVisible: true },
    { id: 'tecnicas', label: 'Técnicas', isVisible: true },
    { id: 'psicologos_aliados', label: 'Psicólogos', isVisible: false },
    { id: 'mis_tarifas', label: 'Mis tarifas', isVisible: false }, // Invisible by default per user specification
    { id: 'vlog', label: 'Vlog', isVisible: false },
    { id: 'debate-sociedad', label: 'Debate', isVisible: false },
    { id: 'unete', label: 'Únete', isVisible: false }
  ],
  postingPermissions: {
    vlogPsychOnly: ['SuperAdmin', 'Moderador', 'Psicologo'],
    vlogCommunity: ['SuperAdmin', 'Moderador', 'Psicologo', 'Paciente'],
    debateSociedad: ['SuperAdmin', 'Moderador', 'Psicologo']
  },
  statsVisibility: {
    isStatsImpactSectionVisible: true,
    showMean: true,
    showMedian: true,
    showMode: true
  },
  footerConfig: {
    manifestoText:
      'Servicio de Psicología Clínica fundamentado de manera estricta y exclusiva en el Análisis de la Conducta, el Conductismo Radical, el Interconductismo y las Terapias Contextuales de Tercera Generación (ACT, DBT, FAP, Activación Conductual).',
    rigorCommitmentText:
      'Rechazamos categóricamente modelos no avalados científicamente, pseudociencias y explicaciones mentalistas sin respaldo experimental. Toda intervención se basa en datos, líneas base y formulaciones funcionales reproducibles.',
    contactEmail: 'RojasBandres@gmail.com',
    contactPhone: '+58 416-2464877 (WhatsApp)',
    locationText: 'Caracas, Venezuela / Consulta Online Global',
    customNotice: 'Atención psicológica profesional y divulgación científica rigurosa.',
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
  },
  homeCmsConfig: {
    heroBadge: 'Psicología Clínica Basada en Evidencia',
    heroHeadline: 'Ciencia de la Conducta para una vida con sentido y dirección.',
    heroSubheadline:
      'Atención clínica especializada guiada estrictamente por el Análisis de la Conducta, el Conductismo Radical, el Interconductismo y las Terapias de Tercera Generación (ACT, DBT, FAP y Activación Conductual). Sin conceptos pseudocientíficos ni explicaciones mentalistas circulares: intervenciones con evidencia empírica contrastada.',
    heroImageUrl: '/assets/aistudio/584007706_32422646247350895_2090936131343737151_n-2_88d0f364.jpg',
    heroTextSize: 'md',
    featuresHeadline: 'Los 4 Pilares Inamovibles de Nuestra Práctica',
    featuresSubheadline: 'Una línea epistemológica coherente y depurada de mitos y especulaciones no científicas.',
    featuresCards: [
      {
        id: 'box-1',
        title: 'Conductismo Radical',
        description: 'La conducta humana no depende de fuerzas ocultas intrapsíquicas, sino de la interacción funcional entre las respuestas del organismo y las consecuencias ambientales de reforzamiento o castigo.',
        linkSection: 'tecnicas',
        textSize: 'md'
      },
      {
        id: 'box-2',
        title: 'Interconductismo',
        description: 'Superamos el dualismo cartesiano comprendiendo el campo psicológico total: la historia interconductual acumulada, los factores disposicionales del consultante y la función estímulo-respuesta integrada.',
        linkSection: 'tecnicas',
        textSize: 'md'
      },
      {
        id: 'box-3',
        title: 'Terapias Contextuales',
        description: 'Terapias de Tercera Generación basadas en la Teoría del Marco Relacional (RFT). No buscamos eliminar pensamientos o emociones por fuerza, sino alterar su función para maximizar la flexibilidad psicológica.',
        linkSection: 'tecnicas',
        textSize: 'md'
      },
      {
        id: 'box-4',
        title: 'Análisis Funcional',
        description: 'Cada consultante recibe un mapa operativo personalizado (Antecedentes - Respuestas - Consecuencias). No catalogamos personas con etiquetas estáticas, sino que evaluamos funciones dinámicas de mantenimiento.',
        linkSection: 'tecnicas',
        textSize: 'md'
      }
    ],
    quoteText: 'He decidido crear esta página para que la investigación, la comunidad psicocientífica unan fuerzas a los que gritan ayuda.',
    quoteAuthor: 'Andrés Rojas - admi'
  },
  comunidadCmsConfig: {
    title: 'Psicólogos aliados',
    subtitle: 'Conoce a los profesionales de la salud mental afiliados a Psicogénesis, sus áreas de especialización, trastornos abordados según el DSM-5-TR, disponibilidad horaria en tiempo real y técnicas de intervención basadas en análisis de la conducta.',
    cardSize: 'mediano',
    textSize: 'md',
    showDirectBookingButton: true
  },
  bookingFlowCmsConfig: {
    title: 'Agendar Consulta Clínica',
    subtitle: 'Completa tus datos para coordinar tu cita clínica basada en evidencia con evaluación funcional directa.',
    disclaimerText: 'La atención clínica se fundamenta de forma estricta en protocolos validados y código deontológico.',
    allowPresencial: true,
    allowOnline: true,
    requireIdCard: true,
    requirePhone: true,
    requireDsmCategory: true,
    serviceModalLabel: 'MODALIDAD O SERVICIO *',
    durationModalLabel: 'DURACIÓN DE LA SESIÓN *',
    durationSubtitle: '(1h base / 1.5h / 2h)',
    duration1HourLabel: '1 Hora (60m)',
    duration1_5HourLabel: '1.5 Horas (+50%)',
    duration2HourLabel: '2 Horas (2x)',
    ratesBreakdownTitle: 'DESGLOSE DE TARIFAS Y PRIMERA SESIÓN: $45 USD',
    ratesBreakdownSubtitle: 'Duración de 50-60 minutos estándar por bloque clínico.',
    firstSessionStructureTitle: 'Estructura de la Primera Sesión (Evaluación + Triaje):',
    firstSessionPoints: [
      'Entrevista clínica y registro de antecedentes / respuestas / consecuencias (A-B-C).',
      'Establecimiento de línea base funcional y descarte de emergencias psiquiátricas.',
      'Propuesta operativa de objetivos conductuales cuantificables.'
    ]
  },
  registrationCmsConfig: {
    psychologistWelcomeText: 'Regístrate como psicólogo colegiado en Psicogénesis. Toda postulación es verificada por el admi.',
    patientWelcomeText: 'Crea tu usuario para acceder a consultas, gestionar tus citas y participar en El Vlog.',
    requireFpvVerification: true,
    requireTitleUpload: true,
    requireProfilePhoto: true
  },
  dashboardWidgets: [
    {
      id: 'w-mod-powers',
      title: 'Poderes y Funciones del Moderador',
      componentKey: 'moderator_powers',
      colSpan: 2,
      order: 1,
      isVisible: true,
      description: 'Especificación de alcances del Moderador vs poderes exclusivos del Admi General'
    },
    {
      id: 'w-profile-approvals',
      title: 'Aprobaciones de Perfiles y Ediciones',
      componentKey: 'profile_approvals',
      colSpan: 1,
      order: 2,
      isVisible: true,
      description: 'Revisión y validación de altas y ediciones realizadas por psicólogos aliados'
    },
    {
      id: 'w-mis-tarifas',
      title: 'Menú "Mis tarifas" (Admi)',
      componentKey: 'mis_tarifas_toggle',
      colSpan: 1,
      order: 3,
      isVisible: true,
      description: 'Activar/desactivar en cabecera y modificar honorarios que alteran la estadística'
    },
    {
      id: 'w-cms-inicio',
      title: 'Editor CMS: Inicio',
      componentKey: 'cms_inicio',
      colSpan: 2,
      order: 4,
      isVisible: true,
      description: 'Editar textos, imágenes, tamaños de tipografía y cuadros de la portada'
    },
    {
      id: 'w-cms-tecnicas',
      title: 'Editor CMS: Técnicas',
      componentKey: 'cms_tecnicas',
      colSpan: 2,
      order: 5,
      isVisible: true,
      description: 'Agregar y editar cuadros, textos, imágenes y tamaños para la sección técnicas'
    },
    {
      id: 'w-cms-aliados',
      title: 'Editor CMS: Psicólogos aliados',
      componentKey: 'cms_aliados',
      colSpan: 1,
      order: 6,
      isVisible: true,
      description: 'Editar textos, imágenes y tamaño de los cuadros de perfiles (pequeño/mediano/grande)'
    },
    {
      id: 'w-cms-booking',
      title: 'Editor CMS: Agendar Cita',
      componentKey: 'cms_booking',
      colSpan: 1,
      order: 7,
      isVisible: true,
      description: 'Configuración y campos del flujo de agendamiento clínico'
    },
    {
      id: 'w-cms-registro',
      title: 'Editor CMS: Registro de Usuario',
      componentKey: 'cms_registro',
      colSpan: 1,
      order: 8,
      isVisible: true,
      description: 'Ajustes del formulario de registro de psicólogos y pacientes'
    },
    {
      id: 'w-rate-stats',
      title: 'Métricas Estadísticas de Honorarios',
      componentKey: 'rate_stats',
      colSpan: 1,
      order: 9,
      isVisible: true,
      description: 'Visualización de Promedio, Mediana y Moda recalculados en vivo'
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
      title: 'Gestor de Promociones y Flyer',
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
  ],
  allowRescheduling: true,
  rateDisplayMode: 'stats',
  promotionConfig: {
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
    isVisible: true,
    code: 'CONDUCTA2026',
    badgeText: 'Cupos Limitados'
  },
  paymentMethods: [
    {
      id: 'pay-pm-bdv',
      name: 'Pago Móvil (Banco de Venezuela / Mercantil)',
      type: 'national',
      category: 'Pago Móvil',
      bankName: 'Banco de Venezuela (0102)',
      phone: '0416-2464877',
      idCardOrRif: 'V-20.450.892',
      instructions: 'Enviar comprobante con número de referencia bancaria para validar la sesión.',
      qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=PagoMovil-0102-04162464877-V20450892',
      isActive: true
    },
    {
      id: 'pay-transfer-bdv',
      name: 'Transferencia Bancaria Nacional',
      type: 'national',
      category: 'Transferencia Bancaria',
      bankName: 'Banco Mercantil',
      accountNumber: '0105-0045-89-1234567890',
      idCardOrRif: 'V-20.450.892',
      instructions: 'Transferencias desde cualquier banco nacional a tasa oficial BCV del día.',
      isActive: true
    },
    {
      id: 'pay-zelle',
      name: 'Zelle (USA & Internacional)',
      type: 'international',
      category: 'Zelle',
      email: 'RojasBandres@gmail.com',
      instructions: 'Colocar únicamente tu nombre y apellido en el concepto de pago. No incluir palabras como consulta o terapia.',
      isActive: true
    },
    {
      id: 'pay-paypal',
      name: 'PayPal Global',
      type: 'international',
      category: 'PayPal',
      email: 'RojasBandres@gmail.com',
      instructions: 'Pago con tarjeta internacional o balance de PayPal.',
      isActive: true
    },
    {
      id: 'pay-binance',
      name: 'Binance Pay (USDT)',
      type: 'international',
      category: 'Binance Pay',
      walletAddress: 'Pay ID: 399184521',
      instructions: 'Transferencia instantánea sin comisiones a través de Binance Pay en USDT.',
      qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=binancepay://399184521',
      isActive: true
    },
    {
      id: 'pay-zinli',
      name: 'Zinli / Facebank',
      type: 'international',
      category: 'Zinli',
      email: 'RojasBandres@gmail.com',
      instructions: 'Envío directo entre billeteras Zinli o transferencia ACH Facebank.',
      isActive: true
    }
  ],
  hourlyRateConfig: {
    isHourlyCalculatorEnabled: true,
    isVisible: true,
    basePrice1Hour: 45,
    price1_5Hour: 67.5,
    price2Hours: 90,
    pricePerMinute: 0.75,
    label1Hour: '1 Hora (60m)',
    label1_5Hour: '1.5 Horas (+50%)',
    label2Hours: '2 Horas (2x)'
  },
  emergencyCrisisConfig: {
    isEmergencyBannerVisible: true,
    warningNotice: 'Psicogénesis es un servicio para atención ambulatoria programada y no atiende urgencias psiquiátricas inmediatas ni crisis agudas de riesgo vital. Si te encuentras en una situación de crisis grave, comunícate de inmediato con las líneas de auxilio.',
    hotlines: [
      {
        country: 'Venezuela',
        flag: '🇻🇪',
        serviceName: 'Emergencias (VEN 911)',
        phone: '911',
        hours: '24 horas / 7 días',
        isTollFree: true
      },
      {
        country: 'Venezuela',
        flag: '🇻🇪',
        serviceName: 'LAPSI · Línea de Ayuda Psicológica de la FPV',
        phone: '+58 424 290 7338', // verificado 02/12/2026 (findahelpline.com) — revisar cada mes
        hours: 'Viernes a Domingo 8:00 AM - 8:00 PM',
        isTollFree: false
      },
      {
        country: 'Venezuela',
        flag: '🇻🇪',
        serviceName: 'Teléfono de la Esperanza (Valencia)',
        phone: '0241 843 3308', // verificado 02/12/2026 — revisar cada mes
        hours: 'Consultar horario',
        isTollFree: false
      },
      {
        country: 'Colombia',
        flag: '🇨🇴',
        serviceName: 'Línea 106 de Salud Mental',
        phone: 'Marcación rápida 106',
        hours: '24 horas / 7 días',
        isTollFree: true
      },
      {
        country: 'México',
        flag: '🇲🇽',
        serviceName: 'Línea de la Vida (Secretaría de Salud)',
        phone: '800 911 2000',
        hours: '24 horas / 365 días',
        isTollFree: true
      },
      {
        country: 'España',
        flag: '🇪🇸',
        serviceName: 'Línea de Atención a la Conducta Suicida',
        phone: '024',
        hours: '24 horas / 365 días',
        isTollFree: true
      },
      {
        country: 'Estados Unidos & Global',
        flag: '🇺🇸',
        serviceName: 'Suicide & Crisis Lifeline (Español disponible)',
        phone: '988',
        hours: '24 horas / 7 días',
        isTollFree: true
      },
      {
        country: 'Chile',
        flag: '🇨🇱',
        serviceName: 'Fono Salud Responde',
        phone: '*4141',
        hours: '24 horas / 7 días',
        isTollFree: true
      },
      {
        country: 'Argentina',
        flag: '🇦🇷',
        serviceName: 'Centro de Asistencia al Suicida',
        phone: '135 (CABA) o (011) 5275-1135',
        hours: '24 horas / 7 días',
        isTollFree: true
      }
    ]
  },
  virtualRoomConfig: {
    isVirtualRoomVisible: false, // Fase 1: la videollamada se envía por WhatsApp (Meet/Zoom); se activa en la fase 2
    isVirtualRoomEnabled: true,
    defaultZoomPasscode: 'PSI2026',
    defaultZoomMeetingUrl: 'https://zoom.us/j/99441752200',
    maintenanceNotice: 'El acceso por token a salas virtuales está temporalmente en mantenimiento o desactivado. Si tienes una consulta agendada, el enlace directo te será enviado por WhatsApp o correo electrónico.'
  },
  heroMediaAboveHeadline: {
    type: 'none',
    url: '',
    title: ''
  },
  floatingStickers: [
    {
      id: 'sticker-1',
      url: '/assets/aistudio/584007706_32422646247350895_2090936131343737151_n-2_88d0f364.jpg',
      title: 'Andrés Rojas - FPV 17522',
      x: 30,
      y: 120,
      width: 140,
      height: 140,
      isVisible: false
    }
  ]
};

export const INITIAL_USERS: User[] = [
  {
    id: 'user-andres-rojas',
    name: 'Andrés Rojas',
    email: 'RojasBandres@gmail.com',
    phone: '+58 416-2464877',
    role: 'SuperAdmin',
    fpvNumber: '17522',
    isVerified: true,
    isBanned: false,
    avatarUrl: '/assets/aistudio/584007706_32422646247350895_2090936131343737151_n-2_88d0f364.jpg',
    city: 'Caracas, Venezuela / Consulta Global Online',
    consultationModality: 'Online y Presencial',
    bio: 'He decidido crear esta página para que la investigación, la comunidad psicocientífica unan fuerzas a los que gritan ayuda.',
    clinicalExperience: 'Psicólogo y administrador de recursos humanos con experiencia en análisis funcional de la conducta en entornos clínicos y organizacionales.',
    availabilityStatus: 'disponible',
    scheduleHours: 'Lunes a Viernes: 8:00 AM - 5:00 PM | Sábados: 9:00 AM - 1:00 PM',
    disordersAddressed: [
      'Trastornos de Ansiedad y Fobias',
      'Depresión Mayor y Episodios Afectivos',
      'Trastorno Obsesivo-Compulsivo (TOC)',
      'Desregulación Emocional y Trastorno Límite',
      'Crisis de Pánico y Evitación Experiencial'
    ],
    behavioralTechniques: [
      'Análisis Funcional de la Conducta (ABC)',
      'Activación Conductual para la Depresión (BA)',
      'Terapia de Aceptación y Compromiso (ACT)',
      'Psicoterapia Analítico Funcional (FAP)',
      'Exposición con Prevención de Respuesta (EPR)'
    ],
    sessionRateUsd: 45,
    problemRates: [
      { disorder: 'Trastorno del Espectro Autista (TEA)', priceUsd: 50 },
      { disorder: 'Trastorno Obsesivo-Compulsivo (TOC)', priceUsd: 45 },
      { disorder: 'Ansiedad Generalizada y Fobias', priceUsd: 45 },
      { disorder: 'Depresión Mayor y Distimia', priceUsd: 45 },
      { disorder: 'Conflictos de Pareja e Interpersonales', priceUsd: 50 }
    ],
    rateApprovalStatus: 'approved',
    createdAt: '2024-01-15'
  },
  {
    id: 'user-mariana-gomez',
    name: 'Lic. Mariana Gómez',
    email: 'mariana.gomez@conductual.org',
    phone: '+58 414-7773210',
    role: 'Moderador',
    fpvNumber: '16890',
    isVerified: true,
    isBanned: false,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=350&q=80',
    city: 'Caracas / Online',
    consultationModality: 'Online (Videollamada)',
    bio: 'Práctica clínica orientada a la desensibilización sistemática y el entrenamiento en habilidades de regulación emocional dialéctica.',
    clinicalExperience: '8 años de práctica clínica contextual en consultorio y docencia en Principios de Aprendizaje y Condicionamiento Operante.',
    availabilityStatus: 'disponible',
    scheduleHours: 'Lunes a Jueves: 9:00 AM - 4:00 PM',
    disordersAddressed: [
      'Fobias Específicas',
      'Ansiedad Generalizada',
      'Desregulación Emocional',
      'Bloqueos Académicos y Procrastinación'
    ],
    behavioralTechniques: [
      'Desensibilización Sistemática',
      'Terapia Dialéctica Conductual (DBT)',
      'Moldeamiento Operante',
      'Entrenamiento en Relajación Progresiva'
    ],
    sessionRateUsd: 40,
    problemRates: [
      { disorder: 'Ansiedad Generalizada y Fobias', priceUsd: 40 },
      { disorder: 'Trastorno del Espectro Autista (TEA)', priceUsd: 45 },
      { disorder: 'Trastorno Obsesivo-Compulsivo (TOC)', priceUsd: 40 }
    ],
    rateApprovalStatus: 'approved',
    createdAt: '2024-03-10'
  },
  {
    id: 'user-carlos-parra',
    name: 'Lic. Carlos Parra',
    email: 'carlos.parra.psi@gmail.com',
    phone: '+58 424-3321980',
    role: 'Psicologo',
    fpvNumber: '18401',
    isVerified: true,
    isBanned: false,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=350&q=80',
    city: 'Valencia / Online',
    consultationModality: 'Online y Presencial',
    bio: 'Intervención en contingencias interpersonales y análisis del lenguaje clínico mediante FAP y RFT.',
    clinicalExperience: 'Especialista en Psicoterapia Analítico Funcional (FAP) e intervención conductual en adultos y parejas.',
    availabilityStatus: 'no_disponible',
    scheduleHours: 'Martes a Sábados: 10:00 AM - 6:00 PM',
    disordersAddressed: [
      'Dificultades Interpersonales y Aislamiento',
      'Evitación Experiencial Crónica',
      'Problemas de Pareja y Coerción Relacional',
      'Duelo Complicado'
    ],
    behavioralTechniques: [
      'Psicoterapia Analítico Funcional (FAP)',
      'Terapia de Aceptación y Compromiso (ACT)',
      'Análisis de Contingencias Interconductuales',
      'Contratos de Reforzamiento de Pareja'
    ],
    sessionRateUsd: 40,
    problemRates: [
      { disorder: 'Conflictos de Pareja e Interpersonales', priceUsd: 45 },
      { disorder: 'Ansiedad Generalizada y Fobias', priceUsd: 40 },
      { disorder: 'Trastorno Obsesivo-Compulsivo (TOC)', priceUsd: 45 },
      { disorder: 'Trastorno del Espectro Autista (TEA)', priceUsd: 50 }
    ],
    rateApprovalStatus: 'pending',
    pendingProposedRateUsd: 48,
    pendingProblemRates: [
      { disorder: 'Conflictos de Pareja e Interpersonales', priceUsd: 50 },
      { disorder: 'Ansiedad Generalizada y Fobias', priceUsd: 45 },
      { disorder: 'Trastorno Obsesivo-Compulsivo (TOC)', priceUsd: 48 },
      { disorder: 'Trastorno del Espectro Autista (TEA)', priceUsd: 55 }
    ],
    rateNote: 'Ajuste anual de baremos profesionales según baremo FPV Valencia',
    rateUpdatedAt: '2026-10-22T08:15:00Z',
    createdAt: '2024-06-20'
  },
  {
    id: 'user-sofia-mendoza',
    name: 'Lic. Sofía Mendoza',
    email: 'sofia.mendoza.psi@gmail.com',
    phone: '+58 416-5544332',
    role: 'Psicologo',
    fpvNumber: '19044',
    isVerified: true,
    isBanned: false,
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=350&q=80',
    city: 'Mérida / Online',
    consultationModality: 'Online',
    bio: 'Atención focalizada en dolor crónico somático y trastornos del estado de ánimo con protocolos de activación conductual.',
    clinicalExperience: '6 años de experiencia en centros hospitalarios y consulta privada.',
    disordersAddressed: [
      'Dolor Crónico y Cefaleas Tensionales',
      'Distimia y Depresión Resistente',
      'Trastornos de Adaptación'
    ],
    behavioralTechniques: [
      'Activación Conductual (BA)',
      'ACT en Dolor Crónico',
      'Entrenamiento en Biofeedback Conductual'
    ],
    sessionRateUsd: 35,
    problemRates: [
      { disorder: 'Depresión Mayor y Distimia', priceUsd: 35 },
      { disorder: 'Dolor Crónico y Somático', priceUsd: 40 },
      { disorder: 'Ansiedad Generalizada y Fobias', priceUsd: 35 }
    ],
    rateApprovalStatus: 'approved',
    createdAt: '2024-11-05'
  },
  {
    id: 'user-elena-castillo',
    name: 'Lic. Elena Castillo',
    email: 'elena.castillo.ucv@gmail.com',
    phone: '+58 416-8890123',
    role: 'Psicologo',
    fpvNumber: '19104',
    isVerified: false, // Pendiente de verificación por Andrés Rojas
    isBanned: false,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=350&q=80',
    titleDocumentUrl: '/assets/mock_black_background_diploma.png',
    titleDocumentName: 'TITULO_FONDO_NEGRO_ELENA_CASTILLO_UCV_FPV19104.pdf',
    clinicalExperience: 'Graduada de la UCV. Formación en Activación Conductual y manejo de dolor crónico.',
    disordersAddressed: ['Depresión', 'Dolor Crónico', 'Trastornos Adaptativos'],
    behavioralTechniques: ['Activación Conductual', 'Análisis de Contingencias', 'Contrato Conductual'],
    createdAt: '2026-10-18'
  },
  {
    id: 'user-valentina-ramos',
    name: 'Valentina Ramos',
    email: 'valentina.ramos@email.com',
    phone: '+58 412-9901452',
    role: 'Paciente',
    isVerified: false,
    isBanned: false,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
    createdAt: '2025-08-11'
  },
  {
    id: 'user-roberto-mendez',
    name: 'Roberto Méndez',
    email: 'roberto.mendez@email.com',
    phone: '+58 414-2211993',
    role: 'Paciente',
    isVerified: false,
    isBanned: true,
    banReason: 'Publicación reiterada de pseudociencias no empíricas tras dos advertencias previas.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
    createdAt: '2025-09-02'
  },
  {
    id: 'user-guest',
    name: 'Visitante (No Registrado)',
    email: 'visitante@invitado.com',
    phone: '',
    role: 'Invitado',
    isVerified: false,
    isBanned: false,
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=250&q=80',
    createdAt: '2026-10-22'
  }
];

export const INITIAL_PATIENT_LEADS: PatientContactLead[] = [
  {
    id: 'lead-1',
    fullName: 'Gabriela Soto',
    age: 28,
    idCard: 'V-26.890.114',
    phone: '+58 412-8819200',
    dsmDisorderCategory: 'Trastorno de Pánico y Crisis de Angustia',
    consultationReason:
      'Presento episodios recurrentes de taquicardia y sensación de asfixia al estar en lugares concurridos o centros comerciales. He estado evitando salir de casa los fines de semana.',
    targetPsychologistId: 'user-andres-rojas',
    targetPsychologistName: 'Andrés Rojas',
    targetPsychologistFpv: '17522',
    status: 'No Leído',
    createdAt: '2026-10-21T14:30:00Z'
  },
  {
    id: 'lead-2',
    fullName: 'Manuel Da Silva',
    age: 34,
    idCard: 'V-21.450.320',
    phone: '+58 414-3329012',
    dsmDisorderCategory: 'Trastorno de Depresión Mayor (Episodio Único o Recurrente)',
    consultationReason:
      'Llevo más de 4 meses con desmotivación extrema, postergando proyectos laborales y quedándome en cama durante horas. Quisiera iniciar el protocolo de Activación Conductual.',
    targetPsychologistId: 'user-andres-rojas',
    targetPsychologistName: 'Andrés Rojas',
    targetPsychologistFpv: '17522',
    status: 'En Revisión',
    createdAt: '2026-10-20T10:15:00Z',
    notes: 'Contactar vía WhatsApp en horario de la tarde.'
  },
  {
    id: 'lead-3',
    fullName: 'Patricia Benítez',
    age: 41,
    idCard: 'V-18.773.001',
    phone: '+58 424-9098123',
    dsmDisorderCategory: 'Conflictos de Pareja y Coerción Relacional',
    consultationReason:
      'Dificultades severas en la comunicación de pareja. Caemos en discusiones repetitivas de ataque y retraimiento mutuo.',
    targetPsychologistId: 'user-carlos-parra',
    targetPsychologistName: 'Lic. Carlos Parra',
    targetPsychologistFpv: '18401',
    status: 'Contactado',
    createdAt: '2026-10-19T16:40:00Z'
  }
];

export const BEHAVIORAL_TECHNIQUES: BehavioralTechnique[] = [
  {
    id: 'analisis-funcional',
    name: 'Análisis Funcional de la Conducta (AFC)',
    acronym: 'AFC / ABC',
    category: 'Análisis Funcional',
    description: 'La herramienta epistemológica medular de la psicología conductual. Identifica las relaciones de contingencia entre los estímulos antecedentes (E), las respuestas del organismo (R) y las consecuencias (C).',
    empiricalEvidence: 'Nivel I de evidencia empírica (Cochrane, APA Div 12). Base de toda formulación clínica conductual con décadas de replicación intersujeto.',
    clinicalApplications: [
      'Identificación de funciones de reforzamiento positivo y negativo',
      'Desarticulación de repertorios de evitación experiencial',
      'Diseño individualizado de planes de modificación conductual'
    ],
    stepByStepProcedure: [
      '1. Definición topográfica precisa y operacional de la conducta problema en términos observables.',
      '2. Identificación de eventos antecedentes (estímulos discriminativos, operaciones motivadoras).',
      '3. Medición de parámetros de la respuesta: frecuencia, duración, intensidad y latencia.',
      '4. Análisis minucioso de consecuencias inmediatas y demoradas.',
      '5. Formulación de hipótesis de mantenimiento y contraste experimental.'
    ],
    keyAuthors: ['B.F. Skinner', 'C.B. Ferster', 'R.O. Nelson', 'S.C. Hayes'],
    isVisible: true
  },
  {
    id: 'activacion-conductual',
    name: 'Activación Conductual para la Depresión',
    acronym: 'BA',
    category: 'Terapias Contextuales (3ra Gen)',
    description: 'Tratamiento estructurado y breve que postula que la depresión es resultado de vidas con escaso contacto con fuentes de reforzamiento positivo contingente a la respuesta y predominio de conductas de escape/evitación.',
    empiricalEvidence: 'Metaanálisis demuestran eficacia equivalente y superior a largo plazo frente a antidepresivos (Dimidjian et al., 2006; Cuijpers et al., 2007).',
    clinicalApplications: [
      'Trastorno Depresivo Mayor',
      'Distimia y retraimiento psicomotor',
      'Inercia conductual secundaria a pérdidas o cambios ambientales severos'
    ],
    stepByStepProcedure: [
      '1. Monitorización de línea base: Registro horario de actividades y estados de ánimo.',
      '2. Análisis TRAP (Trigger -> Response -> Avoidance Pattern) y sustitución por TRAC.',
      '3. Programación y graduación de actividades estructuradas alineadas con valores.',
      '4. Descomposición de metas complejas en subtareas operativas con reforzamiento contingente.',
      '5. Prevención de recaídas mediante el mantenimiento de repertorios estables.'
    ],
    keyAuthors: ['Neil S. Jacobson', 'Christopher R. Martell', 'Sona Dimidjian'],
    isVisible: true
  },
  {
    id: 'exposicion-prevencion-respuesta',
    name: 'Exposición con Prevención de Respuesta',
    acronym: 'EPR',
    category: 'Exposición y Desensibilización',
    description: 'Procedimiento de extinción respondiente y aprendizaje inhibitorio en el cual el sujeto se expone de forma gradual a estímulos ansiógenos mientras se previene deliberadamente la conducta de escape o compulsión.',
    empiricalEvidence: 'Tratamiento de primera línea de elección científica para TOC y trastornos de fobia con tasas de remisión clínica superiores al 75% (Abramowitz, 2006).',
    clinicalApplications: [
      'Trastorno Obsesivo-Compulsivo (TOC)',
      'Fobias específicas e intensas',
      'Trastorno de Pánico y Agorafobia'
    ],
    stepByStepProcedure: [
      '1. Psicoeducación rigurosa sobre el modelo de dos factores de Mowrer.',
      '2. Construcción conjunta de la jerarquía de Unidades Subjetivas de Ansiedad (USA 0-100).',
      '3. Exposición en vivo/in sensu con bloqueo total de rituales motores y cognitivos.',
      '4. Prolongación de la exposición hasta la evidencia de violación de expectativas.',
      '5. Generalización a contextos variables para consolidar la inhibición latente.'
    ],
    keyAuthors: ['Edna Foa', 'Jonathan Abramowitz', 'Isaac Marks', 'Michelle Craske'],
    isVisible: true
  },
  {
    id: 'act-defusion-valores',
    name: 'Terapia de Aceptación y Compromiso (ACT)',
    acronym: 'ACT',
    category: 'Terapias Contextuales (3ra Gen)',
    description: 'Intervención fundamentada en la Teoría de Marcos Relacionales (RFT). Su objetivo es incrementar la flexibilidad psicológica mediante defusión cognitiva, aceptación del malestar y acción comprometida con valores.',
    empiricalEvidence: 'Más de 1.000 ensayos clínicos controlados aleatorizados (RCTs) avalados por la ACBS.',
    clinicalApplications: [
      'Dolor crónico y enfermedades somáticas',
      'Ansiedad generalizada y rumiación obsesiva',
      'Adicciones y conductas impulsivas'
    ],
    stepByStepProcedure: [
      '1. Evaluación de la Desesperanza Creativa: examinar la ineficacia del control experiencial.',
      '2. Ejercicios de Defusión Cognitiva para desliteralizar el lenguaje.',
      '3. Práctica de Aceptación Conductual frente a sensaciones aversivas inevitables.',
      '4. Clarificación profunda de valores vitales.',
      '5. Establecimiento de contratos de Acción Comprometida con metas conductuales cuantificables.'
    ],
    keyAuthors: ['Steven C. Hayes', 'Kelly G. Wilson', 'Kirk D. Strosahl'],
    isVisible: true
  },
  {
    id: 'fap-conductual',
    name: 'Psicoterapia Analítico Funcional',
    acronym: 'FAP',
    category: 'Terapias Contextuales (3ra Gen)',
    description: 'Terapia que utiliza la relación interpersonal en sesión como el contexto directo de contingencias operantes naturales. Se identifican Conductas Clínicamente Relevantes Tipo 1, 2 y 3.',
    empiricalEvidence: 'Evidencia en trastornos de personalidad, vínculos de apego evitativo y problemas interpersonales (Kanter et al., 2017).',
    clinicalApplications: [
      'Problemas crónicos de intimidad y comunicación interpersonal',
      'Trastorno de la Personalidad por Evitación o Dependencia',
      'Estilos pasivo-agresivos y aislamiento relacional'
    ],
    stepByStepProcedure: [
      '1. Regla 1: Estar atento a la ocurrencia de CCR en el aquí y el ahora.',
      '2. Regla 2: Evocar CCR en el espacio terapéutico.',
      '3. Regla 3: Reforzar naturalmente las conductas de mejoría (CCR2).',
      '4. Regla 4: Observar los efectos reforzantes o aversivos del terapeuta.',
      '5. Regla 5: Proveer descripciones funcionales para facilitar la generalización.'
    ],
    keyAuthors: ['Robert J. Kohlenberg', 'Mavis Tsai', 'Jonathan W. Kanter'],
    isVisible: true
  },
  {
    id: 'interconductismo-kantor',
    name: 'Análisis de Campo Interconductual',
    acronym: 'Interconductismo',
    category: 'Interconductismo',
    description: 'Marco metateórico y epistemológico formulado por J.R. Kantor y Emilio Ribes. Concibe el fenómeno psicológico como la interconducta organismica-ambiental en un campo integrado.',
    empiricalEvidence: 'Investigación básica y experimental en sustitución referencial y transposición conductual.',
    clinicalApplications: [
      'Comprensión holística y no reduccionista de la historia interconductual',
      'Análisis de factores disposicionales (fisiológicos, contextuales, culturales)',
      'Desmitificación de constructos mentalistas en la práctica diagnóstica'
    ],
    stepByStepProcedure: [
      '1. Mapeo de los elementos del segmento interconductual.',
      '2. Análisis de la Historia Interconductual y evolución de funciones estímulo-respuesta.',
      '3. Identificación de los Factores Disposicionales inmediatos.',
      '4. Determinación del nivel funcional de interacción.',
      '5. Reconfiguración del campo psicológico para promover interacciones efectivas.'
    ],
    keyAuthors: ['J.R. Kantor', 'Emilio Ribes Iñesta'],
    isVisible: true
  }
];

export const THERAPY_RATES: TherapyRate[] = [
  {
    id: 'sesion-individual',
    title: 'Sesión Clínica Individual',
    subtitle: 'Intervención Psicológica Basada en Evidencia',
    priceUsd: 45,
    duration: '50 - 60 minutos',
    targetAudience: 'Adultos y jóvenes que enfrentan ansiedad, depresión, rumiación o dificultades de afrontamiento.',
    badge: 'Más Solicitada',
    isFeatured: true,
    inclusions: [
      'Análisis Funcional pormenorizado de la problemática actual',
      'Aplicación de técnicas de 3ra generación (ACT, BA, FAP)',
      'Formulación de hipótesis conductuales de mantenimiento',
      'Diseño de experimentos y tareas intersesión guiadas',
      'Monitoreo semanal de avances e indicadores objetivos'
    ],
    isVisible: true
  },
  {
    id: 'evaluacion-analisis-funcional',
    title: 'Evaluación y Formulación Funcional',
    subtitle: 'Paquete Diagnóstico Conductual Riguroso',
    priceUsd: 110,
    duration: '3 sesiones completas + Informe',
    targetAudience: 'Personas que requieren un mapa claro y científico de su problemática conductual o segunda opinión clínica.',
    badge: 'Diagnóstico Científico',
    inclusions: [
      'Entrevista clínica conductual estructurada',
      'Línea base e instrumentos psicométricos validados',
      'Diagrama de Contingencias y Análisis Funcional formal (E-R-C)',
      'Informe clínico detallado con recomendaciones empíricas',
      'Sesión de devolución diagnóstica y propuesta terapéutica'
    ],
    isVisible: true
  },
  {
    id: 'terapia-pareja-contextual',
    title: 'Terapia de Pareja Contextual / FAP',
    subtitle: 'Intervención en Contingencias Relacionales',
    priceUsd: 65,
    duration: '75 minutos',
    targetAudience: 'Parejas atrapadas en ciclos coercitivos, evitación comunicacional o discrepancia de valores.',
    inclusions: [
      'Evaluación del repertorio de contingencias interpersonales',
      'Desactivación de trampas de reforzamiento coercitivo mutuo',
      'Entrenamiento en comunicación asertiva y conducta vulnerable (FAP)',
      'Clarificación conjunta de valores de relación y convivencia',
      'Estrategias de resolución de problemas conductuales en el hogar'
    ],
    isVisible: true
  },
  {
    id: 'programa-intensivo-activacion',
    title: 'Programa de Activación Conductual',
    subtitle: 'Intervención Específica para Estados Depresivos',
    priceUsd: 160,
    duration: '4 sesiones mensuales + Seguimiento diario',
    targetAudience: 'Casos de depresión moderada o severa que requieren estructuración y contacto ambiental activo.',
    badge: 'Alta Eficacia',
    inclusions: [
      'Monitoreo intensivo de actividades y registro de estados de ánimo',
      'Planificación graduada de conductas incompatibles con el aislamiento',
      'Seguimiento diario por mensajería clínica entre sesiones',
      'Desarticulación de patrones de rumiación mediante enfoque funcional',
      'Garantía de aplicación exclusiva de protocolos empíricos validados'
    ],
    isVisible: true
  }
];

export const VLOG_ARTICLES: VlogArticle[] = [
  {
    id: 'art-1',
    title: 'Por qué pensar positivo no funciona: El análisis funcional de la evitación experiencial',
    slug: 'pensar-positivo-evitacion-experiencial',
    excerpt: 'La cultura popular insiste en "eliminar los malos pensamientos". Desde la Terapia de Aceptación y Compromiso demostramos por qué la lucha deliberada contra los eventos privados genera mayor sufrimiento y rigidez.',
    content: `En la consulta psicológica con frecuencia recibimos a personas exhaustas tras meses intentando forzar un "pensamiento positivo". Desde el prisma del Conductismo Radical y la Teoría del Marco Relacional (RFT), los pensamientos no son entidades abstractas que causan la conducta desde un plano mentalista, sino respuestas verbales encubiertas sujetas a las mismas leyes de aprendizaje que cualquier movimiento motor.

Cuando una persona experimenta ansiedad y su regla verbal es "no debo sentirme así, debo pensar positivo", el acto mismo de intentar suprimir el pensamiento funciona como un estímulo discriminativo que intensifica la atención sobre la emoción indeseada. Este fenómeno es conocido como Evitación Experiencial: el intento de controlar o modificar la forma o frecuencia de eventos privados (pensamientos, emociones, sensaciones fisiológicas) a expensas de conductas valiosas.

Los experimentos de Daniel Wegner (el clásico "no pienses en un oso blanco") y la extensa literatura de Steven C. Hayes demuestran que el control voluntario sobre pensamientos automáticos es ineficaz a medio y largo plazo. La solución terapéutica conductual no radica en reemplazar pensamientos mediante debate lógico abstracto, sino en cambiar la *función* del estímulo a través de la Defusión Cognitiva: observar el pensamiento como un evento verbal en tránsito sin fundirse con su contenido literal.`,
    authorId: 'user-andres-rojas',
    authorName: 'Andrés Rojas',
    authorFpv: 'FPV 17522',
    authorRole: 'SuperAdmin',
    vlogType: 'psicologo_psicologo',
    category: 'Terapias Contextuales (ACT/DBT)',
    readTimeMinutes: 6,
    status: 'approved',
    tags: ['ACT', 'Defusión Cognitiva', 'Evitación Experiencial', 'RFT', 'Conductismo Radical'],
    references: [
      'Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2011). Acceptance and Commitment Therapy (2nd ed.). Guilford Press.',
      'Wegner, D. M. (1994). Ironic processes of mental control. Psychological Review, 101(1), 34-52.'
    ],
    publishedAt: '2026-09-14'
  },
  {
    id: 'art-2',
    title: 'Activación Conductual vs. "Falta de Motivación": Cómo actúa realmente el reforzamiento',
    slug: 'activacion-conductual-motivacion-reforzamiento',
    excerpt: 'El sentido común asume que para actuar primero hay que sentirse motivado. El análisis de la conducta invierte este axioma: la acción guiada genera el reforzamiento que luego llamamos motivación.',
    content: `El constructo cotidiano de "fuerza de voluntad" o "falta de motivación" es una explicación circular que no aporta valor explicativo al clínico. Decir que alguien no sale de la cama porque "no tiene motivación" y concluir que no tiene motivación porque "no sale de la cama" es un error epistémico elemental.

En el modelo de Activación Conductual desarrollado por Jacobson y Martell, la depresión se conceptualiza como una trampa ambiental:
1. Una pérdida o cambio reduce drásticamente las fuentes habituales de refuerzo positivo.
2. La persona emite conductas de alivio inmediato a corto plazo (quedarse en cama, postergar tareas), reforzadas negativamente por escape.
3. El aislamiento prolongado extingue cualquier oportunidad restante de contacto con consecuencias gratificantes.

La intervención consiste en programar conductas discretas de "afuera hacia adentro": realizar la acción planificada según el valor establecido, aun en presencia de desánimo.`,
    authorId: 'user-andres-rojas',
    authorName: 'Andrés Rojas',
    authorFpv: 'FPV 17522',
    authorRole: 'SuperAdmin',
    vlogType: 'psicologo_psicologo',
    category: 'Análisis de la Conducta',
    readTimeMinutes: 7,
    status: 'approved',
    tags: ['Activación Conductual', 'Depresión', 'Reforzamiento Positivo', 'Operante'],
    references: [
      'Martell, C. R., Dimidjian, S., & Herman-Dunn, R. (2010). Behavioral Activation for Depression. Guilford Press.',
      'Dimidjian, S. et al. (2006). Randomized trial of behavioral activation. JCCP, 74(4), 658-670.'
    ],
    publishedAt: '2026-08-02'
  },
  {
    id: 'art-3',
    title: 'Mi experiencia superando la procrastinación con registro de contingencias',
    slug: 'experiencia-superando-procrastinacion',
    excerpt: 'Testimonio y reflexión de un consultante sobre cómo el control de estímulos y la autovigilancia operante transformaron su rendimiento universitario.',
    content: `Como estudiante siempre creí que mi problema era tener "poca fuerza mental". Tras aprender sobre estímulos discriminativos y reforzadores demorados en consulta clínica, descubrí que mi entorno estaba diseñado para el fracaso. Al modificar los antecedentes y aplicar la regla de Premack, mi conducta cambió en dos semanas sin recurrir a discursos de autoayuda vacíos.`,
    authorId: 'user-valentina-ramos',
    authorName: 'Valentina Ramos',
    authorRole: 'Paciente',
    vlogType: 'psicologo_paciente',
    category: 'Psicología Basada en Evidencia',
    readTimeMinutes: 4,
    status: 'pending_review', // Demonstrating pre-moderation queue!
    tags: ['Paciente', 'Hábitos', 'Control de Estímulos', 'Autocuidado'],
    references: ['Skinner, B.F. (1953). Ciencia y Conducta Humana.'],
    publishedAt: '2026-10-21'
  },
  {
    id: 'art-4',
    title: 'Vivir con Ansiedad Social: Lo que aprendí al exponerme gradualmente',
    slug: 'vivir-con-ansiedad-social-exposicion',
    excerpt: 'Publicación anónima de un consultante sobre el proceso de tolerar el malestar sin recurrir a conductas de seguridad.',
    content: `Durante años usé audífonos en la calle no para escuchar música, sino para evitar que la gente me hablara. En terapia contextual aprendí que eso era una "conducta de seguridad" que mantenía mi miedo. Quitarme un audífono fue mi primer paso. Escribo esto de forma anónima para animar a otros que sienten que la ansiedad los paraliza.`,
    authorId: 'user-valentina-ramos',
    authorName: 'Anónimo',
    authorRole: 'Paciente',
    vlogType: 'psicologo_paciente',
    isAnonymous: true,
    realAuthorName: 'Valentina Ramos',
    realAuthorEmail: 'valentina.ramos@email.com',
    realAuthorId: 'user-valentina-ramos',
    category: 'Psicología Basada en Evidencia',
    readTimeMinutes: 5,
    status: 'approved',
    tags: ['Ansiedad Social', 'Exposición', 'Experiencia Anónima', 'ACT'],
    references: ['Craske, M. G. et al. (2014). Maximizing exposure therapy.'],
    publishedAt: '2026-10-22'
  }
];

export const DEBATE_SOCIEDAD_THREADS: ForumThread[] = [
  {
    id: 'debate-1',
    title: 'Skinner, "Walden Dos" y el diseño de contingencias culturales en la era de los algoritmos',
    content: 'En "Ciencia y Conducta Humana" (1953) y "Walden Dos" (1948), B.F. Skinner planteó que las culturas que no diseñan deliberadamente sus contingencias de supervivencia están condenadas a la inestabilidad. Hoy día, las grandes plataformas digitales han diseñado metacontingencias de reforzamiento intermitente que moldean la polarización y la conducta electoral. ¿Cómo podemos articular una ingeniería conductual ética y emancipatriz frente al diseño de reforzamiento comercial?',
    authorId: 'user-andres-rojas',
    authorName: 'Andrés Rojas',
    authorRole: 'SuperAdmin',
    isVerifiedAuthor: true,
    fpvNumber: '17522',
    category: 'Filosofía Conductista e Ingeniería Cultural',
    epistemologicalTag: 'Conductismo Radical',
    status: 'approved',
    views: 310,
    likes: 42,
    isPinned: true,
    isClosed: false,
    isCensored: false,
    createdAt: '2026-10-01T12:00:00Z',
    replies: [
      {
        id: 'reply-deb-1',
        authorId: 'user-carlos-parra',
        authorName: 'Lic. Carlos Parra',
        authorRole: 'Psicologo',
        isVerifiedAuthor: true,
        fpvNumber: '18401',
        content: 'El problema central reside en quién controla las contingencias de contracontrol (término skinneriano clave). Cuando el control operante está monopolizado por corporaciones sin mecanismos de contracontrol democrático o comunitario, el reforzador natural del bienestar común es sustituido por métricas de permanencia y engagement publicitario.',
        createdAt: '2026-10-01T15:20:00Z',
        likes: 21
      }
    ]
  },
  {
    id: 'debate-2',
    title: 'Análisis Interconductual de las instituciones y normas jurídicas según J.R. Kantor',
    content: 'Kantor definió la conducta cultural como aquella compartida por miembros de un grupo con base en un patrocinio institucional y reglas sancionadas históricamente. ¿En qué medida las instituciones penales fracasan al basar su sistema en el castigo positivo demorado en lugar de reestructurar los factores disposicionales comunitarios?',
    authorId: 'user-mariana-gomez',
    authorName: 'Lic. Mariana Gómez',
    authorRole: 'Moderador',
    isVerifiedAuthor: true,
    fpvNumber: '16890',
    category: 'Interconductismo y Sistemas Sociales',
    epistemologicalTag: 'Interconductismo',
    status: 'approved',
    views: 185,
    likes: 19,
    isPinned: false,
    isClosed: false,
    isCensored: false,
    createdAt: '2026-10-10T18:00:00Z',
    replies: []
  },
  {
    id: 'debate-3',
    title: 'Propuesta de debate: Metacontingencias en la educación básica venezolana',
    content: 'Presento una propuesta para analizar cómo las prácticas macroconductuales en las aulas de primaria refuerzan la sumisión y la pasividad en lugar del pensamiento crítico operativo.',
    authorId: 'user-carlos-parra',
    authorName: 'Lic. Carlos Parra',
    authorRole: 'Psicologo',
    isVerifiedAuthor: true,
    fpvNumber: '18401',
    category: 'Ingeniería Cultural',
    epistemologicalTag: 'Metacontingencias',
    status: 'pending_review', // Demonstrating pre-moderation queue!
    views: 12,
    likes: 2,
    isPinned: false,
    isClosed: false,
    isCensored: false,
    createdAt: '2026-10-22T08:00:00Z',
    replies: []
  }
];

export const INITIAL_MODERATION_LOGS: ModerationLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-10-21T11:20:00Z',
    moderatorName: 'Andrés Rojas',
    moderatorRole: 'SuperAdmin',
    action: 'APPROVE_POST',
    target: 'Artículo Vlog: "Por qué pensar positivo no funciona"',
    reason: 'Validado con rigor epistemológico estricto.'
  },
  {
    id: 'log-2',
    timestamp: '2026-10-20T11:25:00Z',
    moderatorName: 'Lic. Mariana Gómez',
    moderatorRole: 'Moderador',
    action: 'BAN_USER',
    target: 'Roberto Méndez (ID user-roberto-mendez)',
    reason: 'Reincidencia deliberada en spam pseudocientífico tras apercibimiento formal.'
  },
  {
    id: 'log-3',
    timestamp: '2026-10-19T16:40:00Z',
    moderatorName: 'Andrés Rojas',
    moderatorRole: 'SuperAdmin',
    action: 'APPROVE_PSYCHOLOGIST',
    target: 'Lic. Carlos Parra (FPV 18401)',
    reason: 'Verificación de Título a Fondo Negro UCV y credencial activa FPV comprobada exitosamente.'
  }
];

export const INITIAL_BOOKINGS: AppointmentBooking[] = [
  {
    id: 'book-1',
    patientName: 'Valentina Ramos',
    patientEmail: 'valentina.ramos@email.com',
    patientPhone: '+58 412-9901452',
    consultationReason: 'Dificultades de concentración, procrastinación severa y elevada autoexigencia ansiosa.',
    modality: 'Online (Videollamada)',
    preferredSchedule: 'Martes o Jueves por la tarde (3:00 PM a 6:00 PM)',
    serviceId: 'sesion-individual',
    status: 'Confirmada',
    createdAt: '2026-10-16T10:00:00Z',
    psychologistId: 'user-carlos-parra',
    psychologistName: 'Lic. Carlos Parra',
    token: 'PSI-2026-X89',
    paymentStatus: 'PAGADA_Y_CONFIRMADA',
    zoomPasscode: 'PSI2026',
    zoomMeetingUrl: 'https://zoom.us/j/99441752200',
    appliedPromotionId: 'promo-conducta-2026',
    appliedPromotionTitle: 'Plan Especial de Evaluación Clínica Inicial',
    discountUsd: 11.25,
    finalPriceUsd: 33.75,
    hourlyDurationMinutes: 60,
    informedConsentAccepted: true
  },
  {
    id: 'book-2',
    patientName: 'Roberto Méndez',
    patientEmail: 'roberto.mendez@consultante.com',
    patientPhone: '+58 424-1122334',
    consultationReason: 'Fobia a espacios cerrados y crisis de angustia en transporte público.',
    modality: 'Online (Videollamada)',
    preferredSchedule: 'Lunes a las 10:00 AM',
    serviceId: 'sesion-individual',
    status: 'Confirmada',
    createdAt: '2026-10-20T14:30:00Z',
    psychologistId: 'user-mariana-gomez',
    psychologistName: 'Lic. Mariana Gómez',
    token: 'PSI-2026-A44',
    paymentStatus: 'PAGADA_Y_CONFIRMADA',
    zoomPasscode: 'PSI2026',
    zoomMeetingUrl: 'https://zoom.us/j/99441752200',
    hourlyDurationMinutes: 60,
    informedConsentAccepted: true
  }
];

export const CONSULTATION_REASONS_CATEGORIES: import('../types').ConsultationReasonCategory[] = [
  {
    id: 'ansiedad-panico-evitacion',
    title: 'Ansiedad, Ataques de Pánico y Evitación',
    subtitle: 'Crisis de angustia, fobia social, rumiación obsesiva y agorafobia',
    description: 'Episodios de pánico, hipervigilancia, rumiación obsesiva, agorafobia, ansiedad social, fobia específica o sensación constante de pérdida de control.',
    behavioralApproach: 'Terapia de Aceptación y Compromiso (ACT), Desensibilización Sistemática y Exposición con Prevención de Respuesta (EPR).',
    evidenceProtocols: [
      'Exposición con Prevención de Respuesta (EPR)',
      'Terapia de Aceptación y Compromiso (ACT - Defusión)',
      'Desensibilización Sistemática in vivo/virtual',
      'Entrenamiento en Respiración Diafragmática e Interocepción'
    ],
    patientSuffering: 'El consultante experimenta sensaciones viscerales angustiantes (palpitaciones, opresión torácica, mareo, despersonalización) percibidas como una catástrofe inmediata o pérdida total de cordura, acompañadas de hipervigilancia agotadora hacia sus propias respuestas biológicas.',
    observableBehavior: 'Conductas de escape activo (abandonar reuniones, bajarse del transporte), conductas de seguridad (llevar ansiolíticos como amuleto, chequear pulso, buscar confirmación reiterada) y evitación experiencial sistemática que va reduciendo progresivamente su radio de vida.',
    maintainingContext: 'Reforzamiento negativo contingente inmediato: al escapar o evitar la situación fóbica, el alivio transitorio extingue la oportunidad de habituación y confirma cognitivo-verbalmente la regla de que la sensación es intolerable.',
    examples: [
      'Agorafobia y miedo a salir solo/a',
      'Ataques de pánico con hiperventilación',
      'Ansiedad social y temor a la evaluación negativa',
      'Rumiación constante sobre el futuro ("¿Y si pasa algo malo?")',
      'Fobias específicas (médica, sangre, alturas, animales)'
    ],
    recommendedDuration: '50-60 minutos por sesión (Primera sesión: Evaluación y Triaje)',
    iconName: 'Activity'
  },
  {
    id: 'depresion-animo-motivacion',
    title: 'Bajo Estado de Ánimo, Depresión y Falta de Motivación',
    subtitle: 'Tristeza profunda, anhedonia, pérdida de sentido y fatiga',
    description: 'Tristeza profunda, anhedonia, aislamiento social, cansancio emocional crónico, pérdida del sentido de vida y pensamientos de inutilidad.',
    behavioralApproach: 'Activación Conductual (BATD) y reestructuración de contingencias ambientales.',
    evidenceProtocols: [
      'Tratamiento de Activación Conductual para la Depresión (BATD)',
      'Mapeo de Rutinas de Reforzamiento Positivo Contingente',
      'Interrupción de Ciclos de Rumiación Pasiva',
      'Valores y Acciones Comprometidas (ACT)'
    ],
    patientSuffering: 'Pesadez psicofísica profunda, pérdida de la capacidad de experimentar placer (anhedonia), sensación de vacío paralizante, autocrítica corrosiva y la convicción dolorosa de ser una carga para los demás.',
    observableBehavior: 'Permanencia prolongada en cama o sillón, abandono progresivo de hábitos de autocuidado, postergación sistemática de responsabilidades, aislamiento comunicativo y rumiación introspectiva inmóvil durante horas.',
    maintainingContext: 'Quiebre o privación severa de tasas de reforzamiento positivo contingente en el ambiente diario. El retiro social produce alivio a corto plazo (reforzamiento negativo), pero cronifica el empobrecimiento contextual a mediano plazo.',
    examples: [
      'Pérdida total del interés o placer en actividades previas',
      'Aislamiento social y desatención de llamadas/mensajes',
      'Fatiga crónica matutina y dificultad para levantarse',
      'Sentimientos abrumadores de inutilidad o desesperanza',
      'Rumiación depresiva sobre fracasos pasados'
    ],
    recommendedDuration: '50-60 minutos por sesión (Primera sesión: Evaluación y Triaje)',
    iconName: 'CloudRain'
  },
  {
    id: 'regulacion-limite-impulsividad',
    title: 'Regulación Emocional y Flexibilidad (Límite / Impulsividad)',
    subtitle: 'Inestabilidad afectiva, impulsividad, miedo al abandono e ira desmedida',
    description: 'Cambios drásticos de humor, miedo intenso al abandono, conductas impulsivas de riesgo, autolesiones, ira desmedida y dificultad para tolerar el malestar.',
    behavioralApproach: 'Terapia Dialéctica Conductual (DBT) y entrenamiento en habilidades de tolerancia al malestar.',
    evidenceProtocols: [
      'Entrenamiento en Habilidades DBT (Linehan)',
      'Habilidades TIPP (Temperatura, Ejercicio Intenso, Respiración y Relajación)',
      'Tolerancia al Malestar y Mente Sabia',
      'Análisis en Cadena Conductual de Episodios Críticos'
    ],
    patientSuffering: 'Montaña rusa emocional con activaciones neurovegetativas intensas que escalan de 0 a 100 en segundos; dolor psíquico que se siente insoportable y terror visceral a quedarse solo o no ser amado.',
    observableBehavior: 'Reacciones explosivas de ira, gastos o ingestas compulsivas para anestesiar el dolor, amenazas de ruptura relacional precipitadas, conductas autolesivas o de riesgo como intento operante de regular el estado afectivo interno.',
    maintainingContext: 'Ambiente histórico invalidante donde la expresión emocional moderada fue ignorada o castigada, requiriendo respuestas extremas para conseguir respuesta del entorno o escape inmediato del dolor.',
    examples: [
      'Explosiones de cólera seguidas de intensa culpa',
      'Miedo abrumador al rechazo o abandono afectivo',
      'Conductas de riesgo o impulsividad ante el malestar',
      'Dificultad severa para calmarse tras una discusión',
      'Sensación de vacío crónico e inestabilidad en la autoimagen'
    ],
    recommendedDuration: '50-60 minutos por sesión (Primera sesión: Evaluación y Triaje)',
    iconName: 'Flame'
  },
  {
    id: 'relaciones-vinculos-autoestima',
    title: 'Relaciones Interpersonales, Vínculos y Autoestima',
    subtitle: 'Límites asertivos, dependencia afectiva, apego y conflictos de pareja',
    description: 'Dificultad para poner límites, dependencia emocional, patrones de comunicación pasiva/agresiva, aislamiento o conflictos recurrentes en pareja/familia.',
    behavioralApproach: 'Terapia Analítico-Funcional (FAP) e Interconductismo.',
    evidenceProtocols: [
      'Psicoterapia Analítico Funcional (FAP - Conductas Clínicamente Relevantes CCR)',
      'Entrenamiento Asertivo y Habilidades Sociales',
      'Contratos de Reforzamiento Positivo Recíproco',
      'Desactivación de Patrones Coercitivos Interconductuales'
    ],
    patientSuffering: 'Sentimiento de desconexión, soledad acompañada, sensación de no tener valor propio sin la validación externa continua y agotamiento por complacer a otros a expensas de las propias necesidades.',
    observableBehavior: 'Incapacidad de decir "no", silencios punitivos o sarcasmo en discusiones (conductas pasivo-agresivas), hipervigilancia hacia el tono de voz de la pareja, sumisión o demandas coercitivas de atención.',
    maintainingContext: 'Historia interconductual de condicionamiento relacional donde los límites propios eran castigados, reforzándose la conducta de sumisión o de coerción como único repertorio aprendido para mantener el vínculo.',
    examples: [
      'Dificultad extrema para decir "no" por miedo al conflicto',
      'Dependencia emocional y necesidad compulsiva de aprobación',
      'Discusiones de pareja circulares y desgastantes',
      'Aislamiento por timidez interpersonal o sensación de inferioridad',
      'Patrones de comunicación pasivo-agresivos'
    ],
    recommendedDuration: '50-60 minutos por sesión (Primera sesión: Evaluación y Triaje)',
    iconName: 'Users'
  },
  {
    id: 'rendimiento-procrastinacion-estres',
    title: 'Dificultades en el Rendimiento, Procrastinación y Estrés Laboral',
    subtitle: 'Bloqueos académicos, perfeccionismo desadaptativo y Burnout',
    description: 'Parálisis por análisis, sobrecarga cognitiva, síndrome de Burnout, perfeccionismo desadaptativo y postergación sistemática de metas.',
    behavioralApproach: 'Control de estímulos, economía de fichas/refuerzo y diseño de contingencias.',
    evidenceProtocols: [
      'Control de Estímulos y Rediseño Ambiental del Espacio de Trabajo',
      'Economía de Refuerzo Contingente y Tareas en Micro-Pasos',
      'Gestión Conductual del Tiempo y Desensibilización al Perfeccionismo',
      'Desconexión Operante para Prevención de Burnout'
    ],
    patientSuffering: 'Culpa constante, parálisis agotadora ante proyectos cruciales, sensación de impostor, fatiga mental extrema y el peso de saber lo que se debe hacer sin poder iniciar la acción.',
    observableBehavior: 'Revisión obsesiva de detalles sin dar por concluida una entrega, sustitución de tareas prioritarias por tareas de bajo impacto (ordenar carpetas, mirar redes), postergación hasta horas límite bajo alto estrés y jornadas laborales interminables sin descanso reparador.',
    maintainingContext: 'Reforzamiento negativo inmediato al postergar la tarea ansiógena versus reforzamiento demorado e incierto al realizarla; sumado a reglas verbales rígidas ("Debe quedar perfecto o no vale nada").',
    examples: [
      'Procrastinación sistemática en tesis, informes o proyectos laborales',
      'Agotamiento profesional extremo (Burnout) y despersonalización',
      'Perfeccionismo paralizante que impide entregar resultados',
      'Sobrecarga cognitiva e incapacidad de priorizar tareas',
      'Dificultad para desconectar del trabajo durante fines de semana'
    ],
    recommendedDuration: '50-60 minutos por sesión (Primera sesión: Evaluación y Triaje)',
    iconName: 'Target'
  }
];

export const ALPHABETICAL_CLINICAL_REASONS: import('../types').AlphabeticalReasonItem[] = [
  {
    letter: 'A',
    term: 'Agorafobia',
    categoryTitle: 'Ansiedad, Ataques de Pánico y Evitación',
    description: 'Miedo y evitación intensa de lugares públicos, multitudes o situaciones de difícil escape en caso de crisis.',
    clinicalApproach: 'Exposición gradual in vivo con desmantelamiento de conductas de seguridad.',
    tags: ['Ansiedad', 'Pánico', 'Evitación']
  },
  {
    letter: 'A',
    term: 'Ansiedad Social',
    categoryTitle: 'Ansiedad, Ataques de Pánico y Evitación',
    description: 'Terror a la evaluación negativa, escrutinio o juicio de los demás en interacciones sociales o exposiciones.',
    clinicalApproach: 'Exposición con prevención de respuesta (EPR) y entrenamiento en foco atencional externo.',
    tags: ['Fobia Social', 'Límites', 'Juicio']
  },
  {
    letter: 'A',
    term: 'Anhedonia',
    categoryTitle: 'Bajo Estado de Ánimo, Depresión y Falta de Motivación',
    description: 'Incapacidad bioconductual de experimentar placer o satisfacción en actividades previamente reforzantes.',
    clinicalApproach: 'Activación Conductual Estructurada (BATD) y re-conexión con contingencias naturales.',
    tags: ['Depresión', 'Ánimo', 'Refuerzo']
  },
  {
    letter: 'A',
    term: 'Ataques de Pánico',
    categoryTitle: 'Ansiedad, Ataques de Pánico y Evitación',
    description: 'Olas súbitas de angustia fisiológica intensa con taquicardia, sensación de asfixia y miedo inminente a morir o volverse loco.',
    clinicalApproach: 'Exposición interoceptiva, normalización autonómica y reestructuración de contingencias.',
    tags: ['Pánico', 'Urgencia', 'Interocepción']
  },
  {
    letter: 'A',
    term: 'Aislamiento Social',
    categoryTitle: 'Bajo Estado de Ánimo, Depresión y Falta de Motivación',
    description: 'Retracción sistemática de redes interpersonales y espacios comunitarios con disminución de estimulación ambiental.',
    clinicalApproach: 'Modelado participativo y aproximaciones sucesivas a interacciones de valor.',
    tags: ['Soledad', 'Depresión', 'Vínculos']
  },
  {
    letter: 'B',
    term: 'Burnout Laboral',
    categoryTitle: 'Dificultades en el Rendimiento, Procrastinación y Estrés Laboral',
    description: 'Agotamiento psicofísico crónico derivado de demandas laborales prolongadas, cinismo profesional y sensación de ineficacia.',
    clinicalApproach: 'Desconexión operante programada, rediseño de contingencias laborales y autocuidado conductual.',
    tags: ['Estrés', 'Trabajo', 'Fatiga']
  },
  {
    letter: 'B',
    term: 'Bajo Estado de Ánimo',
    categoryTitle: 'Bajo Estado de Ánimo, Depresión y Falta de Motivación',
    description: 'Sentimientos continuos de desgano, tristeza persistente y baja energía para el repertorio diario.',
    clinicalApproach: 'Programación de actividades de dominio y agrado (BATD).',
    tags: ['Depresión', 'Energía', 'Conducta']
  },
  {
    letter: 'B',
    term: 'Bloqueo Creativo o Académico',
    categoryTitle: 'Dificultades en el Rendimiento, Procrastinación y Estrés Laboral',
    description: 'Parálisis conductual frente a entregas académicas, tesis o proyectos intelectuales de alta envergadura.',
    clinicalApproach: 'Descomposición operante en micro-pasos y control estricto de estímulos antecedentes.',
    tags: ['Procrastinación', 'Estudio', 'Metas']
  },
  {
    letter: 'C',
    term: 'Crisis de Pareja',
    categoryTitle: 'Relaciones Interpersonales, Vínculos y Autoestima',
    description: 'Ciclos de interacción aversiva recíproca, escaladas de conflicto verbal o desconexión emocional progresiva.',
    clinicalApproach: 'Terapia Integral de Pareja Conductual (IBCT) y Psicoterapia Analítico-Funcional (FAP).',
    tags: ['Pareja', 'Comunicación', 'Afecto']
  },
  {
    letter: 'C',
    term: 'Compulsiones y Rituales',
    categoryTitle: 'Ansiedad, Ataques de Pánico y Evitación',
    description: 'Actos repetitivos motores o mentales ejecutados como respuesta obligada a una obsesión para reducir el malestar.',
    clinicalApproach: 'Exposición con Prevención de Respuesta (EPR) estricta bajo protocolo Gold Standard.',
    tags: ['TOC', 'Obsesiones', 'EPR']
  },
  {
    letter: 'C',
    term: 'Cansancio Emocional Crónico',
    categoryTitle: 'Bajo Estado de Ánimo, Depresión y Falta de Motivación',
    description: 'Sobrecarga afectiva continuada que inhabilita los recursos de afrontamiento del consultante.',
    clinicalApproach: 'Aceptación y Defusión Contextual (ACT) y balance operante de costos de respuesta.',
    tags: ['Agotamiento', 'Salud', 'Ánimo']
  },
  {
    letter: 'D',
    term: 'Duelo Complicado',
    categoryTitle: 'Bajo Estado de Ánimo, Depresión y Falta de Motivación',
    description: 'Dificultad adaptativa prolongada ante una pérdida significativa con evitación de recuerdos o anhelo paralizante.',
    clinicalApproach: 'Exposición narrativa conductual y re-anclaje en contingencias de vida con sentido.',
    tags: ['Pérdida', 'Duelo', 'Aceptación']
  },
  {
    letter: 'D',
    term: 'Dependencia Emocional',
    categoryTitle: 'Relaciones Interpersonales, Vínculos y Autoestima',
    description: 'Subordinación de las propias necesidades, valores y decisiones a la presencia y aprobación constante del otro.',
    clinicalApproach: 'Desarrollo de repertorios autónomos, asertividad y fortalecimiento del Yo como Contexto.',
    tags: ['Vínculos', 'Límites', 'Apego']
  },
  {
    letter: 'D',
    term: 'Desregulación Emocional Severa',
    categoryTitle: 'Regulación Emocional y Flexibilidad (Límite / Impulsividad)',
    description: 'Dificultad extrema para modular estados afectivos intensos una vez disparada la respuesta emocional.',
    clinicalApproach: 'Protocolo de Regulación Emocional y Tolerancia al Malestar DBT.',
    tags: ['DBT', 'Impulso', 'Emociones']
  },
  {
    letter: 'E',
    term: 'Evitación Experiencial',
    categoryTitle: 'Ansiedad, Ataques de Pánico y Evitación',
    description: 'Disposición inflexible a no tolerar pensamientos, emociones o recuerdos difíciles, alterando la propia vida para no sentirlos.',
    clinicalApproach: 'Terapia de Aceptación y Compromiso (ACT - Aceptación y Apertura).',
    tags: ['ACT', 'Evitación', 'Flexibilidad']
  },
  {
    letter: 'E',
    term: 'Estrés Laboral Agudo',
    categoryTitle: 'Dificultades en el Rendimiento, Procrastinación y Estrés Laboral',
    description: 'Hiperactivación simpática constante debida a sobrecarga de demandas laborales y plazos rígidos.',
    clinicalApproach: 'Biofeedback conductual, reestructuración ambiental y modulación fisiológica.',
    tags: ['Trabajo', 'Estrés', 'Salud']
  },
  {
    letter: 'F',
    term: 'Fobia Específica',
    categoryTitle: 'Ansiedad, Ataques de Pánico y Evitación',
    description: 'Miedo irracional y desmedido hacia un estímulo particular (vuelos, sangre, animales, procedimientos médicos).',
    clinicalApproach: 'Jerarquía de Desensibilización Sistemática in vivo con moldeamiento de aproximaciones.',
    tags: ['Fobia', 'Miedo', 'Exposición']
  },
  {
    letter: 'H',
    term: 'Hipervigilancia e Hipocondría',
    categoryTitle: 'Ansiedad, Ataques de Pánico y Evitación',
    description: 'Chequeo constante de síntomas corporales con interpretación catastrófica de sensaciones físicas benignas.',
    clinicalApproach: 'EPR sobre conductas de chequeo y búsqueda de reaseguración médica.',
    tags: ['Salud', 'Chequeo', 'Ansiedad']
  },
  {
    letter: 'I',
    term: 'Impulsividad de Riesgo',
    categoryTitle: 'Regulación Emocional y Flexibilidad (Límite / Impulsividad)',
    description: 'Acciones inmediatas sin deliberación para aliviar tensión (compras, atracones, conducción temeraria, confrontación).',
    clinicalApproach: 'Pausa conductual TIPP y análisis funcional de antecedentes y consecuencias a corto vs largo plazo.',
    tags: ['Impulso', 'Riesgo', 'DBT']
  },
  {
    letter: 'I',
    term: 'Insomnio y Desajuste del Sueño',
    categoryTitle: 'Dificultades en el Rendimiento, Procrastinación y Estrés Laboral',
    description: 'Dificultades de conciliación o mantenimiento del sueño asociadas a activación autonómica y rumiación nocturna.',
    clinicalApproach: 'Terapia Cognitivo-Conductual para el Insomnio (CBT-I) y estricto control de estímulos en cama.',
    tags: ['Sueño', 'Descanso', 'Hábitos']
  },
  {
    letter: 'L',
    term: 'Límites Personales Difusos',
    categoryTitle: 'Relaciones Interpersonales, Vínculos y Autoestima',
    description: 'Incapacidad de comunicar negativas o defender el espacio personal por temor a generar descontento o ruptura.',
    clinicalApproach: 'Entrenamiento en Habilidades DEAR MAN (DBT) y discriminación de contingencias sociales.',
    tags: ['Asertividad', 'Límites', 'Familia']
  },
  {
    letter: 'P',
    term: 'Procrastinación Crónica',
    categoryTitle: 'Dificultades en el Rendimiento, Procrastinación y Estrés Laboral',
    description: 'Postergación recurrente de tareas relevantes sustituidas por actividades de bajo esfuerzo y gratificación inmediata.',
    clinicalApproach: 'Economía de fichas, diseño de contingencias y desmantelamiento de reglas perfeccionistas.',
    tags: ['Procrastinación', 'Metas', 'Hábitos']
  },
  {
    letter: 'P',
    term: 'Perfeccionismo Desadaptativo',
    categoryTitle: 'Dificultades en el Rendimiento, Procrastinación y Estrés Laboral',
    description: 'Estándares implacables autoimpuestos donde cualquier falla mínima es clasificada como un fracaso total de la persona.',
    clinicalApproach: 'Experimentos conductuales de error programado y defusión cognitiva.',
    tags: ['Autoexigencia', 'Control', 'Metas']
  },
  {
    letter: 'R',
    term: 'Rumiación Obsesiva',
    categoryTitle: 'Ansiedad, Ataques de Pánico y Evitación',
    description: 'Bucles mentales continuos de preguntas circulares ("¿Por qué me pasa esto?") que incrementan el malestar.',
    clinicalApproach: 'Entrenamiento en conciencia plena operante y defusión de la fusión cognitiva verbal.',
    tags: ['Rumiación', 'Mente', 'Pensamientos']
  },
  {
    letter: 'T',
    term: 'Trauma y Recuerdos Intrusivos',
    categoryTitle: 'Ansiedad, Ataques de Pánico y Evitación',
    description: 'Re-experimentación angustiante de eventos aversivos pasados con sobresalto autonómico y evitación de detonantes.',
    clinicalApproach: 'Terapia de Procesamiento Cognitivo Conductual y Exposición Prolongada.',
    tags: ['Trauma', 'TEPT', 'Memorias']
  }
];

