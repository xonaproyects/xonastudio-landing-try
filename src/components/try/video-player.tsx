"use client"

import { useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { Play, RotateCcw, Volume2, VolumeX } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { TRY_VIDEO_ATTR, pauseOtherVideos } from "./player-utils"

/**
 * Hero player (9:16): no bar, no time, no fullscreen. Big play at the start and at the end
 * ("watch again"), tap to pause/resume, one small mute button.
 */
export function VideoPlayer({
  src,
  poster,
  title,
  className,
}: {
  src: string
  poster: string
  title: string
  className?: string
}) {
  const t = useTranslations("try.player")
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [muted, setMuted] = useState(false)

  function play() {
    const v = video.current
    if (!v) return
    if (ended) v.currentTime = 0
    if (!started) {
      v.muted = false
      setMuted(false)
    }
    setStarted(true)
    setEnded(false)
    setWaiting(true)
    void v.play().catch(() => setWaiting(false))
  }

  function toggle() {
    const v = video.current
    if (!v) return
    if (!playing) play()
    else v.pause()
  }

  function toggleMute() {
    const v = video.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  return (
    <TooltipProvider delayDuration={200}>
      <div
        onClick={toggle}
        className={cn(
          "relative mx-auto aspect-[9/16] w-full cursor-pointer select-none overflow-hidden rounded-[2rem] bg-try-ink ring-[6px] ring-inset ring-try-ink",
          "shadow-[0_30px_80px_-20px_rgba(21,16,31,0.55)]",
          className,
        )}
      >
        <video
          ref={video}
          src={src}
          poster={poster}
          title={title}
          {...{ [TRY_VIDEO_ATTR]: "" }}
          playsInline
          preload="metadata"
          className="size-full rounded-[1.65rem] object-cover"
          onPlay={() => {
            pauseOtherVideos(video.current)
            setPlaying(true)
            setEnded(false)
          }}
          onPause={() => setPlaying(false)}
          onPlaying={() => setWaiting(false)}
          onWaiting={() => setWaiting(true)}
          onCanPlay={() => setWaiting(false)}
          onEnded={() => {
            setEnded(true)
            setPlaying(false)
          }}
        />

        {waiting && started && !ended && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span
              role="status"
              aria-label={t("loading")}
              className="size-9 animate-spin rounded-full border-[3px] border-white/30 border-t-white"
            />
          </div>
        )}

        {!playing && !waiting && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-t from-try-ink/55 via-transparent to-transparent">
            <button
              type="button"
              aria-label={ended ? t("replay") : t("play")}
              onClick={(e) => {
                e.stopPropagation()
                play()
              }}
              className="flex size-20 items-center justify-center rounded-full bg-try-paper text-try-ink shadow-xl transition-transform hover:scale-105 [&_svg]:size-8"
            >
              {ended ? <RotateCcw /> : <Play className="translate-x-0.5 fill-current" />}
            </button>
            <span className="rounded-full bg-try-ink/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
              {ended ? t("replay") : t("play")}
            </span>
          </div>
        )}

        {started && (
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                aria-label={muted ? t("unmute") : t("mute")}
                onClick={(e) => {
                  e.stopPropagation()
                  toggleMute()
                }}
                className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-try-paper/90 text-try-ink transition-colors hover:bg-try-paper [&_svg]:size-4"
              >
                {muted ? <VolumeX /> : <Volume2 />}
              </button>
            </TooltipTrigger>
            <TooltipContent side="left">{muted ? t("unmute") : t("mute")}</TooltipContent>
          </Tooltip>
        )}
      </div>
    </TooltipProvider>
  )
}
