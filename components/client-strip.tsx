import Image from "next/image"

/** Real clients only. Add a logo here once a client has agreed to be shown. */
export function ClientStrip() {
  return (
    <section aria-label="Clients" className="border-y border-border/70 px-5 py-7 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4">
        <span className="text-sm text-muted-foreground">Trusted by local businesses including</span>
        <span className="flex items-center gap-8">
          <Image
            src="/clients/king-gee-lifestyle.png"
            alt="King Gee Lifestyle"
            width={939}
            height={558}
            sizes="96px"
            className="h-12 w-auto opacity-70 grayscale sm:h-14"
          />
          <span className="h-8 w-px bg-border" aria-hidden />
          <span className="flex flex-col items-start leading-none text-foreground/60" aria-label="Envision Strategies">
            <span className="text-base font-semibold uppercase tracking-[0.18em] sm:text-lg">Envision</span>
            <span className="mt-1 text-[0.55rem] font-medium uppercase tracking-[0.42em] text-muted-foreground">
              Strategies
            </span>
          </span>
        </span>
      </div>
    </section>
  )
}
