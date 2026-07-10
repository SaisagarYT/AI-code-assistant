import { Navbar } from "../components/layout/Navbar"
import { Footer } from "../components/layout/Footer"
import { HeroSection } from "../components/landing/HeroSection"
import { FeaturesSection } from "../components/landing/FeaturesSection"
import { HowItWorksSection } from "../components/landing/HowItWorksSection"
import { StatsSection } from "../components/landing/StatsSection"

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-brand-black text-white">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <StatsSection />
      </main>
      <Footer />
    </div>
  )
}
