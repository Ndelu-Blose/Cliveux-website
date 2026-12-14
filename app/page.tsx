import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ClientStrip } from "@/components/client-strip"
import { Services } from "@/components/services"
import { HomePricing } from "@/components/home-pricing"
import { QuickQuote } from "@/components/quick-quote"
import { HowItWorks } from "@/components/how-it-works"
import { Faq } from "@/components/faq"
import { ContactCard } from "@/components/contact-card"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ClientStrip />
        <Services />
        <HomePricing />
        <QuickQuote />
        <HowItWorks />
        <Faq />
        <ContactCard />
      </main>
      <Footer />
    </>
  )
}
