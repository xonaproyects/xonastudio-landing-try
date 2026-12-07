import { notFound } from "next/navigation"
import { Onest } from "next/font/google"
import { NextIntlClientProvider } from "next-intl"
import { getMessages, setRequestLocale } from "next-intl/server"
import { routing } from "@/i18n/routing"
import "../../styles/tokens.css"
import "../globals.css"

// Fuente de marca: Onest en todo (--font-sans).
const onest = Onest({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!(routing.locales as readonly string[]).includes(locale)) notFound()

  setRequestLocale(locale)
  const messages = await getMessages()

  // Tema oscuro fijo: es el default de XonaStudio y lo que ve hoy un visitante nuevo de la web.
  return (
    <html lang={locale} className={`${onest.variable} dark`} suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
