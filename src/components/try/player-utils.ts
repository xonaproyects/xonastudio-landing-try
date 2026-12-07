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
