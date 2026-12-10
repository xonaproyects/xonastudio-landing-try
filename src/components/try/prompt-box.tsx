"use client"

import { useEffect, useRef, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { ArrowUpRight, Check, Copy, Link2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CHATGPT_URL, CLAUDE_URL, MCP_URL, OPEN_URL, PROMPTS, type TryLocale } from "./try-config"
import { copyText, useTryFlow } from "./try-flow"

/** Copia un texto y muestra "copiado" un momento. */
function useCopied() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy(text: string) {
    await copyText(text)
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }
  return { copied, copy }
}

export function PromptBox() {
  const t = useTranslations("try.prompt")
  const tt = useTranslations("try")
  const locale = useLocale() as TryLocale
  const { advance } = useTryFlow()
  const prompt = useCopied()
  const mcp = useCopied()
  const text = PROMPTS[locale] ?? PROMPTS.en

  return (
    <section
      id="prompt"
      className="relative z-10 mx-auto max-w-[860px] scroll-mt-4 px-5 py-10 animate-in fade-in slide-in-from-bottom-4 duration-500 lg:py-16"
    >
      <div className="rounded-[2rem] bg-try-ink p-5 text-try-paper shadow-[0_30px_70px_-30px_rgba(21,16,31,0.7)] lg:p-8">
        <h2 className="text-3xl font-extrabold tracking-[-0.03em] lg:text-4xl">{t("title")}</h2>
        <p className="mt-1 text-sm text-try-paper/60">{t("subtitle")}</p>
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4 lg:p-5">
          <p className="max-h-72 overflow-y-auto whitespace-pre-line font-mono text-[13px] leading-relaxed text-try-paper/90 lg:max-h-[26rem] lg:text-sm">
            {text}
          </p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Button
            variant="ghost"
            size="lg"
            className="bg-try-paper text-try-ink hover:bg-white hover:text-try-ink"
            onClick={async () => {
              await prompt.copy(text)
              advance("copied")
            }}
            aria-live="polite"
          >
            {prompt.copied ? <Check /> : <Copy />}
            {prompt.copied ? t("copied") : t("copy")}
          </Button>
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="bg-try-mint text-try-ink hover:bg-try-mint/85 hover:text-try-ink"
          >
            <a href={OPEN_URL} target="_blank" rel="noopener noreferrer">
              {tt("open")}
              <ArrowUpRight />
            </a>
          </Button>
        </div>
        <p className="mt-2 text-center text-xs text-try-paper/50">{t("openHint")}</p>

        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="text-sm font-bold">{t("aiTitle")}</p>
          <p className="mt-1 text-sm text-try-paper/60">{t("aiDesc")}</p>
          <Button
            variant="ghost"
            className="mt-3 w-full bg-white/10 text-try-paper hover:bg-white/20 hover:text-try-paper"
            onClick={() => mcp.copy(MCP_URL)}
            aria-live="polite"
          >
            {mcp.copied ? <Check /> : <Link2 />}
            {mcp.copied ? t("mcpCopied") : t("copyMcp")}
          </Button>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {[
              { href: CLAUDE_URL, label: t("openClaude") },
              { href: CHATGPT_URL, label: t("openChatgpt") },
            ].map((link) => (
              <Button
                key={link.href}
                asChild
                variant="ghost"
                className="bg-white/10 text-try-paper hover:bg-white/20 hover:text-try-paper"
              >
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
