"use client"

import { ArrowLeft, Star, Clock, Minus, Plus, AlertTriangle, ShieldCheck, Leaf } from "lucide-react"
import { VerifiedChefBadge, FoodSafetyBadge } from "./compliance-badges"
import { LegalFooter } from "./legal-footer"
import { useState } from "react"

const ingredients = [
  "Basmati Rice", "Chicken (Halal)", "Onions", "Tomatoes",
  "Bezar Spice Mix", "Turmeric", "Saffron", "Cardamom",
  "Rose Water", "Ghee", "Salt", "Black Lime (Loomi)"
]

const allergens = [
  { name: "Dairy (Ghee)", severity: "Contains" },
  { name: "Gluten", severity: "Free" },
  { name: "Nuts", severity: "Free" },
]

const nutritionFacts = [
  { label: "Calories", value: "520 kcal" },
  { label: "Protein", value: "32g" },
  { label: "Carbs", value: "65g" },
  { label: "Fat", value: "14g" },
]

export function MealDetailsScreen({ onBack, onAddToCart }: { onBack: () => void; onAddToCart: () => void }) {
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="flex flex-col min-h-[796px] bg-background">
      {/* Image Header */}
      <div className="bg-primary/5 h-52 relative flex items-center justify-center">
        <span className="text-7xl font-serif text-primary/10">M</span>
        <button
          onClick={onBack}
          className="absolute top-12 left-5 w-9 h-9 rounded-full bg-card/80 backdrop-blur flex items-center justify-center"
          aria-label="Back"
        >
          <ArrowLeft className="w-4 h-4 text-foreground" />
        </button>
        <div className="absolute top-12 right-5">
          <VerifiedChefBadge />
        </div>
      </div>

      {/* Details */}
      <div className="px-5 pt-5">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-serif font-bold text-foreground">Chicken Machboos</h1>
            <p className="text-sm text-muted-foreground mt-0.5">By Chef Fatima Al Mansouri</p>
          </div>
          <span className="text-xl font-bold text-gold">AED 45</span>
        </div>

        <div className="flex items-center gap-4 mt-3">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="w-3.5 h-3.5 text-gold fill-gold" />
            4.9 (128 reviews)
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            30-40 min delivery
          </span>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed mt-3">
          {"A traditional Emirati spiced rice dish with tender chicken, slow-cooked with aromatic spices including saffron, cardamom, and black lime. Served with fresh salad and daqoos sauce."}
        </p>
      </div>

      {/* Compliance */}
      <div className="px-5 pt-4">
        <div className="flex gap-2 flex-wrap">
          <FoodSafetyBadge />
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald/10 text-emerald text-[11px] font-medium">
            <ShieldCheck className="w-3 h-3" />
            Halal Certified
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-light/10 text-emerald-light text-[11px] font-medium">
            <Leaf className="w-3 h-3" />
            Fresh Ingredients
          </span>
        </div>
      </div>

      {/* Ingredients */}
      <div className="px-5 pt-5">
        <h2 className="text-sm font-semibold text-foreground mb-2">Ingredients</h2>
        <div className="flex flex-wrap gap-1.5">
          {ingredients.map((ing) => (
            <span key={ing} className="px-2.5 py-1 rounded-full bg-card border border-border text-[11px] text-muted-foreground">
              {ing}
            </span>
          ))}
        </div>
      </div>

      {/* Allergens */}
      <div className="px-5 pt-5">
        <h2 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5 text-gold" />
          Allergen Information
        </h2>
        <div className="flex flex-col gap-1.5">
          {allergens.map((a) => (
            <div key={a.name} className="flex items-center justify-between px-3 py-2 bg-card rounded-lg border border-border">
              <span className="text-xs text-foreground">{a.name}</span>
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                a.severity === "Contains"
                  ? "bg-gold/10 text-gold"
                  : "bg-emerald/10 text-emerald"
              }`}>
                {a.severity}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Nutrition */}
      <div className="px-5 pt-5">
        <h2 className="text-sm font-semibold text-foreground mb-2">Nutrition Facts</h2>
        <div className="grid grid-cols-4 gap-2">
          {nutritionFacts.map((n) => (
            <div key={n.label} className="text-center p-2 bg-card rounded-lg border border-border">
              <p className="text-xs font-bold text-foreground">{n.value}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{n.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Quantity & Add to Cart */}
      <div className="px-5 pt-6 pb-4 mt-auto">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-foreground">Quantity</span>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="text-sm font-bold text-foreground w-6 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <button
          onClick={onAddToCart}
          className="w-full py-3.5 bg-gold text-accent-foreground rounded-xl text-sm font-bold hover:bg-gold/90 transition-colors"
        >
          Add to Cart &middot; AED {45 * quantity}
        </button>
      </div>

      <LegalFooter />
    </div>
  )
}
