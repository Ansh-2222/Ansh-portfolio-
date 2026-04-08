import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Editorial New'", "'Playfair Display'", "Georgia", "serif"],
        sans: ["'Neue Montreal'", "'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        cream: "#f0ece3",
        "off-white": "#e8e4db",
        charcoal: "#0d0d0d",
        "dark-bg": "#0a0a0a",
        "mid-dark": "#111111",
        "card-dark": "#161616",
        accent: "#c8f04c",
        "accent-2": "#ff6b35",
        muted: "#666666",
        border: "#222222",
      },
      letterSpacing: {
        tightest: "-0.05em",
        tighter: "-0.03em",
        tight: "-0.02em",
      },
      fontSize: {
        "10xl": ["10rem", { lineHeight: "0.88", letterSpacing: "-0.04em" }],
        "9xl": ["8rem", { lineHeight: "0.9", letterSpacing: "-0.04em" }],
      },
    },
  },
  plugins: [],
};
export default config;
