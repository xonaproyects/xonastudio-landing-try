"use client"

import { useLocale, useTranslations } from "next-intl"
import { ArrowUpRight, Copy, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { OPEN_URL, PROMPTS, type TryLocale } from "./try-config"
import { copyText, scrollToPrompt, useTryFlow } from "./try-flow"

/**
 * El botón principal cambia con el paso: bloqueado (mirá el video) → "Empezar gratis" (abre el
 * prompt) → "Copiar prompt" → "Abrir XonaStudio" (registro con el link de referido).
 */
export function FlowCta({
  className,
  lockedOnly = false,
}: {
  className?: string
  /** Solo el aviso de "mirá el video": el botón lo pone la barra fija (celular). */
  lockedOnly?: boolean
}) {
  const t = useTranslations("try")
  const locale = useLocale() as TryLocale
  const { stage, advance } = useTryFlow()

  if (stage === "locked") {
    return (
      <p
        className={cn(
          "inline-flex items-center gap-2 text-sm font-medium text-try-ink/60",
          className,
        )}
      >
        <Lock className="size-4 shrink-0" aria-hidden />
        {t("locked")}
      </p>
    )
  }

  if (lockedOnly) return null

  if (stage === "unlocked") {
    return (
      <Button
        size="lg"
        className={cn("animate-in fade-in zoom-in-95 duration-300", className)}
        onClick={() => {
          advance("prompt")
          scrollToPrompt()
        }}
      >
        {t("cta")}
      </Button>
    )
  }

  if (stage === "prompt") {
    return (
      <Button
        size="lg"
        className={className}
        onClick={async () => {
          await copyText(PROMPTS[locale] ?? PROMPTS.en)
          advance("copied")
        }}
      >
        <Copy />
        {t("prompt.copy")}
      </Button>
    )
  }

  return (
    <Button size="lg" className={className} asChild>
      <a href={OPEN_URL} target="_blank" rel="noopener noreferrer">
        {t("open")}
        <ArrowUpRight />
      </a>
    </Button>
  )
}

/** Barra fija abajo, solo celular y tablet; aparece cuando terminó el video. */
export function StickyCta() {
  const { stage } = useTryFlow()
  if (stage === "locked") return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-try-ink/10 bg-try-paper/90 px-4 py-3 backdrop-blur animate-in slide-in-from-bottom duration-300 lg:hidden">
      <FlowCta className="w-full" />
    </div>
  )
}

/** Botón claro para la tarjeta de cierre: lleva al prompt. */
export function ScrollToPromptLight({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <Button
      size="lg"
      variant="ghost"
      className={cn("bg-try-paper text-try-ink hover:bg-white hover:text-try-ink", className)}
      onClick={scrollToPrompt}
    >
      {children}
    </Button>
  )
}
