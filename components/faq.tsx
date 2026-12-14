import { Plus } from "lucide-react"

const faqs = [
  { q: "Do I pay monthly?", a: "No. Packages are once-off. A monthly care plan is optional." },
  { q: "Do I own my website?", a: "Yes. Your domain, content and site are yours." },
  {
    q: "How long does it take?",
    a: "A Start website is usually live in 5–7 days. Bigger builds take 2 to 6 weeks.",
  },
  {
    q: "Can I upgrade later?",
    a: "Yes. Start small and add pages, a shop, bookings or systems when you need them.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="border-t border-border/70 bg-secondary/30 px-4 py-16 sm:px-6 sm:py-20 md:py-28 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-start gap-10 md:grid-cols-[1fr_1.4fr]">
        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">Common questions</h2>
        <div>
          {faqs.map((faq) => (
            <details key={faq.q} className="group border-t border-border py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {faq.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border transition-transform group-open:rotate-45">
                  <Plus className="h-4 w-4" aria-hidden />
                </span>
              </summary>
              <p className="mt-3 text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
