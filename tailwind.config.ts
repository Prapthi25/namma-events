import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8C667",
          deep: "#B8941F",
          muted: "#9A7B28",
        },
        ink: {
          DEFAULT: "#0A0A0A",
          soft: "#141414",
          card: "#1A1714",
          border: "#2A2520",
        },
        cream: "#FBF8F2",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "serif"],
        body: ["var(--font-jost)", "sans-serif"],
      },
      boxShadow: {
        gold: "0 8px 40px -8px rgba(212, 175, 55, 0.35)",
        "gold-lg": "0 20px 60px -12px rgba(212, 175, 55, 0.4)",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #B8941F 0%, #E8C667 45%, #D4AF37 100%)",
        "gold-text":
          "linear-gradient(180deg, #F0D98A 0%, #D4AF37 50%, #B8941F 100%)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
