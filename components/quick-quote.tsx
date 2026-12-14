"use client";

import { useState } from "react"
import { AnimateOnScroll } from "@/components/animate-on-scroll"
import { WhatsAppIcon } from "@/components/social-links"
import { whatsappUrl } from "@/lib/contact"
import { track } from "@/lib/analytics"
import { cn } from "@/lib/utils"

const needs = ["A new website", "Fix my current site", "Business email", "A business system"]
const kinds = ["Salon or beauty", "Food", "Trades", "Retail", "Other"]

function Chips({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: number
  onChange: (index: number) => void
}) {
  return (
    <fieldset className="flex flex-col gap-2.5">
      <legend className="mb-2.5 text-sm text-white/65">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option, index) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === index}
            onClick={() => onChange(index)}
            className={cn(
              "rounded-full border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              value === index
                ? "border-white bg-white text-neutral-900"
                : "border-white/20 text-white/85 hover:border-white/50"
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export function QuickQuote() {
  const [need, setNeed] = useState(0)
  const [kind, setKind] = useState(0)
  const message = `Hi CliveUX 👋\n\nI need ${needs[need].toLowerCase()} for my ${kinds[kind].toLowerCase()} business. Can you send me a plan and price?`

  return (
    <section id="quote" className="bg-neutral-950 px-4 py-16 text-white sm:px-6 sm:py-20 md:py-24 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-14">
        <AnimateOnScroll direction="up">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Quick quote</p>
          <h2 className="text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">
            Tell us what you need in two taps.
          </h2>
          <p className="mt-5 text-white/65">
            We&apos;ll open WhatsApp with your message ready to send. You&apos;ll get a plan and price within 24 hours.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll direction="up" delay={120}>
          <div className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
            <Chips label="1. What do you need?" options={needs} value={need} onChange={setNeed} />
            <Chips label="2. What kind of business?" options={kinds} value={kind} onChange={setKind} />
            <p className="whitespace-pre-line rounded-xl bg-black/40 px-4 py-3.5 text-sm text-white/80">
              {message.replace("Hi CliveUX 👋\n\n", "")}
            </p>
            <a
              href={whatsappUrl(message)}
              target="_blank"
              rel="noreferrer"
              onClick={() => track("quick_quote_send", { need: needs[need], kind: kinds[kind] })}
              className="inline-flex h-12 items-center justify-center gap-2 self-start rounded-full bg-[#25D366] px-7 font-semibold text-neutral-950 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Send on WhatsApp
            </a>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}
