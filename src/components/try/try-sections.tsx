import { useLocale, useTranslations } from "next-intl"
import { Clapperboard, Image as ImageIcon, Mic2, Video } from "lucide-react"
import { GALLERY, HERO_VIDEO, videoFor, type TryLocale } from "./try-config"
import { GalleryCarousel } from "./gallery-carousel"
import { ScrollToPromptButton, ScrollToPromptLight } from "./sticky-cta"
import { VideoPlayer } from "./video-player"

const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E\")"

/** Paper grain over the whole page (decorative, never intercepts clicks). */
export function Grain() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-[0.07] mix-blend-multiply"
      style={{ backgroundImage: NOISE }}
    />
  )
}

/** Hero. Mobile: title, video, steps. Desktop: text left, tilted poster collage + player right. */
export function TryHero() {
  const t = useTranslations("try.hero")
  const locale = useLocale() as TryLocale
  const side = GALLERY.slice(1, 3).map((item) => ({
    ...videoFor(item.video, locale),
    title: item.title,
  }))
  const hero = videoFor(HERO_VIDEO, locale)
  return (
    <section className="relative mx-auto max-w-[1200px] px-5 pb-12 pt-8 lg:px-8 lg:pb-24 lg:pt-16">
      <div className="relative grid items-center gap-y-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-12">
        <div className="text-center lg:text-left">
          <span className="inline-flex h-7 items-center rounded-full border border-try-ink/20 px-3 text-xs font-semibold uppercase tracking-[0.14em]">
            {t("eyebrow")}
          </span>
          <h1 className="mt-5 text-[2.85rem] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-6xl xl:text-[4.6rem]">
            {t("titleLine1")}
            <br />
            {t("titleLine2")}{" "}
            <span className="relative inline-block -rotate-2 rounded-2xl bg-try-violet px-3 pb-1 text-white lg:px-4">
              {t("titleAccent")}
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-sm text-lg leading-snug text-try-ink/70 lg:mx-0 lg:max-w-md lg:text-xl">
            {t("subtitle")}
          </p>
          <div className="mt-8 hidden lg:block">
            <ScrollToPromptButton />
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 size-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-try-violet/25 blur-3xl"
          />
          {side.map((item, i) => (
            <img
              key={item.src}
              src={item.poster}
              alt=""
              aria-hidden
              loading="lazy"
              className={
                i === 0
                  ? "absolute left-0 top-10 hidden w-40 -rotate-[9deg] rounded-2xl object-cover shadow-xl ring-4 ring-try-paper lg:block xl:w-44"
                  : "absolute -right-2 bottom-6 hidden w-36 rotate-[8deg] rounded-2xl object-cover shadow-xl ring-4 ring-try-paper lg:block xl:w-40"
              }
              style={{ aspectRatio: "9 / 16" }}
              title={item.title[locale]}
            />
          ))}
          <VideoPlayer
            src={hero.src}
            poster={hero.poster}
            title={t("videoTitle")}
            className="relative max-w-[290px] sm:max-w-[330px] lg:max-h-[78vh] lg:max-w-[380px]"
          />
        </div>
      </div>
    </section>
  )
}

export function TrySteps() {
  const st = useTranslations("try.steps")
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-10 lg:px-8 lg:py-16">
      <h2 className="text-3xl font-extrabold tracking-[-0.03em] lg:text-5xl">{st("title")}</h2>
      <ol className="mt-8 grid border-t-2 border-try-ink lg:grid-cols-3">
        {(["one", "two", "three"] as const).map((key, i) => (
          <li
            key={key}
            className="flex gap-5 border-b border-try-ink/20 py-6 lg:block lg:border-b-0 lg:border-r lg:border-try-ink/20 lg:px-8 lg:py-8 lg:first:pl-0 lg:last:border-r-0"
          >
            <span className="text-6xl font-extrabold leading-none tracking-tighter text-try-violet lg:text-8xl">
              {i + 1}
            </span>
            <div className="min-w-0 lg:mt-6">
              <h3 className="text-xl font-bold tracking-tight">{st(`${key}.title`)}</h3>
              <p className="mt-1.5 text-try-ink/70">{st(`${key}.desc`)}</p>
              {key === "one" && (
                <div className="mt-3 flex gap-2">
                  {(["Claude", "ChatGPT"] as const).map((name) => (
                    <span
                      key={name}
                      className="inline-flex h-8 items-center rounded-full bg-try-ink px-3.5 text-[13px] font-semibold text-try-paper"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** Social proof: published reels, dark band with full-control players. */
export function TryGallery() {
  const t = useTranslations("try.gallery")
  const locale = useLocale() as TryLocale
  const items = GALLERY.map((item) => {
    const video = videoFor(item.video, locale)
    return {
      key: video.src,
      src: video.src,
      poster: video.poster,
      title: item.title[locale] ?? item.title.en,
    }
  })
  return (
    <section className="relative z-10 overflow-hidden bg-try-ink py-14 text-white lg:py-24">
      <div
        aria-hidden
        className="absolute -left-24 top-0 size-80 rounded-full bg-try-violet/30 blur-3xl"
      />
      <div className="relative mx-auto max-w-[1200px] px-5 lg:px-8">
        <h2 className="max-w-xl text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] lg:text-6xl">
          {t("title")}
        </h2>
        <p className="mt-3 max-w-md text-white/65 lg:text-lg">{t("subtitle")}</p>
        <div className="mt-8 lg:mt-12">
          <GalleryCarousel items={items} />
        </div>
      </div>
    </section>
  )
}

const TOOLS = [
  { key: "image", Icon: ImageIcon },
  { key: "video", Icon: Video },
  { key: "voice", Icon: Mic2 },
  { key: "editor", Icon: Clapperboard },
] as const

export function TryTools() {
  const t = useTranslations("try.tools")
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8 lg:py-24">
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
        <h2 className="max-w-lg text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] lg:text-5xl">
          {t("title")}
        </h2>
        <p className="mt-3 max-w-sm text-try-ink/70 lg:mt-0">{t("desc")}</p>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {TOOLS.map(({ key, Icon }, i) => (
          <li
            key={key}
            className={`flex min-h-32 flex-col justify-between rounded-3xl p-4 lg:min-h-44 lg:p-5 ${
              i % 3 === 0
                ? "bg-try-violet text-white"
                : i === 1
                  ? "bg-try-mint text-try-ink"
                  : "bg-try-ink text-try-paper"
            }`}
          >
            <Icon className="size-6" aria-hidden />
            <p className="text-base font-bold leading-tight lg:text-lg">{t(`items.${key}`)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function TryFaq() {
  const t = useTranslations("try.faq")
  const items = t.raw("items") as { q: string; a: string }[]
  return (
    <section className="mx-auto max-w-[820px] px-5 py-10 lg:py-20">
      <h2 className="text-3xl font-extrabold tracking-[-0.03em] lg:text-5xl">{t("title")}</h2>
      <div className="mt-6 border-t-2 border-try-ink">
        {items.map((item) => (
          <details
            key={item.q}
            className="group border-b border-try-ink/20 py-4 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold tracking-tight">
              {item.q}
              <span className="shrink-0 text-2xl leading-none text-try-violet transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-try-ink/70">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function TryClosing() {
  const t = useTranslations("try.closing")
  return (
    <section className="mx-auto max-w-[1200px] px-5 pb-10 lg:px-8 lg:pb-20">
      <div className="rounded-[2rem] bg-try-violet px-6 py-12 text-center text-white lg:py-20">
        <h2 className="text-4xl font-extrabold tracking-[-0.035em] lg:text-7xl">{t("title")}</h2>
        <p className="mx-auto mt-3 max-w-md text-white/85 lg:text-lg">{t("desc")}</p>
        <ScrollToPromptLight className="mt-7">{t("cta")}</ScrollToPromptLight>
      </div>
    </section>
  )
}
