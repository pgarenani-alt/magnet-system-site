import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette — edit these to rebrand
        brand: {
          cyan: "#00d4ff",
          purple: "#7c3aed",
          blue: "#2563eb",
        },
        surface: {
          0: "#05050d",
          1: "#0d0d1a",
          2: "#12121f",
          3: "#1a1a2e",
          4: "#22223a",
        },
        border: {
          dim: "#1e1e32",
          subtle: "#2a2a45",
          bright: "#3a3a60",
        },
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "'Fira Code'", "Consolas", "monospace"],
      },
      boxShadow: {
        glow: "0 0 24px 2px rgba(0,212,255,0.12)",
        "glow-purple": "0 0 24px 2px rgba(124,58,237,0.15)",
        "glow-sm": "0 0 12px 1px rgba(0,212,255,0.08)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4,0,0.6,1) infinite",
        "fade-in": "fadeIn 0.4s ease forwards",
        "slide-up": "slideUp 0.4s ease forwards",
        "scan": "scan 2s linear infinite",
        "blink": "blink 1s step-end infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        scan: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
