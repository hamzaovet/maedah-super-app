"use client"

import { ArrowLeft, Star, MapPin, Clock, MessageCircle, Heart } from "lucide-react"
import { VerifiedChefBadge, LicensedKitchenBadge, FoodSafetyBadge, HygieneScore } from "./compliance-badges"
import { LegalFooter } from "./legal-footer"

const chefMenuItems = [
  { name: "Chicken Machboos", price: "45", popular: true },
  { name: "Lamb Harees", price: "55", popular: true },
  { name: "Luqaimat", price: "25", popular: false },
  { name: "Thareed", price: "50", popular: false },
  { name: "Balaleet", price: "30", popular: true },
]

const reviews = [
  { name: "Ahmad K.", rating: 5, text: "Amazing authentic Emirati food! Chef Fatima's machboos is the best in Dubai.", time: "2 days ago" },
  { name: "Sarah M.", rating: 5, text: "Very clean packaging, food was fresh and delicious. Will order again!", time: "1 week ago" },
  { name: "James L.", rating: 4, text: "Great food, slightly delayed delivery but worth the wait.", time: "2 weeks ago" },
]

export function ChefProfileScreen({ onBack, onMealSelect }: { onBack: () => void; onMealSelect: () => void }) {
  return (
    <div className="flex flex-col min-h-[796px] bg-background">
      {/* Header */}
      <div className="bg-primary px-5 pt-12 pb-6 relative">
        <div className="flex items-center justify-between mb-6">
          <button onClick={onBack} className="text-primary-foreground" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button className="text-primary-foreground" aria-label="Save chef">
            <Heart className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center shrink-0 border-2 border-gold/40">
            <span className="text-3xl font-serif text-gold">F</span>
          </div>
          <div>
            <h1 className="text-xl font-serif font-bold text-primary-foreground">Chef Fatima</h1>
            <p className="text-primary-foreground/60 text-sm">Emirati Traditional Cuisine</p>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="flex items-center gap-0.5 text-xs text-primary-foreground/80">
                <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                4.9 (342)
              </span>
              <span className="flex items-center gap-0.5 text-xs text-primary-foreground/60">
                <MapPin className="w-3 h-3" />
                Dubai Marina
              </span>
              <span className="flex items-center gap-0.5 text-xs text-primary-foreground/60">
                <Clock className="w-3 h-3" />
                25-40 min
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Compliance Badges */}
      <div className="px-5 pt-4">
        <div className="flex flex-wrap gap-2">
          <VerifiedChefBadge />
          <LicensedKitchenBadge />
          <FoodSafetyBadge />
          <HygieneScore score={96} />
        </div>
      </div>

      {/* About */}
      <div className="px-5 pt-5">
        <h2 className="text-sm font-semibold text-foreground mb-2">About</h2>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {"Chef Fatima has been crafting authentic Emirati dishes for over 15 years. Her kitchen is ADAFSA-certified and she specializes in traditional recipes passed down through generations."}
        </p>
      </div>

      {/* Menu */}
      <div className="px-5 pt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Menu</h2>
          <span className="text-xs text-muted-foreground">{chefMenuItems.length} items</span>
        </div>
        <div className="flex flex-col gap-2">
          {chefMenuItems.map((item) => (
            <button
              key={item.name}
              className="flex items-center justify-between p-3 bg-card rounded-xl border border-border hover:border-gold/30 transition-colors text-left"
              onClick={onMealSelect}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center shrink-0">
                  <span className="text-lg font-serif text-primary/30">{item.name[0]}</span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-foreground">{item.name}</h3>
                  {item.popular && (
                    <span className="text-[10px] text-gold font-medium">Popular</span>
                  )}
                </div>
              </div>
              <span className="text-sm font-bold text-gold">AED {item.price}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="px-5 pt-5 pb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Reviews</h2>
          <button className="text-xs text-gold font-medium">See All</button>
        </div>
        <div className="flex flex-col gap-3">
          {reviews.map((review) => (
            <div key={review.name} className="p-3 bg-card rounded-xl border border-border">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xs font-medium text-primary">{review.name[0]}</span>
                  </div>
                  <span className="text-xs font-medium text-foreground">{review.name}</span>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-gold fill-gold" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{review.text}</p>
              <p className="text-[10px] text-muted-foreground/60 mt-1">{review.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Chat CTA */}
      <div className="px-5 pb-4">
        <button className="w-full py-3 bg-primary text-primary-foreground rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-emerald-light transition-colors">
          <MessageCircle className="w-4 h-4" />
          Message Chef Fatima
        </button>
      </div>

      <LegalFooter />
    </div>
  )
}
