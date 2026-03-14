import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#040810",
        cyan: {
          500: "#38BDF8",
          glow: "rgba(56, 189, 248, 0.5)",
        },
        violet: {
          500: "#818CF8",
          glow: "rgba(129, 140, 248, 0.5)",
        },
        surface: "#0f172a", // Darker slate for cards
      },
      backgroundImage: {
        "star-pattern": "radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0) 70%)",
      },
      boxShadow: {
        "glow-cyan": "0 0 15px rgba(56, 189, 248, 0.4)",
        "glow-violet": "0 0 15px rgba(129, 140, 248, 0.4)",
        "glow-cyan-lg": "0 0 25px rgba(56, 189, 248, 0.6)",
        "glow-violet-lg": "0 0 25px rgba(129, 140, 248, 0.6)",
      },
      animation: {
        "float": "float 4s ease-in-out infinite",
        "float-delayed": "float 4s ease-in-out 2s infinite",
        "pulse-glow": "pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: ".5" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
