import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core surface palette
        bg: "#181C22",
        surface: "#1E2330",
        "surface-raised": "#252D3D",
        border: "#2D3748",
        "border-subtle": "#252D3D",

        // Text hierarchy
        "text-primary": "#E8EEF5",
        "text-secondary": "#9CAABB",
        "text-muted": "#6B7A8D",

        // Accent — one restrained green
        accent: "#3FB950",
        "accent-dim": "#238636",

        // Status colors
        "status-shipped": "#3FB950",
        "status-building": "#D29922",
        "status-complete": "#58A6FF",
        "status-prototype": "#8B949E",
        "status-shop": "#BC8CFF",
        "status-learning": "#79C0FF",
      },
      fontFamily: {
        // Monospace for code-like density
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
        // Sans for body text
        sans: ["'IBM Plex Sans'", "system-ui", "sans-serif"],
      },
      fontSize: {
        "2xs": ["0.65rem", { lineHeight: "1rem" }],
      },
      borderRadius: {
        sm: "3px",
        DEFAULT: "5px",
        md: "6px",
      },
    },
  },
  plugins: [],
};

export default config;
