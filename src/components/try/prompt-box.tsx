"use client"

import { useEffect, useRef, useState } from "react"
import { useLocale, useTranslations } from "next-intl"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  CHATGPT_URL,
  CLAUDE_URL,
  PROMPTS,
  REF_CODE,
  SIGNUP_URL,
  type TryLocale,
} from "./try-config"

export function PromptBox() {
  const t = useTranslations("try.prompt")
  const locale = useLocale() as TryLocale
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const prompt = PROMPTS[locale] ?? PROMPTS.en

  useEffect(() => () => clearTimeout(timer.current), [])

  const chatUrl = (() => {
    const url = new URL(SIGNUP_URL)
    if (REF_CODE) url.searchParams.set("ref", REF_CODE)
    return url.toString()
  })()

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt)
    } catch {
      const ta = document.createElement("textarea")
      ta.value = prompt
      document.body.appendChild(ta)
      ta.select()
      document.execCommand("copy")
      ta.remove()
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="prompt" className="relative z-10 mx-auto max-w-[860px] px-5 py-10 lg:py-16">
      <div className="rounded-[2rem] bg-try-ink p-5 text-try-paper shadow-[0_30px_70px_-30px_rgba(21,16,31,0.7)] lg:p-8">
        <h2 className="text-3xl font-extrabold tracking-[-0.03em] lg:text-4xl">{t("title")}</h2>
        <p className="mt-1 text-sm text-try-paper/60">{t("subtitle")}</p>
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4 lg:p-5">
          <p className="max-h-80 overflow-y-auto whitespace-pre-line font-mono text-[13px] leading-relaxed text-try-paper/90 lg:max-h-[26rem] lg:text-sm">
            {prompt}
          </p>
        </div>
        <Button
          variant="ghost"
          size="lg"
          className="mt-4 w-full bg-try-paper text-try-ink hover:bg-white hover:text-try-ink"
          onClick={copy}
          aria-live="polite"
        >
          {copied ? <Check /> : <Copy />}
          {copied ? t("copied") : t("copy")}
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
        <p className="mt-5 text-center text-sm">
          <a href={chatUrl} className="text-try-paper/60 underline underline-offset-4">
            {t("orChat")}
          </a>
        </p>
      </div>
    </section>
  )
}
