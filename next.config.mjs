import createNextIntlPlugin from "next-intl/plugin"

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts")

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Sitio estático: `next build` emite out/ (Netlify lo publica tal cual).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Oculta el indicador "N" de Next en dev.
  devIndicators: false,
}

export default withNextIntl(nextConfig)
