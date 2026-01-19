"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FoodGallery } from "@/components/food-gallery"
import { AnalyzerSection } from "@/components/analyzer-section"
import { HowToUse } from "@/components/how-to-use"
import { FAQ } from "@/components/faq"
import { Support } from "@/components/support"
import { Footer } from "@/components/footer"

export default function Home() {
  const [activeSection, setActiveSection] = useState("home")

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      <Header setActiveSection={setActiveSection} activeSection={activeSection} />

      {activeSection === "home" && (
        <>
          <HeroSection />
          <FoodGallery />
          <AnalyzerSection />
        </>
      )}

      {activeSection === "how-to" && <HowToUse />}
      {activeSection === "faq" && <FAQ />}
      {activeSection === "support" && <Support />}

      <Footer setActiveSection={setActiveSection} />
    </main>
  )
}
