"use client";

import Link from "next/link"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimateOnScroll, AnimateOnScrollStagger } from "@/components/animate-on-scroll"
import { packages } from "@/content/packages"
import { whatsappUrl } from "@/lib/contact"
import { track } from "@/lib/analytics"
import { cn } from "@/lib/utils"

/** Short summary per package for the homepage. The full lists live on /packages. */
const summaries: Record<string, { bestFor: string; delivery: string; items: string[]; popular?: boolean }> = {
  "Package 1": {
    bestFor: "New businesses",
    delivery: "Live in 5–7 days",
    items: ["1–3 page website", "WhatsApp button + contact form", "Hosting + domain included"],
  },
  "Package 2": {
    bestFor: "Established SMMEs",
    delivery: "Live in 7–14 days",
    popular: true,
    items: ["4–7 pages", "Quote request form", "On-page SEO + gallery"],
  },
  "Package 3": {
    bestFor: "Growing teams",
    delivery: "Live in 3–6 weeks",
    items: ["Bookings, orders or staff system", "Logins + user roles", "Dashboards + reporting"],
  },
  "Package 4": {
    bestFor: "Complex needs",
    delivery: "Scoped per project",
    items: ["Integrations with your tools", "Custom apps or portals", "Phased, milestone payments"],
  },
}

export function HomePricing() {
  return (
    <section id="pricing" className="px-4 py-16 sm:px-6 sm:py-20 md:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimateOnScroll direction="up">
          <div className="mb-10 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">
              Clear prices. <span className="text-accent-display">No surprises.</span>
            </h2>
            <p className="max-w-md text-muted-foreground">
              Once-off prices. Pay 50% to start and 50% at launch. Hosting and domain management included.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScrollStagger className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" direction="up" stagger={90}>
          {packages.map((pkg) => {
            const info = summaries[pkg.key]
            const dark = Boolean(info.popular)
            const message = pkg.price
              ? `I'm interested in the ${pkg.title} package (from ${pkg.price}).`
              : `I'd like a quote for a ${pkg.title} project.`
            return (
              <article
                key={pkg.key}
                className={cn(
                  "flex h-full flex-col gap-3 rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
                  dark ? "border-foreground bg-foreground text-background" : "border-border bg-background"
                )}
              >
                <div className="flex min-h-6 items-center justify-between">
                  <span className="text-sm opacity-65">{info.bestFor}</span>
                  {info.popular && (
                    <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold tracking-wider text-accent-foreground">
                      POPULAR
                    </span>
                  )}
                </div>
                <h3 className="text-2xl font-semibold tracking-tight">{pkg.title}</h3>
                <div>
                  {pkg.price ? (
                    <>
                      <span className="text-sm opacity-60">from </span>
                      <span className="text-4xl font-semibold tracking-tight">{pkg.price}</span>
                    </>
                  ) : (
                    <span className="text-4xl font-semibold tracking-tight">Quoted</span>
                  )}
                </div>
                <span className="text-sm opacity-70">{info.delivery}</span>
                <ul className={cn("mt-1 space-y-2 border-t pt-4 text-[15px]", dark ? "border-white/15" : "border-border")}>
                  {info.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent" strokeWidth={3} aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  size="lg"
                  variant={dark ? "brandOutline" : "brand"}
                  className={cn("mt-auto w-full", dark && "border-background bg-background text-foreground hover:bg-background")}
                >
                  <a
                    href={whatsappUrl(`Hi CliveUX 👋\n\n${message}`)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => track("pricing_choose_click", { package: pkg.title })}
                  >
                    {pkg.price ? `Choose ${pkg.title}` : "Get a quote"}
                  </a>
                </Button>
              </article>
            )
          })}
        </AnimateOnScrollStagger>

        <p className="mt-8 text-center text-[15px] text-muted-foreground">
          Add-ons any time: business email, bookings, WhatsApp assistant, Google Business Profile.{" "}
          <Link href="/packages" className="font-semibold text-foreground underline-offset-4 hover:underline">
            Compare packages in full
          </Link>
        </p>
      </div>
    </section>
  )
}
