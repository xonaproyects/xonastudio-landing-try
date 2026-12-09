import type React from "react"

/** Shared helpers of the /try players. */

/** Every /try <video> carries this attribute so only one plays at a time. */
export const TRY_VIDEO_ATTR = "data-try-video"

export function pauseOtherVideos(current: HTMLVideoElement | null) {
  document.querySelectorAll<HTMLVideoElement>(`video[${TRY_VIDEO_ATTR}]`).forEach((el) => {
    if (el !== current && !el.paused) el.pause()
  })
}

/** 83.4 -> "1:23". */
export function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00"
  const s = Math.floor(seconds)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`
}

type FullscreenDoc = Document & {
  webkitFullscreenElement?: Element | null
  webkitExitFullscreen?: () => void
}
type FullscreenEl = HTMLElement & { webkitRequestFullscreen?: () => void }
type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void }

/** The element in fullscreen right now, if any. */
export function fullscreenElement() {
  const d = document as FullscreenDoc
  return d.fullscreenElement ?? d.webkitFullscreenElement ?? null
}

/** Enters fullscreen with the box (custom controls stay); on iPhone only the native player can. */
export function toggleFullscreen(box: HTMLElement | null, video: HTMLVideoElement | null) {
  const d = document as FullscreenDoc
  const el = box as FullscreenEl | null
  const v = video as FullscreenVideo | null
  if (!el || !v) return
  if (fullscreenElement()) {
    void (d.exitFullscreen?.() ?? d.webkitExitFullscreen?.())
  } else if (el.requestFullscreen) {
    void el.requestFullscreen().catch(() => undefined)
  } else if (el.webkitRequestFullscreen) {
    el.webkitRequestFullscreen()
  } else {
    v.webkitEnterFullscreen?.()
  }
}

/**
 * Attributes that make saving the file harder: no download in the native menu, no
 * picture-in-picture, no casting. It does not make it impossible (the URL is public).
 */
export const PROTECTED_VIDEO_PROPS = {
  controlsList: "nodownload noremoteplayback",
  disablePictureInPicture: true,
  disableRemotePlayback: true,
  onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
} as const
