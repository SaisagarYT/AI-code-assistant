import { Navbar } from "../components/layout/Navbar"
import { HeroSection } from "../components/landing/HeroSection"

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Navbar />
      <main>
        <HeroSection />
      </main>
    </div>
  )
}
