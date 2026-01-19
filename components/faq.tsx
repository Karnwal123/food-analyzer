"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"

const FAQS = [
  {
    question: "How accurate is the food analysis?",
    answer:
      "Our AI-powered analysis uses advanced machine learning trained on thousands of food items. For best results, provide clear images and specific food names. The accuracy is typically 85-95% for common foods.",
  },
  {
    question: "Can I analyze cooked vs raw foods?",
    answer:
      "Yes! NutriScan AI can analyze both cooked and raw foods. The nutritional values differ based on cooking methods, and our AI accounts for this variation.",
  },
  {
    question: "Are all foods vegetarian-friendly?",
    answer:
      "Our featured gallery focuses on vegetarian foods, but the analyzer works with any food item. You can analyze any food and get nutritional information.",
  },
  {
    question: "Is my data private?",
    answer:
      "Yes, your privacy is our priority. We do not store personal data or food images. All analysis is done securely and data is not shared with third parties.",
  },
  {
    question: "What food items can I analyze?",
    answer:
      "You can analyze almost any food item including raw vegetables, cooked meals, packaged foods, and mixed dishes. For best results with mixed dishes, describe the ingredients.",
  },
  {
    question: "How do I track my nutrition over time?",
    answer:
      "Create a free account to save your analysis history and track your nutritional intake. You can generate weekly and monthly reports of your dietary habits.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="faq-bg max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 animate-slideUp">
        <h3 className="text-3xl sm:text-4xl font-bold text-foreground">Frequently Asked Questions</h3>
        <p className="text-lg text-muted-foreground">Find answers to common questions about NutriScan AI</p>
      </div>

      {/* FAQs */}
      <div className="space-y-4">
        {FAQS.map((faq, index) => (
          <Card
            key={index}
            className="p-6 cursor-pointer hover:border-primary/50 transition-colors hover-lift animate-slideInUp"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-foreground pr-4">{faq.question}</h4>
              <ChevronDown
                className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </div>
            {openIndex === index && <p className="text-muted-foreground mt-4 leading-relaxed">{faq.answer}</p>}
          </Card>
        ))}
      </div>

      {/* CTA */}
      <Card className="p-8 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 text-center space-y-4 hover-lift animate-slideInUp">
        <h4 className="text-2xl font-bold text-foreground">Still have questions?</h4>
        <p className="text-muted-foreground">
          Can't find the answer you're looking for? Our support team is here to help.
        </p>
      </Card>
    </section>
  )
}
