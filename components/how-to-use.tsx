"use client"

import { Card } from "@/components/ui/card"
import { Upload, Type, Zap, BarChart3 } from "lucide-react"

const STEPS = [
  {
    icon: Upload,
    title: "Upload or Describe",
    description: "Upload a photo of your food or type its name in the search box",
    color: "primary",
  },
  {
    icon: Zap,
    title: "AI Analysis",
    description: "Our AI instantly analyzes the food and recognizes its components",
    color: "accent",
  },
  {
    icon: BarChart3,
    title: "Get Results",
    description: "Receive detailed nutritional information including macros and micros",
    color: "secondary",
  },
  {
    icon: Type,
    title: "Track & Analyze",
    description: "Use the data to make informed dietary decisions",
    color: "chart-1",
  },
]

export function HowToUse() {
  return (
    <section className="how-to-bg max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 animate-slideUp">
        <h3 className="text-3xl sm:text-4xl font-bold text-foreground">How to Use NutriScan AI</h3>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Follow these simple steps to analyze your food and get nutritional insights
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {STEPS.map((step, index) => {
          const Icon = step.icon
          const colorClass =
            step.color === "primary"
              ? "text-primary"
              : step.color === "accent"
                ? "text-accent"
                : step.color === "secondary"
                  ? "text-secondary"
                  : "text-chart-1"
          const bgColorClass =
            step.color === "primary"
              ? "bg-primary/10"
              : step.color === "accent"
                ? "bg-accent/10"
                : step.color === "secondary"
                  ? "bg-secondary/10"
                  : "bg-chart-1/10"

          return (
            <Card
              key={index}
              className="p-8 space-y-4 hover:shadow-lg transition-shadow hover-lift animate-slideInUp"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex items-start gap-4">
                <div className={`${bgColorClass} p-4 rounded-lg flex-shrink-0`}>
                  <Icon className={`w-6 h-6 ${colorClass}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-3xl font-bold text-primary">Step {index + 1}</span>
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-2">{step.title}</h4>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Tips Section */}
      <Card className="p-8 space-y-4 bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 hover-lift animate-slideInUp">
        <h4 className="text-xl font-semibold text-foreground">Pro Tips</h4>
        <ul className="space-y-3 text-muted-foreground">
          <li className="flex gap-3">
            <span className="text-primary font-bold">•</span>
            <span>For best results, upload clear, well-lit photos of your food</span>
          </li>
          <li className="flex gap-3">
            <span className="text-primary font-bold">•</span>
            <span>Include portion size for more accurate calorie calculations</span>
          </li>
          <li className="flex gap-3">
            <span className="text-primary font-bold">•</span>
            <span>Use specific food names for better nutritional data</span>
          </li>
          <li className="flex gap-3">
            <span className="text-primary font-bold">•</span>
            <span>Compare multiple foods to plan balanced meals</span>
          </li>
        </ul>
      </Card>
    </section>
  )
}
