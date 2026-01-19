"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { X } from "lucide-react"

const FEATURED_FOODS = [
  {
    name: "Broccoli",
    image: "/fresh-broccoli-vegetable.jpg",
    protein: "2.8g",
    calories: "34",
    fiber: "2.4g",
  },
  {
    name: "Chickpea Curry",
    image: "/chickpea-curry-vegetarian.jpg",
    protein: "15g",
    calories: "269",
    fiber: "7.6g",
  },
  {
    name: "Spinach Salad",
    image: "/fresh-spinach-salad-vegetables.jpg",
    protein: "2.7g",
    calories: "23",
    fiber: "2.2g",
  },
  {
    name: "Lentil Soup",
    image: "/lentil-soup-vegetarian.jpg",
    protein: "9g",
    calories: "116",
    fiber: "7.9g",
  },
  {
    name: "Quinoa Bowl",
    image: "/vegetable-quinoa-bowl.png",
    protein: "8g",
    calories: "120",
    fiber: "2.8g",
  },
  {
    name: "Tofu Stir-Fry",
    image: "/tofu-stir-fry-vegetables.jpg",
    protein: "15.7g",
    calories: "165",
    fiber: "2.2g",
  },
]

export function FoodGallery() {
  const [selectedFood, setSelectedFood] = useState<(typeof FEATURED_FOODS)[0] | null>(null)

  return (
    <section id="gallery" className="gallery-bg max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12 relative">
      <div className="absolute -top-20 right-0 w-80 h-80 bg-gradient-to-bl from-accent/25 to-primary/10 rounded-full blur-3xl opacity-40 animate-float" />
      <div
        className="absolute bottom-0 left-10 w-60 h-60 bg-gradient-to-tr from-secondary/20 to-transparent rounded-full blur-3xl opacity-30 animate-float"
        style={{ animationDelay: "3s" }}
      />

      {/* Header */}
      <div className="text-center space-y-4 animate-slideUp relative z-10">
        <h3 className="text-3xl sm:text-5xl font-black bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
          Featured Vegetarian Foods
        </h3>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Explore nutritional data from our curated selection of healthy vegetarian options
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURED_FOODS.map((food, index) => (
          <div key={food.name} className="animate-slideUp" style={{ animationDelay: `${index * 0.08}s` }}>
            <Card
              onClick={() => setSelectedFood(food)}
              className="overflow-hidden hover:shadow-2xl hover:border-primary/60 hover:shadow-primary/25 transition-all duration-500 cursor-pointer group hover-lift border-2 border-border/30 bg-gradient-to-br from-card via-card to-accent/8 backdrop-blur-sm"
            >
              <div className="aspect-square overflow-hidden bg-muted relative">
                <img
                  src={food.image || "/placeholder.svg"}
                  alt={food.name}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-5 space-y-3">
                <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-300">
                  {food.name}
                </h4>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div className="bg-gradient-to-br from-primary/30 to-primary/15 rounded-lg p-2 text-center hover:from-primary/50 hover:to-primary/30 transition-all duration-300 hover-lift border border-primary/20">
                    <p className="font-bold text-primary text-lg">{food.protein}</p>
                    <p className="text-xs text-muted-foreground font-medium">Protein</p>
                  </div>
                  <div className="bg-gradient-to-br from-accent/30 to-accent/15 rounded-lg p-2 text-center hover:from-accent/50 hover:to-accent/30 transition-all duration-300 hover-lift border border-accent/20">
                    <p className="font-bold text-accent text-lg">{food.calories}</p>
                    <p className="text-xs text-muted-foreground font-medium">Cal</p>
                  </div>
                  <div className="bg-gradient-to-br from-secondary/30 to-secondary/15 rounded-lg p-2 text-center hover:from-secondary/50 hover:to-secondary/30 transition-all duration-300 hover-lift border border-secondary/20">
                    <p className="font-bold text-secondary text-lg">{food.fiber}</p>
                    <p className="text-xs text-muted-foreground font-medium">Fiber</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {selectedFood && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-lg animate-fadeIn">
          <Card className="max-w-md w-full p-6 space-y-4 animate-rotateInUp border-2 border-border/50 shadow-2xl bg-gradient-to-br from-card via-card to-primary/10">
            <div className="flex justify-between items-start">
              <h4 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {selectedFood.name}
              </h4>
              <button
                onClick={() => setSelectedFood(null)}
                className="text-muted-foreground hover:text-foreground transition-all p-1 hover:bg-primary/20 rounded-lg hover-lift"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={selectedFood.image || "/placeholder.svg"}
              alt={selectedFood.name}
              className="w-full aspect-square object-cover rounded-lg hover:shadow-xl transition-shadow duration-300"
            />
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-gradient-to-br from-primary/40 to-primary/20 rounded-lg p-3 text-center border border-primary/30">
                <p className="text-xs text-muted-foreground mt-1 font-medium">Protein</p>
                <p className="font-bold text-lg text-primary">{selectedFood.protein}</p>
              </div>
              <div className="bg-gradient-to-br from-accent/40 to-accent/20 rounded-lg p-3 text-center border border-accent/30">
                <p className="text-xs text-muted-foreground mt-1 font-medium">Calories</p>
                <p className="font-bold text-lg text-accent">{selectedFood.calories}</p>
              </div>
              <div className="bg-gradient-to-br from-secondary/40 to-secondary/20 rounded-lg p-3 text-center border border-secondary/30">
                <p className="text-xs text-muted-foreground mt-1 font-medium">Fiber</p>
                <p className="font-bold text-lg text-secondary">{selectedFood.fiber}</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedFood(null)}
              className="w-full bg-gradient-to-r from-primary via-accent to-secondary hover:shadow-lg hover:shadow-primary/40 text-primary-foreground py-3 rounded-lg font-bold transition-all duration-300 hover-lift"
            >
              Close
            </button>
          </Card>
        </div>
      )}
    </section>
  )
}
