"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"

/**
 * Pasos de la página: primero se mira el video entero; recién ahí aparece "Empezar gratis",
 * que abre el prompt; copiado el prompt, el mismo botón pasa a "Abrir XonaStudio".
 * El paso alcanzado se guarda en el navegador para no volver a bloquear al que ya lo vio.
 */
export type TryStage = "locked" | "unlocked" | "prompt" | "copied"

const ORDER: TryStage[] = ["locked", "unlocked", "prompt", "copied"]
const KEY = "xs_try_stage"

type Flow = {
  stage: TryStage
  reached: (s: TryStage) => boolean
  advance: (s: TryStage) => void
}

const FlowContext = createContext<Flow | null>(null)

export function TryFlowProvider({ children }: { children: React.ReactNode }) {
  const [stage, setStage] = useState<TryStage>("locked")

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY) as TryStage | null
      if (saved && ORDER.includes(saved)) setStage(saved)
    } catch {}
  }, [])

  const advance = useCallback((next: TryStage) => {
    setStage((cur) => {
      if (ORDER.indexOf(next) <= ORDER.indexOf(cur)) return cur
      try {
        localStorage.setItem(KEY, next)
      } catch {}
      return next
    })
  }, [])

  const reached = useCallback((s: TryStage) => ORDER.indexOf(stage) >= ORDER.indexOf(s), [stage])

  return <FlowContext.Provider value={{ stage, reached, advance }}>{children}</FlowContext.Provider>
}

export function useTryFlow(): Flow {
  const flow = useContext(FlowContext)
  if (!flow) throw new Error("useTryFlow outside TryFlowProvider")
  return flow
}

/** Muestra sus hijos solo desde el paso indicado. */
export function FromStage({ stage, children }: { stage: TryStage; children: React.ReactNode }) {
  const { reached } = useTryFlow()
  return reached(stage) ? <>{children}</> : null
}

export function scrollToPrompt() {
  requestAnimationFrame(() =>
    document.getElementById("prompt")?.scrollIntoView({ behavior: "smooth", block: "start" }),
  )
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const ta = document.createElement("textarea")
    ta.value = text
    document.body.appendChild(ta)
    ta.select()
    document.execCommand("copy")
    ta.remove()
  }
}
