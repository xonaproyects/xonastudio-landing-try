import type { TryLocale } from "./try-config"

const LANGUAGES: { locale: TryLocale; label: string; name: string }[] = [
  { locale: "es", label: "ES", name: "Español" },
  { locale: "en", label: "EN", name: "English" },
  { locale: "pt", label: "PT", name: "Português" },
]

/** Language picker: plain links to /es/, /en/ and /pt/ (static site, no JS needed). */
export function LanguageSwitcher({ current }: { current: TryLocale }) {
  return (
    <nav
      aria-label="Language"
      className="flex items-center gap-1 rounded-full bg-try-ink/[0.06] p-0.5"
    >
      {LANGUAGES.map(({ locale, label, name }) => {
        const active = locale === current
        return (
          <a
            key={locale}
            href={`/${locale}/`}
            hrefLang={locale}
            lang={locale}
            title={name}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "inline-flex h-7 items-center rounded-full bg-try-ink px-3 text-xs font-bold tracking-wider text-try-paper"
                : "inline-flex h-7 items-center rounded-full px-3 text-xs font-bold tracking-wider text-try-ink/60 hover:text-try-ink"
            }
          >
            {label}
          </a>
        )
      })}
    </nav>
  )
}
