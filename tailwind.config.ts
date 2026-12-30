import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // "Night Line" palette — see .claude/skills/design.md
      colors: {
        ink: "#0F0E0C", // page background
        "ink-alt": "#131210", // alternate section background
        surface: "#171512", // cards
        raised: "#1E1B17", // chips, image placeholders
        rule: "#221F1A", // notebook ruling
        line: "#2E2A24", // borders, dividers
        "line-strong": "#3A352D", // secondary button border
        cream: "#EEE7DA", // primary text
        "cream-soft": "#D9D1C3", // chip text
        muted: "#B3AA9B", // body copy
        subtle: "#8A8274", // labels, dates, meta
        faint: "#5E574B", // decorative bullets only (not for text)
        accent: "#EEE7DA", // "Bone & Ink": accent = cream. Change here to recolor CTAs, stops, badges.
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        page: "1200px",
      },
    },
  },
  plugins: [],
};
export default config;
