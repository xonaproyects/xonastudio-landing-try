"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"
import { TRY_VIDEO_ATTR, formatTime, pauseOtherVideos } from "./player-utils"

const RATES = [1, 1.5, 2] as const

type FullscreenDoc = Document & {
  webkitFullscreenElement?: Element | null
  webkitExitFullscreen?: () => void
}
type FullscreenEl = HTMLDivElement & { webkitRequestFullscreen?: () => void }
type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void }

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={label}
          onClick={(e) => {
            e.stopPropagation()
            onClick()
          }}
          className="flex size-7 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:bg-white/20 [&_svg]:size-4"
        >
          {children}
        </button>
      </TooltipTrigger>
      <TooltipContent side="top">{label}</TooltipContent>
    </Tooltip>
  )
}

/**
 * Published reel with full custom controls: play/pause, draggable progress, time, volume/mute,
 * speed (1x/1.5x/2x) and fullscreen. Only one /try video plays at a time.
 */
export function GalleryVideo({
  src,
  poster,
  title,
}: {
  src: string
  poster: string
  title: string
}) {
  const t = useTranslations("try.player")
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const raf = useRef(0)
  const dragging = useRef(false)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(1)
  const [rate, setRate] = useState<(typeof RATES)[number]>(1)
  const [fullscreen, setFullscreen] = useState(false)

  // The time advances every frame while playing (timeupdate alone is too coarse for the bar).
  const tick = useCallback(() => {
    const v = video.current
    if (v && !dragging.current) setTime(v.currentTime)
    raf.current = requestAnimationFrame(tick)
  }, [])
  useEffect(() => {
    if (!playing) return
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [playing, tick])

  useEffect(() => {
    const onChange = () => {
      const d = document as FullscreenDoc
      setFullscreen((d.fullscreenElement ?? d.webkitFullscreenElement) === box.current)
    }
    document.addEventListener("fullscreenchange", onChange)
    document.addEventListener("webkitfullscreenchange", onChange)
    return () => {
      document.removeEventListener("fullscreenchange", onChange)
      document.removeEventListener("webkitfullscreenchange", onChange)
    }
  }, [])

  function play() {
    const v = video.current
    if (!v) return
    if (ended) v.currentTime = 0
    setStarted(true)
    setEnded(false)
    setWaiting(true)
    void v.play().catch(() => setWaiting(false))
  }

  function toggle() {
    const v = video.current
    if (!v) return
    if (v.paused || v.ended) play()
    else v.pause()
  }

  function toggleMute() {
    const v = video.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  function changeVolume(value: number) {
    const v = video.current
    if (!v) return
    v.volume = value
    v.muted = value === 0
    setVolume(value)
    setMuted(v.muted)
  }

  function cycleRate() {
    const v = video.current
    if (!v) return
    const next = RATES[(RATES.indexOf(rate) + 1) % RATES.length]
    v.playbackRate = next
    setRate(next)
  }

  function toggleFullscreen() {
    const d = document as FullscreenDoc
    const el = box.current as FullscreenEl | null
    const v = video.current as FullscreenVideo | null
    if (!el || !v) return
    if (d.fullscreenElement ?? d.webkitFullscreenElement) {
      void (d.exitFullscreen?.() ?? d.webkitExitFullscreen?.())
    } else if (el.requestFullscreen) {
      void el.requestFullscreen().catch(() => undefined)
    } else if (el.webkitRequestFullscreen) {
      el.webkitRequestFullscreen()
    } else {
      v.webkitEnterFullscreen?.() // iPhone: only the native player can go fullscreen
    }
  }

  function seekTo(clientX: number) {
    const v = video.current
    const b = bar.current
    if (!v || !b || !duration) return
    const rect = b.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    v.currentTime = ratio * duration
    setTime(v.currentTime)
    setEnded(false)
  }

  const progress = duration ? Math.min(100, (time / duration) * 100) : 0
  const showBigPlay = !playing && !waiting

  return (
    <TooltipProvider delayDuration={200}>
      <div
        ref={box}
        onClick={toggle}
        className={cn(
          "group/player relative aspect-[9/16] w-full cursor-pointer select-none overflow-hidden bg-try-ink",
          fullscreen ? "rounded-none" : "rounded-3xl",
        )}
      >
        <video
          ref={video}
          src={src}
          poster={poster}
          title={title}
          aria-label={title}
          {...{ [TRY_VIDEO_ATTR]: "" }}
          playsInline
          preload="metadata"
          className={cn("size-full", fullscreen ? "object-contain" : "object-cover")}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) => {
            if (!dragging.current) setTime(e.currentTarget.currentTime)
          }}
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

        {waiting && started && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span
              role="status"
              aria-label={t("loading")}
              className="size-9 animate-spin rounded-full border-[3px] border-white/30 border-t-white"
            />
          </div>
        )}

        {showBigPlay && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center pb-10">
            <button
              type="button"
              aria-label={ended ? t("replay") : t("play")}
              onClick={(e) => {
                e.stopPropagation()
                play()
              }}
              className="pointer-events-auto flex size-16 items-center justify-center rounded-full bg-try-paper text-try-ink shadow-xl transition-transform hover:scale-105 [&_svg]:size-6"
            >
              {ended ? <RotateCcw /> : <Play className="translate-x-0.5 fill-current" />}
            </button>
          </div>
        )}

        {/* Controls bar: progress on top, buttons below. */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-x-0 bottom-0 cursor-default bg-gradient-to-t from-black/80 via-black/40 to-transparent px-2.5 pb-2 pt-8"
        >
          <div
            ref={bar}
            role="slider"
            tabIndex={0}
            aria-label={t("seek")}
            aria-valuemin={0}
            aria-valuemax={Math.round(duration) || 0}
            aria-valuenow={Math.round(time)}
            aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
            className="group/bar flex h-4 cursor-pointer touch-none items-center"
            onPointerDown={(e) => {
              dragging.current = true
              e.currentTarget.setPointerCapture(e.pointerId)
              seekTo(e.clientX)
            }}
            onPointerMove={(e) => {
              if (dragging.current) seekTo(e.clientX)
            }}
            onPointerUp={(e) => {
              dragging.current = false
              e.currentTarget.releasePointerCapture(e.pointerId)
            }}
            onPointerCancel={() => {
              dragging.current = false
            }}
            onKeyDown={(e) => {
              const v = video.current
              if (!v) return
              if (e.key === "ArrowRight") v.currentTime = Math.min(duration, v.currentTime + 2)
              else if (e.key === "ArrowLeft") v.currentTime = Math.max(0, v.currentTime - 2)
              else return
              setTime(v.currentTime)
              e.preventDefault()
            }}
          >
            <div className="relative h-1 w-full rounded-full bg-white/30 transition-[height] group-hover/bar:h-1.5">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-white"
                style={{ width: `${progress}%` }}
              />
              <div
                className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow"
                style={{ left: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mt-0.5 flex items-center gap-0.5">
            <IconButton label={playing ? t("pause") : t("play")} onClick={toggle}>
              {playing ? <Pause className="fill-current" /> : <Play className="fill-current" />}
            </IconButton>
            <span className="min-w-0 truncate px-1 text-[11px] font-medium tabular-nums text-white/90">
              {formatTime(time)} / {formatTime(duration)}
            </span>
            <span className="flex-1" />
            {fullscreen && (
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                aria-label={t("volume")}
                onChange={(e) => changeVolume(Number(e.target.value))}
                className="mr-1 w-20 accent-white"
              />
            )}
            <IconButton label={muted ? t("unmute") : t("mute")} onClick={toggleMute}>
              {muted ? <VolumeX /> : <Volume2 />}
            </IconButton>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  aria-label={t("speed")}
                  onClick={cycleRate}
                  className="flex h-7 min-w-8 shrink-0 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold tabular-nums text-white transition-colors hover:bg-white/20"
                >
                  {rate}x
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">{t("speed")}</TooltipContent>
            </Tooltip>
            <IconButton
              label={fullscreen ? t("exitFullscreen") : t("fullscreen")}
              onClick={toggleFullscreen}
            >
              {fullscreen ? <Minimize /> : <Maximize />}
            </IconButton>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
