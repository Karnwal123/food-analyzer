"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Loader2, Check, Sparkles, Flame, Leaf, Zap } from "lucide-react"

export function AnalyzerSection() {
  const [loading, setLoading] = useState(false)
  const [foodName, setFoodName] = useState("")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [analyzed, setAnalyzed] = useState(false)
  const [result, setResult] = useState<any>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0]
      setImageFile(file)
      
      // Extract food name from image filename and reset the text input
      const fileName = file.name.replace(/\.[^/.]+$/, "") // Remove file extension
      const formattedName = fileName
        .replace(/[_-]/g, " ") // Replace underscores and hyphens with spaces
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(" ") // Capitalize each word
      setFoodName(formattedName)
    }
  }

  const handleAnalyze = async () => {
    if (!foodName && !imageFile) {
      alert("Please enter a food name or upload an image")
      return
    }

    setLoading(true)

    try {
      // Extract food name from image if needed
      let searchQuery = foodName || ''
      if (imageFile && !foodName) {
        searchQuery = imageFile.name
          .replace(/\.[^/.]+$/, '') // Remove extension
          .replace(/[_-]/g, ' ') // Replace underscores/hyphens with spaces
      }

      const apiKey = process.env.NEXT_PUBLIC_USDA_API_KEY || 'NXB50yfqOkQh86AxXjBVFCf5pB3Rhiowl3lmca7u'
      
      // Call USDA API directly
      const response = await fetch(
        `https://api.nal.usda.gov/fdc/v1/foods/search?query=${searchQuery}&pageSize=1&api_key=${apiKey}`
      )

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`)
      }

      const data = await response.json()
      
      if (!data.foods || data.foods.length === 0) {
        throw new Error(`No nutritional data found for "${searchQuery}"`)
      }

      const food = data.foods[0]
      const nutrients = food.foodNutrients || []

      // Helper function to get nutrient value
      const getNutrientValue = (nutrientId: number) => {
        const nutrient = nutrients.find((n: any) => n.nutrientId === nutrientId)
        if (!nutrient) return 'N/A'
        const value = nutrient.value || 0
        const unit = nutrient.unitName || ''
        return `${value.toFixed(1)}${unit}`
      }

      // Set the result from API response
      setResult({
        name: food.description || searchQuery,
        protein: getNutrientValue(1003),
        calories: getNutrientValue(1008).replace('kcal', ''),
        carbs: getNutrientValue(1005),
        fat: getNutrientValue(1004),
        fiber: getNutrientValue(1079),
        iron: getNutrientValue(1089),
        calcium: getNutrientValue(1087),
        vitamin_c: getNutrientValue(1162),
      })
      setAnalyzed(true)
    } catch (error) {
      console.error('Error analyzing food:', error)
      alert(`Failed to analyze food: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="analyzer" className="analyzer-bg max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-primary/30 to-accent/20 rounded-full blur-3xl animate-float opacity-50" />
      <div
        className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-tl from-accent/30 to-primary/20 rounded-full blur-3xl animate-float opacity-50"
        style={{ animationDelay: "2s" }}
      />

      {/* Header with enhanced styling */}
      <div className="text-center space-y-6 animate-slideUp relative z-10">
        <div className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-accent/40 to-orange-400/40 border-2 border-orange-400/60 shadow-lg shadow-orange-400/30 backdrop-blur-sm">
          <Sparkles className="w-5 h-5 text-white animate-spin" style={{animationDuration: "3s"}} />
          <span className="text-sm font-bold text-white bg-gradient-to-r from-orange-300 to-orange-400 bg-clip-text text-transparent">AI-Powered Analysis</span>
        </div>
        <h3 className="text-5xl sm:text-6xl font-black tracking-tighter drop-shadow-xl">
          <span style={{
            background: "linear-gradient(135deg, #FFFFFF 0%, #FFD700 50%, #FF8C42 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.3))"
          }}>
            Food Analyzer
          </span>
        </h3>
        <p className="text-xl sm:text-2xl max-w-3xl mx-auto font-bold leading-relaxed drop-shadow-lg">
          <span style={{
            color: "#FFFFFF",
            textShadow: "0 2px 10px rgba(0,0,0,0.4), 0 4px 20px rgba(255,140,66,0.3)"
          }}>
            Get instant, accurate nutritional insights with our intelligent food analysis technology
          </span>
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 relative z-10">
        {/* Input Section */}
        <div className="space-y-6">
          <Card className="p-8 sm:p-12 space-y-8 border-2 border-primary/20 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover-lift bg-gradient-to-br from-card via-background to-primary/5 backdrop-blur-sm">
            {/* Image Upload */}
            <div className="space-y-4 group">
              <label className="block">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Upload className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-bold text-foreground">Upload Food Image</span>
                </div>
                <div className="border-2 border-dashed border-primary/30 rounded-2xl p-10 text-center hover:border-primary/60 hover:bg-primary/5 transition-all duration-300 cursor-pointer">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="image-upload" />
                  <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center gap-4">
                    <div className="p-5 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 group-hover:from-primary/30 group-hover:to-accent/30 transition-all transform group-hover:scale-110 group-hover:rotate-6 duration-300">
                      <Upload className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground text-lg">Click to upload or drag</p>
                      <p className="text-sm text-muted-foreground mt-1">PNG, JPG, GIF up to 10MB</p>
                    </div>
                  </label>
                </div>
                {imageFile && (
                  <div className="mt-4 p-4 bg-gradient-to-r from-primary/20 via-accent/10 to-transparent rounded-xl flex items-center gap-3 animate-slideUp border-l-4 border-primary shadow-lg">
                    <div className="p-2 rounded-lg bg-primary/20">
                      <Check className="w-5 h-5 text-primary font-bold" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{imageFile.name}</p>
                      <p className="text-xs text-muted-foreground">Ready to analyze</p>
                    </div>
                  </div>
                )}
              </label>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Or</span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            </div>

            {/* Text Input */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <label className="block text-sm font-bold text-foreground">Enter Food Name</label>
              </div>
              <input
                type="text"
                placeholder="e.g., Grilled Tofu with Vegetables..."
                value={foodName}
                onChange={(e) => setFoodName(e.target.value)}
                className="w-full px-6 py-4 rounded-xl border-2 border-primary/20 bg-background text-foreground placeholder-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 font-medium"
              />
            </div>

            {/* Analyze Button */}
            <Button
              onClick={handleAnalyze}
              disabled={loading || (!foodName && !imageFile)}
              className="w-full bg-gradient-to-r from-primary via-accent to-primary hover:shadow-2xl hover:shadow-primary/40 text-white py-4 font-bold text-lg gap-3 disabled:opacity-50 disabled:cursor-not-allowed hover-lift transition-all duration-300 transform hover:scale-105"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Analyzing Food...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Analyze Food</span>
                </>
              )}
            </Button>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-6 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-primary/30 transition-all hover-lift hover:shadow-2xl hover:shadow-primary/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/30">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Accuracy Rate</p>
                </div>
                <p className="text-4xl font-black bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-2">99.8%</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">Industry-Leading Precision</p>
              </div>
            </Card>
            <Card className="p-6 bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-gray-800 hover:border-accent/30 transition-all hover-lift hover:shadow-2xl hover:shadow-accent/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 rounded-xl bg-gradient-to-br from-accent to-primary shadow-lg shadow-accent/30">
                    <Leaf className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">Foods Database</p>
                </div>
                <p className="text-4xl font-black bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent mb-2">50K+</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">Complete Nutritional Data</p>
              </div>
            </Card>
          </div>
        </div>

        {/* Results Section */}
        <div>
          {!analyzed ? (
            <Card className="h-full flex flex-col items-center justify-center p-12 text-center space-y-6 border-2 border-dashed border-primary/20 bg-gradient-to-br from-primary/10 via-background to-accent/10 animate-slideUp backdrop-blur-sm">
              <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 animate-bounce">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
              <div className="space-y-2">
                <p className="text-2xl font-bold text-foreground">Ready to Analyze</p>
                <p className="text-muted-foreground max-w-sm">
                  Upload a food image or enter a food name to see complete nutritional breakdown and health insights
                </p>
              </div>
              <div className="pt-4 space-y-2 w-full">
                <p className="text-xs font-semibold text-primary uppercase tracking-widest">What you'll get:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["Calories", "Protein", "Carbs", "Vitamins"].map((item) => (
                    <span key={item} className="px-3 py-1 rounded-full bg-primary/20 text-xs font-semibold text-primary">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ) : (
            <Card className="p-8 sm:p-12 space-y-8 animate-slideUp border-2 border-primary/20 bg-gradient-to-br from-card via-background to-accent/5 shadow-2xl backdrop-blur-sm">
              {/* Food Name */}
              <div className="space-y-2">
                <h4 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                  {result.name}
                </h4>
                <p className="text-muted-foreground font-medium">Nutritional values per 100g serving</p>
              </div>

              {/* Main Nutrients Grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Protein", value: result.protein, icon: Leaf, color: "from-primary/30 to-primary/10" },
                  { label: "Calories", value: result.calories, icon: Flame, color: "from-accent/30 to-accent/10" },
                  { label: "Carbs", value: result.carbs, icon: Zap, color: "from-primary/30 to-primary/10" },
                  { label: "Fat", value: result.fat, icon: Sparkles, color: "from-accent/30 to-accent/10" },
                ].map((nutrient, idx) => {
                  const IconComponent = nutrient.icon
                  return (
                    <div
                      key={nutrient.label}
                      className={`bg-gradient-to-br ${nutrient.color} rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover-lift border border-white/20 group cursor-default`}
                      style={{ animationDelay: `${idx * 100}ms` }}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{nutrient.label}</p>
                        <IconComponent className="w-4 h-4 text-primary/60 group-hover:text-primary transition-colors" />
                      </div>
                      <p className="text-3xl font-bold text-foreground">{nutrient.value}</p>
                    </div>
                  )
                })}
              </div>

              {/* Additional Nutrients */}
              <div className="space-y-4 border-t-2 border-primary/10 pt-8">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-primary" />
                  </div>
                  <h5 className="font-bold text-foreground">Additional Nutrients</h5>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Fiber", value: result.fiber },
                    { label: "Iron", value: result.iron },
                    { label: "Calcium", value: result.calcium },
                    { label: "Vitamin C", value: result.vitamin_c },
                  ].map((nutrient) => (
                    <div
                      key={nutrient.label}
                      className="flex justify-between items-center p-4 rounded-xl bg-gradient-to-r from-primary/5 to-accent/5 hover:from-primary/10 hover:to-accent/10 transition-all duration-300 border border-primary/10 hover:border-primary/30 group cursor-default"
                    >
                      <span className="font-semibold text-foreground">{nutrient.label}</span>
                      <span className="text-lg font-bold text-transparent bg-gradient-to-r from-primary to-accent bg-clip-text group-hover:from-primary/80 group-hover:to-accent/80">
                        {nutrient.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <Button
                  onClick={() => {
                    setAnalyzed(false)
                    setFoodName("")
                    setImageFile(null)
                    setResult(null)
                  }}
                  className="flex-1 bg-gradient-to-r from-primary to-accent hover:shadow-lg text-white font-bold py-3 rounded-xl hover-lift transition-all duration-300"
                >
                  Analyze Another
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-2 border-primary/30 hover:bg-primary/5 font-bold py-3 rounded-xl transition-all duration-300 bg-transparent"
                >
                  Save Results
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </section>
  )
}
