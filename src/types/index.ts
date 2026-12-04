/** Lo único que necesita el logo (el resto de tipos era del prototipo de AI Studio y no se usaba). */
export interface SiteBrandConfig {
  siteTitle: string;
  headerSubtitle: string;
  logoType: 'official_svg' | 'custom_url' | 'compact_badge';
  customLogoUrl?: string;
}
