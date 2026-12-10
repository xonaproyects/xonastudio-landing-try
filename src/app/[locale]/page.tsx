import type { Metadata } from "next"
import { setRequestLocale, getTranslations } from "next-intl/server"
import { routing } from "@/i18n/routing"
import { PromptBox } from "@/components/try/prompt-box"
import { StickyCta } from "@/components/try/sticky-cta"
import { FromStage, TryFlowProvider } from "@/components/try/try-flow"
import { LanguageSwitcher } from "@/components/try/language-switcher"
import type { TryLocale } from "@/components/try/try-config"
import {
  Grain,
  TryClosing,
  TryFaq,
  TryGallery,
  TryHero,
  TrySteps,
  TryTools,
} from "@/components/try/try-sections"

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "try.meta" })

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: `/${locale}/`,
      languages: { en: "/en/", es: "/es/", pt: "/pt/" },
    },
    openGraph: { title: t("title"), description: t("description") },
    twitter: { title: t("title"), description: t("description") },
  }
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <TryFlowProvider>
      <div className="relative min-h-screen overflow-x-clip bg-try-paper pb-24 text-try-ink lg:pb-0">
        <Grain />
        <header className="relative z-20 mx-auto flex max-w-[1200px] items-center justify-end px-5 pt-5 lg:absolute lg:inset-x-0 lg:top-0 lg:px-8">
          <LanguageSwitcher current={locale as TryLocale} />
        </header>
        <main className="relative z-10">
          <TryHero />
          <FromStage stage="prompt">
            <PromptBox />
            <TrySteps />
            <TryGallery />
            <TryTools />
            <TryFaq />
            <TryClosing />
          </FromStage>
        </main>
        <StickyCta />
      </div>
    </TryFlowProvider>
  )
}
