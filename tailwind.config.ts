import type { Config } from "tailwindcss";
// Identidade visual — Estética Susete Alves
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        vinho: { DEFAULT: "#810248", escuro: "#5A0132", claro: "#A3346F" },
        rose: { DEFAULT: "#F3DCE6", claro: "#FBF3F6" },
        nude: "#F7EEE8",
        dourado: "#C9A46A",
        tinta: "#2B1520",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ['"Montserrat"', "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
