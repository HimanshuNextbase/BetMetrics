export const APP_NAME = "BetMetrics";
export const APP_VERSION = "1.0.0";
export const APP_TAGLINE = "Data-driven predictions you can trust";

// Dark Fintech Theme - Design System
export const COLORS = {
  // Primary
  primary: "#3B82F6",
  primaryDark: "#2563EB",
  primaryLight: "#60A5FA",
  onPrimary: "#FFFFFF",
  
  // Secondary
  secondary: "#00C853",
  secondaryDark: "#00E676",
  tertiary: "#FF6D00",
  onSecondary: "#0A2540",
  
  // Background
  background: "#010409",
  surface: "#0D1117",
  surfaceVariant: "#161B22",
  onSurface: "#E6EDF3",
  onSurfaceVariant: "#8B949E",
  
  // Border/Outline
  border: "#30363D",
  outline: "#21262D",
  
  // Status
  success: "#00E676",
  error: "#FF5252",
  warning: "#FFC107",
  info: "#448AFF",
  
  // Gambling indicators
  win: "#00E676",
  loss: "#FF5252",
  push: "#6E7681",
  
  // Confidence levels
  highConfidence: "#00E676",
  mediumConfidence: "#FFC107",
  lowConfidence: "#FF9100",
  
  // Grays
  white: "#FFFFFF",
  gray: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
    950: "#030712",
  },
} as const;

// Spacing scale
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
} as const;

// Border radius
export const BORDER_RADIUS = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  full: 9999,
} as const;

// Typography
export const TYPOGRAPHY = {
  fontFamily: {
    heading: "Inter",
    body: "Inter",
  },
  sizes: {
    hero: { size: 40, weight: "800", lineHeight: 48 },
    h1: { size: 32, weight: "700", lineHeight: 40 },
    h2: { size: 24, weight: "700", lineHeight: 32 },
    h3: { size: 20, weight: "600", lineHeight: 28 },
    h4: { size: 18, weight: "600", lineHeight: 26 },
    bodyLarge: { size: 17, weight: "400", lineHeight: 26 },
    body: { size: 16, weight: "400", lineHeight: 24 },
    bodySmall: { size: 14, weight: "400", lineHeight: 20 },
    caption: { size: 12, weight: "500", lineHeight: 16 },
    overline: { size: 11, weight: "700", lineHeight: 16, letterSpacing: 0.5 },
    stat: { size: 36, weight: "700", lineHeight: 44 },
    percentage: { size: 28, weight: "700", lineHeight: 36 },
  },
} as const;
