export type ThemePresetId = 'aurora' | 'coral' | 'ultraviolet' | 'emerald';

export interface ThemePreset {
  id: ThemePresetId;
  name: string;
  tagline: string;
  primaryOklch: string;
  secondaryOklch: string;
  tertiaryOklch: string;
  onPrimaryOklch: string;
  threePrimaryHex: string;
  threeSecondaryHex: string;
  threeTertiaryHex: string;
  swatchGradient: string;
}

export type LinkCategory = 'all' | 'social' | 'projects' | 'credentials';

export type LinkIconKey =
  | 'linkedin'
  | 'github'
  | 'tryhackme'
  | 'medium'
  | 'globe'
  | 'whatsapp'
  | 'mail'
  | 'file-text'
  | 'shield';

export interface DirectLinkItem {
  id: string;
  title: string;
  subtitle: string;
  displayUrl: string;
  url: string;
  category: 'social' | 'credentials';
  badge?: string;
  iconKey: LinkIconKey;
  accentOklch: string;
  featured?: boolean;
  download?: boolean;
}

export interface PortfolioProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  posterUrl: string;
  videoUrl: string;
  liveUrl: string;
  liveLabel: string;
  githubUrl?: string;
  accentOklch: string;
}

export interface ProfileData {
  name: string;
  alternateName: string;
  handle: string;
  jobTitle: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  whatsappUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  resumeUrl: string;
  avatarUrl: string;
  bioPageUrl: string;
  highlights: string[];
}
