import { Navbar } from "../components/layout/Navbar"
import { HeroSection } from "../components/landing/HeroSection"
import { FeaturesSection } from "../components/landing/FeaturesSection"

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
      </main>
    </div>
  )
}
