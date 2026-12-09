// Post-build: si el sitio tiene LANDING_LOCALE (es | en | pt), la raíz abre
// siempre ese idioma. Así un mismo repo se publica en un sitio por idioma
// (uno por cuenta). Sin la variable queda la elección por idioma del navegador.
import { readFileSync, writeFileSync } from "node:fs"

const LOCALES = ["es", "en", "pt"]
const locale = (process.env.LANDING_LOCALE ?? "").trim().toLowerCase()

if (!locale) {
  console.log("locale-root: sin LANDING_LOCALE, raíz según el navegador")
  process.exit(0)
}
if (!LOCALES.includes(locale)) {
  console.error(`locale-root: LANDING_LOCALE="${locale}" inválido (usar ${LOCALES.join(", ")})`)
  process.exit(1)
}

writeFileSync(
  "out/_redirects",
  `# Sitio fijo en "${locale}" (LANDING_LOCALE).\n/  /${locale}/  302!\n`
)

const index = readFileSync("out/index.html", "utf8")
  .replace(/lang="[a-z]+"/, `lang="${locale}"`)
  .replace(/url=\/[a-z]+\//, `url=/${locale}/`)
  .replace(/<script>[\s\S]*?<\/script>/, `<script>location.replace("/${locale}/")</script>`)
writeFileSync("out/index.html", index)

console.log(`locale-root: raíz fija en /${locale}/`)
