"use client";

import type { ReactNode } from "react"
import Link from "next/link"
import { Check, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimateOnMount } from "@/components/animate-on-mount"
import { WhatsAppIcon } from "@/components/social-links"
import { packages } from "@/content/packages"

const startingPrice = packages[0].price

/** Dot texture that fades out behind the headline so the copy stays clean. */
function HeroBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(var(--color-foreground)_1px,transparent_1.2px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_62%_58%_at_50%_40%,transparent_35%,black_100%)]" />
    </div>
  )
}

function FloatingCard({
  className,
  icon,
  label,
}: {
  className: string
  icon: ReactNode
  label: string
}) {
  return (
    <div
      className={`absolute z-20 hidden items-center gap-3 whitespace-nowrap rounded-2xl border border-border bg-background px-4 py-3 text-left text-sm font-semibold shadow-[0_20px_40px_-20px_rgba(0,0,0,0.35)] motion-safe:animate-[hero-bob_5.5s_ease-in-out_infinite] lg:flex ${className}`}
    >
      {icon}
      {label}
    </div>
  )
}

/** Laptop and phone showing an example site, with the results a site brings floating around it. */
function DeviceShowcase() {
  return (
    <div aria-hidden className="relative mx-auto mt-14 w-full max-w-5xl sm:mt-16">
      <div className="absolute inset-x-[8%] inset-y-[10%] -z-10 rounded-full bg-accent/25 blur-3xl" />

      <FloatingCard
        className="-left-20 top-20"
        icon={
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366]">
            <WhatsAppIcon className="h-5 w-5 text-white" />
          </span>
        }
        label="New WhatsApp enquiry"
      />
      <FloatingCard
        className="-right-24 -top-8 [animation-delay:0.8s]"
        icon={
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground">
            <Check className="h-4 w-4 text-background" strokeWidth={3} />
          </span>
        }
        label="Booking confirmed"
      />
      <FloatingCard
        className="-left-12 bottom-16 [animation-delay:1.6s]"
        icon={
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15">
            <Search className="h-4 w-4 text-accent-text" strokeWidth={2.5} />
          </span>
        }
        label="#2 on Google"
      />

      {/* Laptop */}
      <div className="relative z-10 rounded-t-2xl bg-[#1A1A1A] px-2.5 pt-2.5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)] sm:px-3 sm:pt-3">
        <div className="overflow-hidden rounded-t-lg bg-[#FAFAFA] text-left">
          <div className="flex items-center justify-between border-b border-black/5 px-4 py-2.5 text-[11px] text-neutral-500 sm:px-5 sm:py-3 sm:text-xs">
            <strong className="text-sm text-neutral-900">Thandi Studio</strong>
            <span className="hidden sm:inline">Services · Prices · Book</span>
          </div>
          <div className="grid sm:grid-cols-2">
            <div className="flex flex-col gap-3 px-5 py-8 sm:px-8 sm:py-10">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-text">Umhlanga</span>
              <span className="text-3xl font-semibold leading-[1.05] tracking-tight text-neutral-900 sm:text-4xl">
                Hair that turns heads.
              </span>
              <span className="mt-2 self-start rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white">
                Book a chair
              </span>
            </div>
            <div className="relative hidden min-h-[260px] overflow-hidden bg-gradient-to-br from-[#EDE6D8] via-[#E2D6C0] to-[#CDB892] sm:block">
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/30" />
              <div className="absolute bottom-6 left-8 h-24 w-24 rounded-full bg-white/25" />
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 mx-[-3%] h-3 rounded-b-2xl bg-neutral-300 sm:h-3.5" />

      {/* Phone */}
      <div className="absolute -bottom-2 right-0 z-30 hidden h-64 w-32 rounded-[22px] bg-[#1A1A1A] p-2 shadow-[0_30px_50px_-24px_rgba(0,0,0,0.55)] md:block">
        <div className="flex h-full flex-col gap-2 rounded-[15px] bg-white px-2.5 py-3.5 text-left">
          <span className="text-[10px] font-bold text-neutral-900">Thandi Studio</span>
          <span className="text-[15px] font-semibold leading-tight tracking-tight text-neutral-900">
            Hair that turns heads.
          </span>
          <span className="h-16 rounded-lg bg-gradient-to-br from-[#EDE6D8] to-[#CDB892]" />
          <span className="mt-auto flex items-center justify-center gap-1 rounded-full bg-[#25D366] py-1.5 text-[10px] font-semibold text-white">
            <WhatsAppIcon className="h-3 w-3" />
            WhatsApp us
          </span>
        </div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <HeroBackdrop />
      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-[calc(var(--header-height)+3.5rem)] sm:px-6 sm:pb-20 sm:pt-[calc(var(--header-height)+5rem)] lg:px-8 lg:pt-[calc(var(--header-height)+6.5rem)]">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <AnimateOnMount direction="up" delay={60}>
            <h1 className="text-balance text-[3.25rem] font-semibold leading-[0.98] tracking-[-0.05em] sm:text-7xl lg:text-[6.75rem]">
              Websites that
              <span className="block text-accent-display">win clients.</span>
            </h1>
          </AnimateOnMount>

          <AnimateOnMount direction="up" delay={180}>
            <p className="mt-6 text-lg text-muted-foreground sm:mt-8 sm:text-xl">
              For South African small businesses.{startingPrice ? ` From ${startingPrice}.` : ""}
            </p>
          </AnimateOnMount>

          <AnimateOnMount direction="up" delay={300}>
            <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
              <Button size="lg" variant="brand" asChild className="h-14 w-full px-9 text-base sm:w-auto">
                <Link href="#quote">Get a quick quote</Link>
              </Button>
              <Button size="lg" variant="brandOutline" asChild className="h-14 w-full px-9 text-base sm:w-auto">
                <Link href="#pricing">See pricing</Link>
              </Button>
            </div>
          </AnimateOnMount>
        </div>

        <AnimateOnMount direction="up" delay={420}>
          <DeviceShowcase />
          <p className="mt-5 text-center text-xs text-muted-foreground">Example design for a local salon</p>
        </AnimateOnMount>
      </div>
    </section>
  )
}
