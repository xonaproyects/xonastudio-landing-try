"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import { useTranslations } from "next-intl"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { GalleryVideo } from "./gallery-video"
import { TRY_VIDEO_ATTR } from "./player-utils"

export type CarouselItem = { key: string; src: string; poster: string; title: string }

/** The list goes three times; the scroll always stays in the middle copy, so it never ends. */
const COPIES = 3

/** Endless horizontal snap carousel of gallery players, with arrows on wide screens. */
export function GalleryCarousel({ items }: { items: CarouselItem[] }) {
  const t = useTranslations("try.gallery")
  const track = useRef<HTMLUListElement>(null)

  /** Width of one copy of the list (the scroll jumps by exactly this). */
  function setWidth() {
    const el = track.current
    return el ? el.scrollWidth / COPIES : 0
  }

  // Start at the middle copy, before the first paint.
  useLayoutEffect(() => {
    const el = track.current
    if (el) el.scrollLeft = setWidth()
  }, [items.length])

  // Off the middle copy, jump one copy back (same picture, other copy): no end on either side.
  useEffect(() => {
    const el = track.current
    if (!el) return
    let settle: ReturnType<typeof setTimeout> | undefined
    const recenter = () => {
      const w = setWidth()
      if (!w) return
      let jump = 0
      if (el.scrollLeft < w * 0.5) jump = w
      else if (el.scrollLeft > w * 1.5) jump = -w
      if (!jump) return
      // A video playing in the copy that leaves the screen would keep sounding: pause it.
      el.querySelectorAll<HTMLVideoElement>(`video[${TRY_VIDEO_ATTR}]`).forEach((v) => v.pause())
      el.style.scrollSnapType = "none"
      el.scrollLeft += jump
      el.style.scrollSnapType = ""
    }
    const onScroll = () => {
      clearTimeout(settle)
      settle = setTimeout(recenter, 120)
    }
    el.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      clearTimeout(settle)
      el.removeEventListener("scroll", onScroll)
    }
  }, [])

  function scroll(dir: 1 | -1) {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" })
  }

  const looped = Array.from({ length: COPIES }, (_, copy) =>
    items.map((item, i) => ({ item, i, copy })),
  ).flat()

  return (
    <TooltipProvider delayDuration={200}>
      <div className="relative">
        <ul
          ref={track}
          className="-mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:-mx-8 lg:gap-5 lg:scroll-pl-8 lg:px-8 [&::-webkit-scrollbar]:hidden"
        >
          {looped.map(({ item, i, copy }) => (
            <li
              key={`${copy}-${item.key}`}
              aria-hidden={copy !== 1 || undefined}
              className="w-[68vw] max-w-[290px] shrink-0 snap-start sm:w-[270px] lg:w-[280px]"
            >
              <GalleryVideo
                src={item.src}
                poster={item.poster}
                title={item.title}
                preload={copy === 1 ? "metadata" : "none"}
              />
              <p className="mt-3 flex items-baseline gap-2 text-sm font-semibold text-white">
                <span className="text-xs font-bold tabular-nums text-try-mint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item.title}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-4 hidden justify-end gap-2 md:flex">
          {([-1, 1] as const).map((dir) => (
            <Tooltip key={dir}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={dir === -1 ? t("prev") : t("next")}
                  onClick={() => scroll(dir)}
                  className="bg-white/10 text-white hover:bg-white/20 hover:text-white"
                >
                  {dir === -1 ? <ChevronLeft /> : <ChevronRight />}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="top">{dir === -1 ? t("prev") : t("next")}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
    </TooltipProvider>
  )
}
