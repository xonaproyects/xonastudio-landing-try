import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  // Idiomas soportados. Sumar uno = agregar su archivo en messages/<locale>.json
  locales: ["es", "en", "pt"],
  // Sitio estático sin middleware: todos los idiomas llevan prefijo (/es/, /en/, /pt/).
  // La raíz "/" redirige según el idioma del navegador (public/_redirects).
  defaultLocale: "es",
  localePrefix: "always",
  localeDetection: false,
})

export type Locale = (typeof routing.locales)[number]
