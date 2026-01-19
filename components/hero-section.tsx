"use client"

import { ArrowRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const handleScroll = () => {
    document.getElementById("analyzer")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="hero-bg max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/5" />

      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/25 via-accent/15 to-transparent rounded-full blur-3xl animate-float opacity-50" />
      <div
        className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-secondary/25 via-primary/15 to-transparent rounded-full blur-3xl animate-float opacity-50"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-accent/10 to-secondary/10 rounded-full blur-3xl animate-float opacity-30"
        style={{ animationDelay: "4s" }}
      />

      <div className="text-center space-y-8 relative z-10">
        {/* Badge with animation */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-white/20 to-white/10 border border-white/40 animate-slideUp hover:border-white/70 hover:shadow-lg hover:shadow-white/20 transition-all backdrop-blur-sm">
          <Zap className="w-4 h-4 text-white animate-pulse" />
          <span className="text-sm font-semibold text-white">Powered by AI Intelligence</span>
        </div>

        <div className="space-y-4 animate-slideUp" style={{ animationDelay: "0.1s" }}>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-balance text-white leading-tight drop-shadow-lg">
            Know Your Food's
            <span className="block text-white drop-shadow-lg relative inline-block mt-2">
              Nutritional Power
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-white blur-lg opacity-50" />
            </span>
          </h2>
          <p className="text-lg sm:text-xl text-white/95 max-w-2xl mx-auto text-balance leading-relaxed drop-shadow-md">
            Instantly analyze any food item and get comprehensive nutritional information including protein, calories,
            vitamins, minerals, and more with our AI-powered food analyzer.
          </p>
        </div>

        {/* CTA Buttons with animations */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slideUp"
          style={{ animationDelay: "0.2s" }}
        >
          <Button
            onClick={handleScroll}
            className="bg-white text-primary hover:bg-white hover:text-primary hover:shadow-2xl hover:shadow-white/50 gap-2 w-full sm:w-auto hover-lift font-bold px-8 py-6 text-lg group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Analyze Food Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
          <Button
            variant="outline"
            onClick={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}
            className="w-full sm:w-auto border-2 border-primary/70 text-primary hover:bg-primary/20 hover:border-primary font-semibold py-6 text-lg hover-lift bg-white/90"
          >
            View Food Gallery
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-8 max-w-md mx-auto">
          {[
            { value: "500+", label: "Foods Analyzed", color: "white", delay: "0.3s" },
            { value: "100%", label: "Accurate Data", color: "white", delay: "0.4s" },
            { value: "24/7", label: "Available", color: "white", delay: "0.5s" },
          ].map((stat) => (
            <div
              key={stat.value}
              className="space-y-1 p-4 rounded-lg bg-white/20 border border-white/40 animate-scaleIn hover:shadow-lg hover:shadow-white/20 hover-lift cursor-default backdrop-blur-sm"
              style={{ animationDelay: stat.delay }}
            >
              <p className="text-2xl sm:text-3xl font-black text-white">{stat.value}</p>
              <p className="text-xs sm:text-sm text-white/85 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
