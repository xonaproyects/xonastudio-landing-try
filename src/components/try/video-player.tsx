"use client"

import { useEffect, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  PROTECTED_VIDEO_PROPS,
  TRY_VIDEO_ATTR,
  fullscreenElement,
  pauseOtherVideos,
  toggleFullscreen,
} from "./player-utils"
import { Watermark } from "./watermark"

/** How long the controls stay on screen after a tap while the video plays. */
const HIDE_AFTER_MS = 2500

/**
 * Hero player (9:16). Big play at the start: one tap and it plays with sound. While it plays
 * there are no controls; a tap shows pause, mute and fullscreen for a moment, another tap hides
 * them. Paused or ended, they stay.
 */
export function VideoPlayer({
  src,
  poster,
  title,
  className,
  onEnded,
}: {
  src: string
  poster: string
  title: string
  className?: string
  /** Se llama cuando el video llega al final. */
  onEnded?: () => void
}) {
  const t = useTranslations("try.player")
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const [muted, setMuted] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [controls, setControls] = useState(false)

  useEffect(() => () => clearTimeout(hideTimer.current), [])

  useEffect(() => {
    const onChange = () => setFullscreen(fullscreenElement() === box.current)
    document.addEventListener("fullscreenchange", onChange)
    document.addEventListener("webkitfullscreenchange", onChange)
    return () => {
      document.removeEventListener("fullscreenchange", onChange)
      document.removeEventListener("webkitfullscreenchange", onChange)
    }
  }, [])

  /** Shows the controls; while playing they hide again after a moment. */
  function showControls() {
    setControls(true)
    clearTimeout(hideTimer.current)
    if (!video.current?.paused) {
      hideTimer.current = setTimeout(() => setControls(false), HIDE_AFTER_MS)
    }
  }

  function hideControls() {
    clearTimeout(hideTimer.current)
    setControls(false)
  }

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
    hideControls()
    void v.play().catch(() => setWaiting(false))
  }

  function togglePlay() {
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

  /** Tap on the video: before the start it plays; after, it shows or hides the controls. */
  function onSurfaceClick() {
    if (!started || ended) return play()
    if (!playing) return
    if (controls) hideControls()
    else showControls()
  }

  const idle = !started || ended
  const overlayVisible = started && !ended && (controls || !playing) && !waiting

  /** Runs a control action and keeps the controls on screen. */
  const act = (fn: () => void) => (e: React.MouseEvent) => {
    e.stopPropagation()
    fn()
    showControls()
  }

  return (
    <div
      ref={box}
      onClick={onSurfaceClick}
      className={cn(
        "relative mx-auto aspect-[9/16] w-full cursor-pointer select-none overflow-hidden bg-try-ink",
        fullscreen
          ? "max-h-none max-w-none rounded-none"
          : "rounded-[14px] shadow-[0_30px_80px_-20px_rgba(21,16,31,0.55)] ring-[6px] ring-inset ring-try-ink",
        !fullscreen && className,
      )}
    >
      <video
        ref={video}
        src={src}
        poster={poster}
        title={title}
        aria-label={title}
        {...{ [TRY_VIDEO_ATTR]: "" }}
        {...PROTECTED_VIDEO_PROPS}
        playsInline
        preload="metadata"
        className={cn("size-full", fullscreen ? "object-contain" : "rounded-[10px] object-cover")}
        onPlay={() => {
          pauseOtherVideos(video.current)
          setPlaying(true)
          setEnded(false)
        }}
        onPause={() => {
          setPlaying(false)
          clearTimeout(hideTimer.current)
        }}
        onPlaying={() => setWaiting(false)}
        onWaiting={() => setWaiting(true)}
        onCanPlay={() => setWaiting(false)}
        onEnded={() => {
          setEnded(true)
          setPlaying(false)
          hideControls()
          onEnded?.()
        }}
      />

      <Watermark />

      {waiting && started && !ended && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span
            role="status"
            aria-label={t("loading")}
            className="size-9 animate-spin rounded-full border-[3px] border-white/30 border-t-white"
          />
        </div>
      )}

      {/* Start and end: the big play / replay. */}
      {idle && !waiting && (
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

      {/* While playing: hidden until a tap. */}
      <div
        className={cn(
          "absolute inset-0 bg-black/25 transition-opacity duration-200",
          overlayVisible ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            aria-label={playing ? t("pause") : t("play")}
            onClick={act(togglePlay)}
            className="flex size-16 items-center justify-center rounded-full bg-try-paper/95 text-try-ink shadow-xl transition-transform hover:scale-105 [&_svg]:size-7"
          >
            {playing ? (
              <Pause className="fill-current" />
            ) : (
              <Play className="translate-x-0.5 fill-current" />
            )}
          </button>
        </div>
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button
            type="button"
            aria-label={muted ? t("unmute") : t("mute")}
            title={muted ? t("unmute") : t("mute")}
            onClick={act(toggleMute)}
            className="flex size-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/70 [&_svg]:size-5"
          >
            {muted ? <VolumeX /> : <Volume2 />}
          </button>
          <button
            type="button"
            aria-label={fullscreen ? t("exitFullscreen") : t("fullscreen")}
            title={fullscreen ? t("exitFullscreen") : t("fullscreen")}
            onClick={act(() => toggleFullscreen(box.current, video.current))}
            className="flex size-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition-colors hover:bg-black/70 [&_svg]:size-5"
          >
            {fullscreen ? <Minimize /> : <Maximize />}
          </button>
        </div>
      </div>
    </div>
  )
}
