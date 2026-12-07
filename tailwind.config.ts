import type { Config } from "tailwindcss"
import tailwindcssAnimate from "tailwindcss-animate"
// Tokens de color, radio y keyframes: copia del preset del design system (src/styles/preset.cjs).
import preset from "./src/styles/preset.cjs"

const config: Config = {
  darkMode: ["class"],
  presets: [preset as unknown as Config],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Paleta propia de la landing (papel, tinta, violeta de marca, menta).
        try: { paper: "#F3EEE3", ink: "#15101F", violet: "#7C5CFF", mint: "#5EEAD4" },
      },
      fontFamily: {
        // Fuente de marca vía next/font: Onest (--font-sans)
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [tailwindcssAnimate],
}

export default config
