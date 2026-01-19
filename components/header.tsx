"use client"

import { Leaf, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface HeaderProps {
  setActiveSection: (section: string) => void
  activeSection: string
}

export function Header({ setActiveSection, activeSection }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-gradient-to-r from-background/80 via-background/90 to-background/80 border-b border-border/50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo with gradient */}
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setActiveSection("home")}>
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary via-accent to-secondary group-hover:shadow-lg group-hover:shadow-primary/40 transition-all">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                NutriScan AI
              </h1>
              <p className="text-xs text-muted-foreground">Food Analyzer</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {[
              { id: "home", label: "Home" },
              { id: "how-to", label: "How to Use" },
              { id: "faq", label: "FAQ" },
              { id: "support", label: "Support" },
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => setActiveSection(nav.id)}
                className={`text-sm font-medium transition-all relative group ${
                  activeSection === nav.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {nav.label}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-primary to-accent transition-all ${
                    activeSection === nav.id ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Get Started Button */}
          <Button
            onClick={() => {
              setActiveSection("home")
              setTimeout(() => {
                document.getElementById("analyzer")?.scrollIntoView({ behavior: "smooth" })
              }, 100)
            }}
            className="hidden md:inline-flex bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/40 text-primary-foreground hover-lift font-semibold"
          >
            Get Started
          </Button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 animate-slideUp border-t border-border/50 pt-4">
            {[
              { id: "home", label: "Home" },
              { id: "how-to", label: "How to Use" },
              { id: "faq", label: "FAQ" },
              { id: "support", label: "Support" },
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => {
                  setActiveSection(nav.id)
                  setMobileMenuOpen(false)
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg transition-all ${
                  activeSection === nav.id
                    ? "bg-gradient-to-r from-primary/20 to-accent/20 text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-primary/10"
                }`}
              >
                {nav.label}
              </button>
            ))}
            <Button
              onClick={() => {
                setActiveSection("home")
                setMobileMenuOpen(false)
                setTimeout(() => {
                  document.getElementById("analyzer")?.scrollIntoView({ behavior: "smooth" })
                }, 100)
              }}
              className="w-full bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/40 text-primary-foreground font-semibold"
            >
              Get Started
            </Button>
          </div>
        )}
      </nav>
    </header>
  )
}
