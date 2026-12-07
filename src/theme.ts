import { Platform, type ViewStyle } from "react-native";

/** Design tokens copied from the original prototype.css. */
export const C = {
  navy: "#1e3a63",
  blue: "#4a7fe8",
  sky: "#bfe2f5",
  card: "#dcedf9",
  grey: "#8a93a3",
  line: "#e7edf4",
  soft: "#eef3f8",
  bg: "#f3f6fa",
  white: "#ffffff",
  ink: "#1c2733",
  body: "#39424f",
  muted: "#aab4c2",
  textSoft: "#4a5b74",
  danger: "#e2504a",
  green: "#3ec46d",
  black: "#000000",
} as const;

export const F = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
  extrabold: "800",
} as const;

export const R = {
  pill: 999,
  card: 26,
  cardSmall: 22,
  panel: 20,
  field: 14,
  sheet: 28,
} as const;

export const cardShadow: ViewStyle = Platform.select<ViewStyle>({
  ios: {
    shadowColor: "#142850",
    shadowOpacity: 0.12,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
  },
  android: { elevation: 5 },
  default: {},
});

export const navShadow: ViewStyle = Platform.select<ViewStyle>({
  ios: {
    shadowColor: "#142850",
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
  },
  android: { elevation: 14 },
  default: {},
});

export const NAV_HEIGHT = 64;
export const NAV_SPACE = 104;
