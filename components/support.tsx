"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, MessageCircle, Phone, MapPin, Send, Loader2 } from "lucide-react"

export function Support() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)

    setTimeout(() => {
      setSending(false)
      setSent(true)
      setFormData({ name: "", email: "", message: "" })
      setTimeout(() => setSent(false), 3000)
    }, 1500)
  }

  return (
    <section className="support-bg max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 animate-slideUp">
        <h3 className="text-3xl sm:text-4xl font-bold text-foreground">Help & Support</h3>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          We're here to help. Reach out to our support team with any questions
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Methods */}
        <div className="space-y-6">
          <Card
            className="p-8 space-y-4 hover:shadow-lg transition-shadow hover-lift animate-slideInUp"
            style={{ animationDelay: "0s" }}
          >
            <div className="flex items-start gap-4">
              <div className="p-4 rounded-lg bg-primary/10">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-2">Email Support</h4>
                <p className="text-muted-foreground text-sm mb-3">Get help via email within 24 hours</p>
                <a href="mailto:support@nutriscan.ai" className="text-primary font-medium hover:underline">
                  support@nutriscan.ai
                </a>
              </div>
            </div>
          </Card>

          <Card
            className="p-8 space-y-4 hover:shadow-lg transition-shadow hover-lift animate-slideInUp"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex items-start gap-4">
              <div className="p-4 rounded-lg bg-secondary/10">
                <Phone className="w-6 h-6 text-secondary" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-2">Phone Support</h4>
                <p className="text-muted-foreground text-sm mb-3">Call our team during business hours</p>
                <a href="tel:+1234567890" className="text-secondary font-medium hover:underline">
                  +91 9875378920
                </a>
              </div>
            </div>
          </Card>

          <Card
            className="p-8 space-y-4 hover:shadow-lg transition-shadow hover-lift animate-slideInUp"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="flex items-start gap-4">
              <div className="p-4 rounded-lg bg-chart-1/20">
                <MapPin className="w-6 h-6 text-chart-1" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-2">Office Location</h4>
                <p className="text-muted-foreground text-sm">
                  G1 Health Street
                  <br />
                  Wellness City, India 12345
                  <br />
                  India
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Contact Form */}
        <Card className="p-8 space-y-6 hover-lift animate-slideInUp" style={{ animationDelay: "0.4s" }}>
          <h4 className="text-2xl font-semibold text-foreground">Send us a Message</h4>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your name"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Message</label>
              <textarea
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Your message..."
                rows={5}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <Button
              type="submit"
              disabled={sending}
              className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground font-semibold gap-2"
            >
              {sending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send Message
                </>
              )}
            </Button>

            {sent && (
              <div className="p-4 bg-primary/10 rounded-lg text-primary text-sm font-medium text-center">
                Message sent successfully! We'll get back to you soon.
              </div>
            )}
          </form>
        </Card>
      </div>
    </section>
  )
}
