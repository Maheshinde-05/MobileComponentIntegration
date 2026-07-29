import { createTamagui } from "tamagui";
import {
  tokens,
  themes,
  fonts,
  animations,
  shorthands,
  media,
  breakpoints,
  settings,
} from "@tamagui/config/v4";

// Warm neutral palette — copy this file into your Expo project as-is.
// ── Active palette ──────────────────────────────────────────────────────────
// Accent:     Aurora     #06b6d4 → #8b5cf6 (gradient)
// Background: Pure White #ffffff
// Secondary:  Light Gray #f0f0f0
// Tertiary:   Nature     #22c55e → #14b8a6 (gradient)

const lightOverrides = {
  background:       "#ffffff",   // Pure White
  backgroundHover:  "#f0f0f0",   // Light Gray (secondary)
  backgroundPress:  "#e5e5e5",   // muted
  backgroundFocus:  "#f0f0f0",
  color:            "#1a1816",
  colorHover:       "#1a1816",
  colorPress:       "#1a1816",
  colorFocus:       "#1a1816",
  borderColor:      "rgba(0,0,0,0.08)",
  borderColorHover: "rgba(0,0,0,0.14)",
  borderColorFocus: "#06b6d4",   // Aurora accent start
  placeholderColor: "#737373",
  outlineColor:     "#06b6d4",
};

const darkOverrides = {
  background:       "#0f0f0f",
  backgroundHover:  "#1a1a1a",
  backgroundPress:  "#242424",
  backgroundFocus:  "#1a1a1a",
  color:            "#f5f5f5",
  colorHover:       "#f5f5f5",
  colorPress:       "#f5f5f5",
  colorFocus:       "#f5f5f5",
  borderColor:      "rgba(255,255,255,0.10)",
  borderColorHover: "rgba(255,255,255,0.18)",
  borderColorFocus: "#22d3ee",   // Aurora lightened for dark
  placeholderColor: "#a3a3a3",
  outlineColor:     "#22d3ee",
};

const config = createTamagui({
  animations,
  fonts: {
    ...fonts,
    heading: {
      ...fonts.heading,
      family: '"Geist", system-ui, sans-serif',
    },
    body: {
      ...fonts.body,
      family: '"Geist", system-ui, sans-serif',
    },
    mono: {
      ...fonts.body,
      family: '"DM Mono", monospace',
    },
  },
  tokens,
  themes: {
    ...themes,
    light: { ...themes.light, ...lightOverrides },
    dark: { ...themes.dark, ...darkOverrides },
  },
  shorthands,
  media,
  settings: {
    ...settings,
    onlyAllowShorthands: false,
  },
});

export type AppConfig = typeof config;

declare module "tamagui" {
  interface TamaguiCustomConfig extends AppConfig {}
}

export default config;
