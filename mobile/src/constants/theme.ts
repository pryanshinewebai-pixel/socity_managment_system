
export const Colors = {
  blue: {
    50: '#ecf3ff',
    100: '#dde9ff',
    200: '#c2d6ff',
    300: '#9cbaff',
    400: '#7593ff',
    500: '#556eff',
    600: '#2b39f4',
    700: '#2a33d8',
    800: '#252eae',
    900: '#262f89',
    950: '#161a50',
  },

  white: '#ffffff',
  background: '#ecf3ff',
  text: '#161a50',
  muted: '#64748b',
  border: '#dde9ff',
  success: '#16a34a',
  danger: '#dc2626',

  light: {
    text: '#161a50',
    textSecondary: '#64748b',
    background: '#ecf3ff',
    backgroundElement: '#ffffff',
    border: '#dde9ff',
    tint: '#556eff',
    icon: '#64748b',
    tabIconDefault: '#64748b',
    tabIconSelected: '#556eff',
  },

  dark: {
    text: '#ffffff',
    textSecondary: '#cbd5e1',
    background: '#161a50',
    backgroundElement: '#262f89',
    border: '#39406f',
    tint: '#9cbaff',
    icon: '#cbd5e1',
    tabIconDefault: '#cbd5e1',
    tabIconSelected: '#9cbaff',
  },
};

export type ThemeColor = keyof typeof Colors.light;

export const Fonts = {
  sans: 'System',
  mono: 'monospace',
};

export const Spacing = {
  one: 4,
  two: 8,
  three: 12,
  four: 16,
  five: 24,
  six: 32,
};

export const BottomTabInset = 48;
export const MaxContentWidth = 600;
