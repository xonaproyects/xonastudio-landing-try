"use client"

import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function scrollToPrompt() {
  document.getElementById("prompt")?.scrollIntoView({ behavior: "smooth", block: "start" })
}

/** Primary CTA: scrolls to the prompt box. */
export function ScrollToPromptButton({ className }: { className?: string }) {
  const t = useTranslations("try")
  return (
    <Button size="lg" className={className} onClick={scrollToPrompt}>
      {t("cta")}
    </Button>
  )
}

/** Secondary scroll button (paper pill) for use on the coloured closing card. */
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

/** Fixed bottom bar, phones and tablets only (the desktop hero has its own CTA). */
export function StickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-try-ink/10 bg-try-paper/90 px-4 py-3 backdrop-blur lg:hidden">
      <ScrollToPromptButton className="w-full" />
    </div>
  )
}
