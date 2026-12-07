"use client"

import { useRef } from "react"
import { useTranslations } from "next-intl"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { GalleryVideo } from "./gallery-video"

export type CarouselItem = { key: string; src: string; poster: string; title: string }

/** Horizontal snap carousel of gallery players, with arrows on wide screens. */
export function GalleryCarousel({ items }: { items: CarouselItem[] }) {
  const t = useTranslations("try.gallery")
  const track = useRef<HTMLUListElement>(null)

  function scroll(dir: 1 | -1) {
    const el = track.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" })
  }

  return (
    <TooltipProvider delayDuration={200}>
      <div className="relative">
        <ul
          ref={track}
          className="-mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:-mx-8 lg:gap-5 lg:scroll-pl-8 lg:px-8 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, i) => (
            <li
              key={item.key}
              className="w-[68vw] max-w-[290px] shrink-0 snap-start sm:w-[270px] lg:w-[280px]"
            >
              <GalleryVideo src={item.src} poster={item.poster} title={item.title} />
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
