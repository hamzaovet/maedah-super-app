"use client"

import { Search, SlidersHorizontal, Star, Clock, MapPin, Home, ShoppingBag, User, Sparkles } from "lucide-react"
import { LanguageToggle } from "./language-toggle"
import { VerifiedChefBadge } from "./compliance-badges"
import { LegalFooter } from "./legal-footer"

const categories = [
  { name: "All", nameAr: "الكل", active: true },
  { name: "Emirati", nameAr: "إماراتي", active: false },
  { name: "Arabic", nameAr: "عربي", active: false },
  { name: "Indian", nameAr: "هندي", active: false },
  { name: "Asian", nameAr: "آسيوي", active: false },
]

const aiSuggestions = [
  { label: "Low Calorie", icon: Sparkles },
  { label: "Halal Certified", icon: Sparkles },
  { label: "Family Pack", icon: Sparkles },
]

const featuredMeals = [
  {
    name: "Chicken Machboos",
    chef: "Chef Fatima",
    price: "45",
    rating: "4.9",
    time: "30 min",
    verified: true,
    image: "M",
  },
  {
    name: "Lamb Ouzi",
    chef: "Chef Rashid",
    price: "65",
    rating: "4.8",
    time: "45 min",
    verified: true,
    image: "L",
  },
]

const popularChefs = [
  { name: "Chef Fatima", cuisine: "Emirati", rating: "4.9", orders: "1.2k", initial: "F" },
  { name: "Chef Rashid", cuisine: "Arabic", rating: "4.8", orders: "980", initial: "R" },
  { name: "Chef Priya", cuisine: "Indian", rating: "4.7", orders: "750", initial: "P" },
  { name: "Chef Ming", cuisine: "Asian", rating: "4.9", orders: "620", initial: "M" },
]

export function HomeScreen({ onNavigate }: { onNavigate: (screen: string) => void }) {
  return (
    <div className="flex flex-col min-h-[796px] bg-background">
      {/* Header */}
      <div className="bg-primary px-5 pt-12 pb-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-primary-foreground/60 text-xs">Delivering to</p>
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-gold" />
              <p className="text-primary-foreground text-sm font-medium">Dubai Marina, UAE</p>
            </div>
          </div>
          <LanguageToggle />
        </div>

        {/* Search */}
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 bg-primary-foreground/10 rounded-xl px-4 py-2.5">
            <Search className="w-4 h-4 text-primary-foreground/40" />
            <span className="text-primary-foreground/40 text-sm">Search meals, chefs...</span>
          </div>
          <button className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center" aria-label="Filters">
            <SlidersHorizontal className="w-4 h-4 text-gold" />
          </button>
        </div>
      </div>

      {/* AI Meal Discovery */}
      <div className="px-5 pt-5">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-gold" />
          <h2 className="text-sm font-semibold text-foreground">AI Recommends for You</h2>
        </div>
        <div className="flex gap-2">
          {aiSuggestions.map((s) => (
            <button
              key={s.label}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold/10 text-xs text-foreground border border-gold/20 hover:bg-gold/20 transition-colors"
            >
              <s.icon className="w-3 h-3 text-gold" />
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="px-5 pt-5">
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {categories.map((c) => (
            <button
              key={c.name}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                c.active
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-foreground border border-border"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Meals */}
      <div className="px-5 pt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Featured Meals</h2>
          <button className="text-xs text-gold font-medium">See All</button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {featuredMeals.map((meal) => (
            <button
              key={meal.name}
              className="min-w-[200px] bg-card rounded-2xl overflow-hidden border border-border text-left"
              onClick={() => onNavigate("meal-details")}
            >
              <div className="h-28 bg-primary/5 flex items-center justify-center relative">
                <span className="text-4xl font-serif text-primary/20">{meal.image}</span>
                {meal.verified && (
                  <div className="absolute top-2 left-2">
                    <VerifiedChefBadge />
                  </div>
                )}
              </div>
              <div className="p-3">
                <h3 className="text-sm font-semibold text-foreground">{meal.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{meal.chef}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm font-bold text-gold">AED {meal.price}</span>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-0.5">
                      <Star className="w-3 h-3 text-gold fill-gold" />
                      {meal.rating}
                    </span>
                    <span className="flex items-center gap-0.5">
                      <Clock className="w-3 h-3" />
                      {meal.time}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Popular Chefs */}
      <div className="px-5 pt-5 pb-24">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Popular Chefs</h2>
          <button className="text-xs text-gold font-medium" onClick={() => onNavigate("marketplace")}>See All</button>
        </div>
        <div className="flex flex-col gap-3">
          {popularChefs.map((chef) => (
            <button
              key={chef.name}
              className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border text-left hover:border-gold/30 transition-colors"
              onClick={() => onNavigate("chef-profile")}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <span className="text-lg font-serif text-primary">{chef.initial}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-foreground">{chef.name}</h3>
                <p className="text-xs text-muted-foreground">{chef.cuisine} Cuisine</p>
              </div>
              <div className="text-right shrink-0">
                <div className="flex items-center gap-0.5 text-xs">
                  <Star className="w-3 h-3 text-gold fill-gold" />
                  <span className="font-medium text-foreground">{chef.rating}</span>
                </div>
                <p className="text-[10px] text-muted-foreground">{chef.orders} orders</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-2.5 pb-6">
        <div className="flex items-center justify-around">
          {[
            { icon: Home, label: "Home", active: true },
            { icon: Search, label: "Explore", active: false },
            { icon: ShoppingBag, label: "Orders", active: false },
            { icon: User, label: "Profile", active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={`flex flex-col items-center gap-0.5 ${
                item.active ? "text-gold" : "text-muted-foreground"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <LegalFooter />
    </div>
  )
}
