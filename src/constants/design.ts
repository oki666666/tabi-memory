// src/constants/design.ts

export const Colors = {
  // Brand
  primary:       '#3D8A5A',
  primaryShadow: '#3D8A5A40',

  // Background
  bgBase:        '#F5F4F1',
  bgCard:        '#FFFFFF',
  bgInput:       '#EDECEA',
  bgStepInactive:'#EDECEA',

  // Border
  border:        '#E5E4E1',

  // Text
  textPrimary:   '#1A1918',
  textSecondary: '#9C9B99',
  textMuted:     '#6D6C6A',

  // Accent
  accentGold:    '#D4A64A',
  accentOrange:  '#D89575',

  // Overlay
  overlayDark:   '#000000AA',
  overlayLight:  '#00000020',

  // Utility
  white:         '#FFFFFF',
  black:         '#000000',
  scrimDark:     'rgba(0,0,0,0.55)',
  scrimBtn:      'rgba(0,0,0,0.4)',
  scrimWhite:    'rgba(255,255,255,0.2)',
  borderWhite:   'rgba(255,255,255,0.4)',
} as const;

export const Typography = {
  displayFont: 'Outfit',
  monoFont:    'Inter',

  title:    28,
  heading:  18,
  body:     15,
  caption:  14,
  small:    12,

  bold:     '600' as const,
  regular:  '400' as const,
  medium:   '500' as const,
} as const;

export const Spacing = {
  xs:  4,
  sm:  8,
  md:  12,
  lg:  16,
  xl:  20,
  xxl: 24,
  xxxl:32,
} as const;

export const Radius = {
  sm:   12,
  md:   16,
  lg:   20,
  pill: 100,
} as const;

export const Shadow = {
  card: {
    shadowColor:   '#1A1918',
    shadowOffset:  { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius:  12,
    elevation:     3,
  },
  fab: {
    shadowColor:   '#3D8A5A',
    shadowOffset:  { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius:  16,
    elevation:     8,
  },
} as const;

export const TAB_BAR_HEIGHT = 86;
