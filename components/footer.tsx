"use client"

import { useState } from "react"
import { Leaf, Mail, MapPin, Phone, Shield, FileText, BookOpen, Code } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface FooterProps {
  setActiveSection: (section: string) => void
}

export function Footer({ setActiveSection }: FooterProps) {
  const [openDialog, setOpenDialog] = useState<string | null>(null)

  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">NutriScan AI</h3>
                <p className="text-xs text-muted-foreground">Food Analyzer</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Professional nutrition analysis powered by artificial intelligence
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => setActiveSection("home")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveSection("how-to")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  How to Use
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveSection("faq")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveSection("support")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Support
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => setOpenDialog("privacy")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => setOpenDialog("terms")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  onClick={() => setOpenDialog("blog")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => setOpenDialog("api")}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  API Documentation
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                <a href="mailto:support@nutriscan.ai" className="hover:text-foreground transition-colors">
                  support@nutriscan.ai
                </a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <a href="tel:+1234567890" className="hover:text-foreground transition-colors">
                  +91 9875378920
                </a>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>G1 Health Street, Wellness City, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border" />

        {/* Bottom Footer */}
        <div className="flex justify-center items-center text-sm text-muted-foreground">
          <p>&copy; 2026 NutriScan AI. All rights reserved.</p>
        </div>
      </div>

      {/* Privacy Policy Dialog */}
      <Dialog open={openDialog === "privacy"} onOpenChange={() => setOpenDialog(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-primary to-accent">
                <Shield className="w-6 h-6 text-primary-foreground" />
              </div>
              <DialogTitle className="text-2xl">Privacy Policy</DialogTitle>
            </div>
            <DialogDescription className="text-left space-y-4 mt-4">
              <p className="text-base text-foreground">
                At NutriScan AI, we take your privacy seriously. This policy outlines how we collect, use, and protect your personal information.
              </p>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">Information We Collect</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Food images you upload for analysis</li>
                  <li>Search queries and food names you enter</li>
                  <li>Usage data and analytics</li>
                  <li>Account information (if registered)</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">How We Use Your Data</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Provide accurate nutritional analysis</li>
                  <li>Improve our AI models and services</li>
                  <li>Personalize your experience</li>
                  <li>Send important updates (with your consent)</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">Data Protection</h4>
                <p className="text-muted-foreground">
                  We implement industry-standard security measures to protect your data. Images are processed securely and not stored permanently unless you choose to save them to your account.
                </p>
              </div>

              <p className="text-sm text-muted-foreground italic">
                Last updated: January 2026
              </p>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      {/* Terms of Service Dialog */}
      <Dialog open={openDialog === "terms"} onOpenChange={() => setOpenDialog(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-secondary to-accent">
                <FileText className="w-6 h-6 text-primary-foreground" />
              </div>
              <DialogTitle className="text-2xl">Terms of Service</DialogTitle>
            </div>
            <DialogDescription className="text-left space-y-4 mt-4">
              <p className="text-base text-foreground">
                Welcome to NutriScan AI! By using our service, you agree to these terms and conditions.
              </p>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">Service Usage</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>NutriScan AI provides nutritional information for educational purposes</li>
                  <li>Results should not replace professional medical or dietary advice</li>
                  <li>You must be 13 years or older to use this service</li>
                  <li>You are responsible for the accuracy of food names you provide</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">Acceptable Use</h4>
                <p className="text-muted-foreground">
                  Users agree not to misuse the service, upload inappropriate content, or attempt to reverse-engineer our AI models. We reserve the right to suspend accounts that violate these terms.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">Limitation of Liability</h4>
                <p className="text-muted-foreground">
                  NutriScan AI is provided "as is" without warranties. We strive for accuracy but cannot guarantee 100% precision in all nutritional analyses. Always consult healthcare professionals for medical decisions.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">Intellectual Property</h4>
                <p className="text-muted-foreground">
                  All content, designs, and AI models are proprietary to NutriScan AI. Users retain rights to their uploaded images but grant us license to process them for analysis.
                </p>
              </div>

              <p className="text-sm text-muted-foreground italic">
                Last updated: January 2026
              </p>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      {/* Blog Dialog */}
      <Dialog open={openDialog === "blog"} onOpenChange={() => setOpenDialog(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-chart-1 to-accent">
                <BookOpen className="w-6 h-6 text-primary-foreground" />
              </div>
              <DialogTitle className="text-2xl">NutriScan AI Blog</DialogTitle>
            </div>
            <DialogDescription className="text-left space-y-6 mt-4">
              <p className="text-base text-foreground">
                Stay updated with the latest in nutrition science, AI technology, and healthy living tips!
              </p>
              
              {/* Blog Post 1 */}
              <div className="p-4 rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20">
                <h4 className="font-semibold text-foreground text-base mb-2">
                  🎯 Understanding Macronutrients: A Complete Guide
                </h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Learn how proteins, carbohydrates, and fats work together to fuel your body and optimize your health.
                </p>
                <span className="text-xs text-primary font-medium">Published: Jan 15, 2026</span>
              </div>

              {/* Blog Post 2 */}
              <div className="p-4 rounded-lg bg-gradient-to-br from-secondary/10 to-secondary/5 border border-secondary/20">
                <h4 className="font-semibold text-foreground text-base mb-2">
                  🤖 How AI is Revolutionizing Nutrition Analysis
                </h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Discover the technology behind NutriScan AI and how machine learning makes instant food analysis possible.
                </p>
                <span className="text-xs text-secondary font-medium">Published: Jan 10, 2026</span>
              </div>

              {/* Blog Post 3 */}
              <div className="p-4 rounded-lg bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
                <h4 className="font-semibold text-foreground text-base mb-2">
                  🥗 Top 10 Nutrient-Dense Foods for 2026
                </h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Explore the most nutritious foods that should be part of your diet this year, backed by scientific research.
                </p>
                <span className="text-xs text-accent font-medium">Published: Jan 5, 2026</span>
              </div>

              {/* Blog Post 4 */}
              <div className="p-4 rounded-lg bg-gradient-to-br from-chart-1/10 to-chart-1/5 border border-chart-1/20">
                <h4 className="font-semibold text-foreground text-base mb-2">
                  💡 Meal Prep Tips for Busy Professionals
                </h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Save time and eat healthier with these practical meal planning strategies designed for your busy lifestyle.
                </p>
                <span className="text-xs text-chart-1 font-medium">Published: Jan 1, 2026</span>
              </div>

              <p className="text-sm text-center text-muted-foreground italic">
                More articles coming soon! Check back regularly for updates.
              </p>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      {/* API Documentation Dialog */}
      <Dialog open={openDialog === "api"} onOpenChange={() => setOpenDialog(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gradient-to-br from-accent to-primary">
                <Code className="w-6 h-6 text-primary-foreground" />
              </div>
              <DialogTitle className="text-2xl">API Documentation</DialogTitle>
            </div>
            <DialogDescription className="text-left space-y-4 mt-4">
              <p className="text-base text-foreground">
                Integrate NutriScan AI's powerful nutrition analysis into your own applications!
              </p>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">Getting Started</h4>
                <div className="p-3 rounded-lg bg-muted font-mono text-sm">
                  <code>POST https://api.nutriscan.ai/v1/analyze</code>
                </div>
                <p className="text-muted-foreground text-sm">
                  Send food images or names to receive detailed nutritional information in JSON format.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">Authentication</h4>
                <div className="p-3 rounded-lg bg-muted font-mono text-sm">
                  <code>Authorization: Bearer YOUR_API_KEY</code>
                </div>
                <p className="text-muted-foreground text-sm">
                  Get your free API key by signing up for a developer account. Free tier includes 1,000 requests per month.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">Example Request</h4>
                <div className="p-3 rounded-lg bg-muted font-mono text-xs overflow-x-auto">
                  <pre>{`{
  "food_name": "Grilled Chicken Breast",
  "serving_size": "100g",
  "include_vitamins": true
}`}</pre>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">Response Format</h4>
                <div className="p-3 rounded-lg bg-muted font-mono text-xs overflow-x-auto">
                  <pre>{`{
  "name": "Chicken, broilers or fryers...",
  "calories": "165 kcal",
  "protein": "31g",
  "carbs": "0g",
  "fat": "3.6g"
}`}</pre>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-foreground text-base">Features</h4>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Image-based food recognition</li>
                  <li>Text-based nutrition lookup</li>
                  <li>Comprehensive nutrient data (30+ nutrients)</li>
                  <li>Multiple serving size calculations</li>
                  <li>Batch processing support</li>
                </ul>
              </div>

              <div className="p-4 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30">
                <p className="text-sm text-foreground font-medium">
                  📚 Full documentation with code examples available at: 
                  <span className="block mt-1 font-mono text-primary">docs.nutriscan.ai</span>
                </p>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </footer>
  )
}
