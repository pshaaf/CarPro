import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#333333",
    textSecondary: "#666666",
    textTertiary: "#999999",
    buttonText: "#FFFFFF",
    tabIconDefault: "rgba(255,255,255,0.6)",
    tabIconSelected: "#FFFFFF",
    link: "#4A90E2",
    backgroundRoot: "#FFFFFF",
    backgroundDefault: "#F2F2F2",
    backgroundSecondary: "#E6E6E6",
    backgroundTertiary: "#D9D9D9",
    blueGradientStart: "#4A90E2",
    blueGradientEnd: "#5BA3F5",
    turquoise: "#17A2B8",
    priceGreen: "#2C7A3B",
    badgeRed: "#D32F2F",
    borderGray: "#CCCCCC",
    cardShadow: "rgba(0,0,0,0.08)",
    white: "#FFFFFF",
    tabBarBackground: "#FFFFFF",
    tabBarBorder: "rgba(0,0,0,0.1)",
  },
  dark: {
    text: "#ECEDEE",
    textSecondary: "#9BA1A6",
    textTertiary: "#687076",
    buttonText: "#FFFFFF",
    tabIconDefault: "rgba(255,255,255,0.6)",
    tabIconSelected: "#FFFFFF",
    link: "#0A84FF",
    backgroundRoot: "#1F2123",
    backgroundDefault: "#2A2C2E",
    backgroundSecondary: "#353739",
    backgroundTertiary: "#404244",
    blueGradientStart: "#4A90E2",
    blueGradientEnd: "#5BA3F5",
    turquoise: "#17A2B8",
    priceGreen: "#4CAF50",
    badgeRed: "#D32F2F",
    borderGray: "#404244",
    cardShadow: "rgba(0,0,0,0.3)",
    white: "#FFFFFF",
    tabBarBackground: "#1F2123",
    tabBarBorder: "rgba(255,255,255,0.1)",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 50,
  buttonHeight: 52,
  cardImageSize: 100,
  headerHeight: 200,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  greeting: {
    fontSize: 24,
    fontWeight: "700" as const,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: "700" as const,
  },
  vehiclePrimary: {
    fontSize: 14,
    fontWeight: "600" as const,
  },
  vehicleSecondary: {
    fontSize: 12,
    fontWeight: "400" as const,
  },
  price: {
    fontSize: 16,
    fontWeight: "700" as const,
  },
  searchPlaceholder: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  badge: {
    fontSize: 10,
    fontWeight: "700" as const,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: "400" as const,
  },
  h1: {
    fontSize: 32,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 28,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 20,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  link: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
