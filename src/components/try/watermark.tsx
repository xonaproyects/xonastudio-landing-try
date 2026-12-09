/** Mark over the players (it also stays in fullscreen, which shows the whole box). */
export function Watermark() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute left-3 top-3 z-[1] select-none rounded-full bg-black/25 px-2.5 py-1 text-[11px] font-extrabold tracking-tight text-white/80 backdrop-blur-sm"
    >
      XonaStudio
    </span>
  )
}
