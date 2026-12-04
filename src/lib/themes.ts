import { ThemePreset, ThemePresetId } from './types';

export const THEME_PRESETS: Record<ThemePresetId, ThemePreset> = {
  aurora: {
    id: 'aurora',
    name: 'Cyber Aurora',
    tagline: 'Cyan × Violet × Mint',
    primaryOklch: 'oklch(0.80 0.17 192)',
    secondaryOklch: 'oklch(0.70 0.24 292)',
    tertiaryOklch: 'oklch(0.84 0.19 156)',
    onPrimaryOklch: 'oklch(0.14 0.03 210)',
    threePrimaryHex: '#1fe8d8',
    threeSecondaryHex: '#9d5cff',
    threeTertiaryHex: '#3ef29c',
    swatchGradient:
      'linear-gradient(135deg, oklch(0.80 0.17 192), oklch(0.70 0.24 292))',
  },
  coral: {
    id: 'coral',
    name: 'Electric Coral',
    tagline: 'Coral × Magenta × Gold',
    primaryOklch: 'oklch(0.76 0.21 26)',
    secondaryOklch: 'oklch(0.69 0.25 352)',
    tertiaryOklch: 'oklch(0.86 0.17 85)',
    onPrimaryOklch: 'oklch(0.15 0.03 20)',
    threePrimaryHex: '#ff6f52',
    threeSecondaryHex: '#ff3b9a',
    threeTertiaryHex: '#ffd447',
    swatchGradient:
      'linear-gradient(135deg, oklch(0.76 0.21 26), oklch(0.69 0.25 352))',
  },
  ultraviolet: {
    id: 'ultraviolet',
    name: 'Ultraviolet Prism',
    tagline: 'Violet × Plasma × Ice',
    primaryOklch: 'oklch(0.72 0.24 286)',
    secondaryOklch: 'oklch(0.74 0.24 334)',
    tertiaryOklch: 'oklch(0.81 0.15 228)',
    onPrimaryOklch: 'oklch(0.14 0.03 285)',
    threePrimaryHex: '#a76bff',
    threeSecondaryHex: '#ff52be',
    threeTertiaryHex: '#59d2ff',
    swatchGradient:
      'linear-gradient(135deg, oklch(0.72 0.24 286), oklch(0.74 0.24 334))',
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Pulse',
    tagline: 'Jade × Teal × Lime',
    primaryOklch: 'oklch(0.82 0.20 158)',
    secondaryOklch: 'oklch(0.74 0.16 196)',
    tertiaryOklch: 'oklch(0.88 0.21 128)',
    onPrimaryOklch: 'oklch(0.14 0.03 160)',
    threePrimaryHex: '#2af598',
    threeSecondaryHex: '#08b3e5',
    threeTertiaryHex: '#b4ff39',
    swatchGradient:
      'linear-gradient(135deg, oklch(0.82 0.20 158), oklch(0.88 0.21 128))',
  },
};

export const THEME_LIST = Object.values(THEME_PRESETS);
