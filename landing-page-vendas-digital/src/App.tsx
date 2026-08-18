import { Header } from "@/components/layout/header"
import { StickyMobileCta } from "@/components/layout/sticky-mobile-cta"
import { Hero } from "@/components/sections/hero"
import { SocialProof } from "@/components/sections/social-proof"
import { Problem } from "@/components/sections/problem"
import { Solution } from "@/components/sections/solution"
import { WhatsIncluded } from "@/components/sections/whats-included"
import { Testimonials } from "@/components/sections/testimonials"
import { Offer } from "@/components/sections/offer"
import { Faq } from "@/components/sections/faq"
import { FinalCta } from "@/components/sections/final-cta"
import { Footer } from "@/components/sections/footer"

function App() {
  return (
    <div className="min-h-screen bg-white pb-20 sm:pb-0">
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <Problem />
        <Solution />
        <WhatsIncluded />
        <Testimonials />
        <Offer />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyMobileCta />
    </div>
  )
}

export default App
