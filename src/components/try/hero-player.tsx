"use client"

import { VideoPlayer } from "./video-player"
import { useTryFlow } from "./try-flow"

/** Video principal: al terminarlo se desbloquea el resto de la página. */
export function HeroPlayer(props: {
  src: string
  poster: string
  title: string
  className?: string
}) {
  const { advance } = useTryFlow()
  return <VideoPlayer {...props} onEnded={() => advance("unlocked")} />
}
