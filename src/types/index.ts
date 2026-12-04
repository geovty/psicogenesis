export type UserRole = 'SuperAdmin' | 'Moderador' | 'Psicologo' | 'Paciente' | 'Invitado';

export type RateApprovalStatus = 'approved' | 'pending' | 'rejected';

export interface ProblemRate {
  id?: string;
  disorder: string;
  priceUsd: number;
  clinicalFocus?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  fpvNumber?: string;
  isVerified?: boolean;
  isBanned?: boolean;
  banReason?: string;
  avatarUrl?: string;
  titleDocumentUrl?: string;
  titleDocumentName?: string;
  clinicalExperience?: string;
  disordersAddressed?: string[];
  behavioralTechniques?: string[];
  bio?: string;
  city?: string;
  consultationModality?: string;
  createdAt: string;

  // Professional rates & approval flow
  sessionRateUsd?: number;
  problemRates?: ProblemRate[];
  rateApprovalStatus?: RateApprovalStatus;
  pendingProposedRateUsd?: number;
  pendingProblemRates?: ProblemRate[];
  rateNote?: string;
  rateUpdatedAt?: string;

  // Availability & customizable schedule
  availabilityStatus?: 'disponible' | 'no_disponible';
  scheduleHours?: string;

  // Pending profile edits submitted by psychologist for admi review
  pendingProfileEdits?: {
    bio?: string;
    avatarUrl?: string;
    city?: string;
    phone?: string;
    clinicalExperience?: string;
    disordersAddressed?: string[];
    behavioralTechniques?: string[];
    submittedAt: string;
  };
}

export interface PatientContactLead {
  id: string;
  fullName: string;
  age: number;
  idCard: string; // Cédula de Identidad
  phone: string;
  dsmDisorderCategory?: string; // DSM-5-TR category or specific disorder
  customDisorderReason?: string; // When "Otro motivo" is selected
  consultationReason: string; // Max 500 chars
  targetPsychologistId: string;
  targetPsychologistName: string;
  targetPsychologistFpv?: string;
  status: 'No Leído' | 'En Revisión' | 'Contactado' | 'Archivado';
  createdAt: string;
  notes?: string;
}

export interface BehavioralTechnique {
  id: string;
  name: string;
  acronym?: string;
  category: 'Análisis Funcional' | 'Terapias Contextuales (3ra Gen)' | 'Condicionamiento Operante' | 'Exposición y Desensibilización' | 'Interconductismo';
  description: string;
  empiricalEvidence: string;
  clinicalApplications: string[];
  stepByStepProcedure: string[];
  keyAuthors: string[];
  isVisible?: boolean;
  imageUrl?: string;
  textSize?: 'sm' | 'md' | 'lg';
}

export interface TherapyRate {
  id: string;
  title: string;
  subtitle: string;
  priceUsd: number;
  duration: string;
  targetAudience: string;
  badge?: string;
  isFeatured?: boolean;
  inclusions: string[];
  isVisible?: boolean;
}

export interface ForumReply {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  isVerifiedAuthor?: boolean;
  fpvNumber?: string;
  content: string;
  createdAt: string;
  isCensored?: boolean;
  likes?: number;
  isAnonymous?: boolean;
  realAuthorName?: string;
  parentId?: string; // For Reddit-style nested threading
  status?: 'approved' | 'pending_review' | 'rejected';
  targetType?: 'vlog' | 'debate';
  targetId?: string;
  targetTitle?: string;
}

export type PostStatus = 'approved' | 'pending_review' | 'rejected';

export interface ForumThread {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  isVerifiedAuthor?: boolean;
  fpvNumber?: string;
  category: string;
  epistemologicalTag?: string;
  status: PostStatus;
  views: number;
  likes: number;
  isPinned?: boolean;
  isClosed: boolean;
  isCensored: boolean;
  createdAt: string;
  replies: ForumReply[];
  tags?: string[];
  isAnonymous?: boolean;
  realAuthorName?: string;
  realAuthorEmail?: string;
  realAuthorId?: string;
  imageUrl?: string; // Image support
}

export type VlogDivision = 'psicologo_psicologo' | 'psicologo_paciente';

export interface VlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  authorId: string;
  authorName: string;
  authorFpv?: string;
  authorRole: UserRole;
  vlogType: VlogDivision;
  category: 'Análisis de la Conducta' | 'Terapias Contextuales (ACT/DBT)' | 'Interconductismo' | 'Psicología Basada en Evidencia';
  readTimeMinutes: number;
  status: PostStatus;
  tags: string[];
  references: string[];
  publishedAt: string;
  isAnonymous?: boolean;
  realAuthorName?: string;
  realAuthorEmail?: string;
  realAuthorId?: string;
  imageUrl?: string; // Image support
  comments?: ForumReply[]; // Reddit-like comment thread
}

export interface ModerationLog {
  id: string;
  timestamp: string;
  moderatorName: string;
  moderatorRole: UserRole;
  action:
    | 'BAN_USER'
    | 'UNBAN_USER'
    | 'CENSOR_POST'
    | 'UNCENSOR_POST'
    | 'APPROVE_POST'
    | 'REJECT_POST'
    | 'PIN_THREAD'
    | 'CLOSE_THREAD'
    | 'APPROVE_PSYCHOLOGIST'
    | 'REJECT_PSYCHOLOGIST'
    | 'UPDATE_ROLE'
    | 'UPDATE_CMS'
    | 'APPROVE_RATE'
    | 'REJECT_RATE'
    | 'UPDATE_AVAILABILITY'
    | 'UPDATE_SCHEDULE';
  target: string;
  reason: string;
}

export interface AppointmentBooking {
  id: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  consultationReason: string;
  modality: 'Online (Videollamada)' | 'Presencial (Caracas / Consultorio)';
  preferredSchedule: string;
  serviceId: string;
  status: 'Pendiente' | 'Confirmada' | 'Realizada' | 'Cancelada';
  createdAt: string;
  psychologistId?: string;
  psychologistName?: string;
  rescheduleRequested?: boolean;
  rescheduleOfferedSlots?: string;
  rescheduledAt?: string;

  // Zoom Virtual Room Token Access & Payment Validation
  token?: string; // Format PSI-2026-X89
  zoomAccessToken?: string; // Alias for token
  paymentStatus?: 'PENDIENTE' | 'PENDIENTE_DE_PAGO' | 'PAGADA_Y_CONFIRMADA';
  zoomPasscode?: string;
  zoomMeetingUrl?: string;

  // Promotions & Duration
  appliedPromotionId?: string;
  appliedPromotionTitle?: string;
  discountUsd?: number;
  finalPriceUsd?: number;
  hourlyDurationMinutes?: 60 | 90 | 120;
  informedConsentAccepted?: boolean;

  // Patient-initiated reschedule request
  rescheduleRequestedByPatient?: boolean;
  rescheduleReason?: string;
  reschedulePreferredSchedule?: string;
  rescheduleNotifiedRoles?: Array<'admi' | 'moderador' | 'psicologo'>;
}

export interface ConsultationReasonCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  behavioralApproach: string;
  evidenceProtocols: string[];
  patientSuffering: string;
  observableBehavior: string;
  maintainingContext: string;
  examples: string[];
  recommendedDuration: string;
  iconName: string;
}

export interface AlphabeticalReasonItem {
  letter: string;
  term: string;
  categoryTitle: string;
  description: string;
  clinicalApproach: string;
  tags: string[];
}

export interface PromotionConfig {
  id: string;
  title: string;
  description: string;
  discountPercent: number;
  originalPriceUsd: number;
  discountedPriceUsd: number;
  flyerUrl: string;
  totalSlots: number;
  remainingSlots: number;
  maxUsagePerPatient: number;
  maxMonthlySlots: number;
  isActive: boolean;
  isVisible?: boolean; // Controls visibility of the special plan section
  code: string;
  badgeText: string;
}

export interface PaymentMethodConfig {
  id: string;
  name: string;
  type: 'national' | 'international';
  category: 'Pago Móvil' | 'Transferencia Bancaria' | 'Zelle' | 'PayPal' | 'Zinli' | 'Binance Pay' | 'Facebank';
  instructions: string;
  bankName?: string;
  accountNumber?: string;
  idCardOrRif?: string;
  phone?: string;
  email?: string;
  walletAddress?: string;
  qrCodeUrl?: string;
  isActive: boolean;
}

export interface HourlyRateConfig {
  isHourlyCalculatorEnabled: boolean;
  isVisible?: boolean; // Controls whether hourly calculator is visible across views and booking modal
  basePrice1Hour?: number; // 100%
  price1_5Hour?: number; // +50%
  price2Hours?: number; // +100%
  pricePerMinute?: number;
  baseSessionMinutes?: number;
  surchargeOneAndHalfHourPercent?: number;
  surchargeTwoHoursPercent?: number;
  allowCustomMinuteCalculation?: boolean;
  label1Hour?: string; // Default: '1 Hora (60m)'
  label1_5Hour?: string; // Default: '1.5 Horas (+50%)'
  label2Hours?: string; // Default: '2 Horas (2x)'
}

export type RateDisplayMode = 'stats' | 'general'; // 'stats' = promedio, mediana, moda; 'general' = solo tarifa general (= promedio)

export interface EmergencyCrisisHotline {
  country: string;
  flag?: string;
  serviceName?: string;
  orgName?: string;
  phone?: string;
  number?: string;
  hours?: string;
  isTollFree?: boolean;
}

export interface EmergencyCrisisConfig {
  isEmergencyBannerVisible: boolean;
  warningNotice?: string;
  bannerText?: string;
  hotlines?: EmergencyCrisisHotline[];
  crisisHotlines?: EmergencyCrisisHotline[] | Array<{ country: string; number: string; orgName: string }>;
  hotlinesModalTitle?: string;
}

export interface VirtualRoomConfig {
  isVirtualRoomEnabled: boolean;
  isVirtualRoomVisible?: boolean; // Controls visibility in header navigation / menus
  defaultZoomPasscode?: string;
  defaultZoomMeetingUrl?: string;
  zoomPasscode?: string;
  defaultMeetingUrl?: string;
  maintenanceNotice: string;
  hostDisplayName?: string;
}

export interface FloatingDraggableMedia {
  id: string;
  url: string;
  title: string;
  x: number; // in pixels or percentage
  y: number;
  width: number;
  height: number;
  isVisible: boolean;
}

export interface HeroMediaAboveHeadline {
  type: 'image' | 'video' | 'none';
  url: string;
  title?: string;
  caption?: string;
  enabled?: boolean;
  heightPx?: number;
  aspectRatio?: '16/9' | '21/9' | 'auto';
  autoPlay?: boolean;
}

export interface SimulatedEmail {
  id: string;
  toEmail: string;
  toName: string;
  fromName: string;
  subject: string;
  body: string;
  availableSlotsText: string;
  appointmentId: string;
  date: string;
  isRead: boolean;
}

export interface HomeHeroCard {
  id: string;
  title: string;
  description: string;
  iconName?: string;
  linkSection: string;
  textSize?: 'sm' | 'md' | 'lg';
}

export interface HomeCmsConfig {
  heroBadge: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImageUrl: string;
  heroTextSize?: 'sm' | 'md' | 'lg';
  featuresHeadline: string;
  featuresSubheadline: string;
  featuresCards: HomeHeroCard[];
  quoteText: string;
  quoteAuthor: string;
}

export interface ComunidadCmsConfig {
  title: string;
  subtitle: string;
  headerImageUrl?: string;
  cardSize: 'pequeño' | 'mediano' | 'grande';
  textSize?: 'sm' | 'md' | 'lg';
  showDirectBookingButton: boolean;
}

export interface BookingFlowCmsConfig {
  title: string;
  subtitle: string;
  disclaimerText: string;
  allowPresencial: boolean;
  allowOnline: boolean;
  requireIdCard: boolean;
  requirePhone: boolean;
  requireDsmCategory: boolean;

  // Customizable modal labels and first session structure
  serviceModalLabel?: string; // Default: 'MODALIDAD O SERVICIO *'
  durationModalLabel?: string; // Default: 'DURACIÓN DE LA SESIÓN *'
  durationSubtitle?: string; // Default: '(1h base / 1.5h / 2h)'
  duration1HourLabel?: string; // Default: '1 Hora (60m)'
  duration1_5HourLabel?: string; // Default: '1.5 Horas (+50%)'
  duration2HourLabel?: string; // Default: '2 Horas (2x)'
  ratesBreakdownTitle?: string; // Default: 'DESGLOSE DE TARIFAS Y PRIMERA SESIÓN: $45 USD'
  ratesBreakdownSubtitle?: string; // Default: 'Duración de 50-60 minutos estándar por bloque clínico.'
  firstSessionStructureTitle?: string; // Default: 'Estructura de la Primera Sesión (Evaluación + Triaje):'
  firstSessionPoints?: string[]; // Array of points
}

export interface RegistrationCmsConfig {
  psychologistWelcomeText: string;
  patientWelcomeText: string;
  requireFpvVerification: boolean;
  requireTitleUpload: boolean;
  requireProfilePhoto: boolean;
}

export interface DashboardWidget {
  id: string;
  title: string;
  componentKey:
    | 'moderator_powers'
    | 'profile_approvals'
    | 'mis_tarifas_toggle'
    | 'cms_inicio'
    | 'cms_tecnicas'
    | 'cms_aliados'
    | 'cms_booking'
    | 'cms_registro'
    | 'rate_stats'
    | 'users_overview'
    | 'virtual_room'
    | 'promotions_cms'
    | 'payment_methods'
    | 'hourly_calculator'
    | 'comments_moderation'
    | 'crisis_config'
    | 'floating_media'
    | 'footer_cms';
  colSpan: 1 | 2 | 3;
  order: number;
  isVisible: boolean;
  description?: string;
}

export interface RateStatistic {
  disorderId: string;
  disorderName: string;
  clinicalFocus: string;
  mean: number;
  median: number;
  mode: number;
  count: number;
  min: number;
  max: number;
  sampleRates: number[];
}

export interface NavMenuItem {
  id: string;
  label: string;
  isVisible: boolean;
  isCustom?: boolean;
}

export interface PostingPermissions {
  vlogPsychOnly: UserRole[];
  vlogCommunity: UserRole[];
  debateSociedad: UserRole[];
}

export interface StatsVisibility {
  isStatsImpactSectionVisible?: boolean;
  showMean: boolean;
  showMedian: boolean;
  showMode: boolean;
}

export interface FooterSectionLink {
  id: string;
  label: string;
  targetSection: string;
  isVisible: boolean;
  textColor?: string;
  hoverColor?: string;
  iconOrImageUrl?: string;
}

export interface FooterConfig {
  manifestoText: string;
  rigorCommitmentText: string;
  contactEmail: string;
  contactPhone: string;
  locationText: string;
  customNotice?: string;
  showSectionsBlock?: boolean;
  sectionsTitle?: string;
  sectionsTitleColor?: string;
  sectionLinks?: FooterSectionLink[];
}

export interface SiteBrandConfig {
  siteTitle: string;
  headerSubtitle: string;
  logoType: 'official_svg' | 'custom_url' | 'compact_badge';
  customLogoUrl?: string;
  andresMissionStatement: string;
  andresPhotoUrl: string;
  maxSessionRateLimitUsd: number;
  andresSessionRateUsd: number;
  andresProblemRates: ProblemRate[];
  navMenuItems: NavMenuItem[];
  postingPermissions: PostingPermissions;
  statsVisibility: StatsVisibility;
  footerConfig: FooterConfig;
  homeCmsConfig?: HomeCmsConfig;
  comunidadCmsConfig?: ComunidadCmsConfig;
  bookingFlowCmsConfig?: BookingFlowCmsConfig;
  registrationCmsConfig?: RegistrationCmsConfig;
  dashboardWidgets?: DashboardWidget[];

  // New Global Settings requested
  allowRescheduling: boolean;
  rateDisplayMode: RateDisplayMode;
  promotionConfig: PromotionConfig;
  paymentMethods: PaymentMethodConfig[];
  hourlyRateConfig: HourlyRateConfig;
  emergencyCrisisConfig: EmergencyCrisisConfig;
  virtualRoomConfig: VirtualRoomConfig;
  heroMediaAboveHeadline?: HeroMediaAboveHeadline;
  floatingStickers?: FloatingDraggableMedia[];
  whatsAppCustomUrl?: string; // Direct configurable WhatsApp link
  technicalSupportTickets?: TechnicalSupportTicket[];
}

export interface TechnicalSupportTicket {
  id: string;
  title: string;
  summary: string;
  createdAt: string;
  userEmail?: string;
  userName?: string;
  status: 'Abierto' | 'En revisión' | 'Resuelto';
}

