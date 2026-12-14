import { AnimateOnScroll, AnimateOnScrollStagger } from "@/components/animate-on-scroll"

const steps = [
  { title: "Tell us about your business", body: "A quick WhatsApp, email or call." },
  { title: "Get a clear plan + price", body: "We find the real problem and quote once." },
  { title: "We build", body: "You see progress and give feedback as we go." },
  { title: "Launch + support", body: "We go live, show you how it works and stay on call." },
]

export function HowItWorks() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 md:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimateOnScroll direction="up">
          <h2 className="mb-12 text-center text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">How it works</h2>
        </AnimateOnScroll>
        <AnimateOnScrollStagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4" direction="up" stagger={90}>
          {steps.map((step, index) => (
            <div key={step.title} className="flex flex-col gap-2.5">
              <span className="text-5xl font-light leading-none text-neutral-300">
                {(index + 1).toString().padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-[15px] text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </AnimateOnScrollStagger>
      </div>
    </section>
  )
}
