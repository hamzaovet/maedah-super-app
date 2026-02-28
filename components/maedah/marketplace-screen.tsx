"use client"

import { ArrowLeft, Search, Star, ShieldCheck, Filter } from "lucide-react"
import { VerifiedChefBadge, LicensedKitchenBadge, HygieneScore } from "./compliance-badges"
import { LegalFooter } from "./legal-footer"

const chefs = [
  {
    name: "Chef Fatima Al Mansouri",
    cuisine: "Emirati Traditional",
    rating: "4.9",
    reviews: 342,
    distance: "2.3 km",
    initial: "F",
    verified: true,
    licensed: true,
    hygiene: 96,
    specialties: ["Machboos", "Luqaimat", "Harees"],
  },
  {
    name: "Chef Rashid Hassan",
    cuisine: "Arabic & Levantine",
    rating: "4.8",
    reviews: 287,
    distance: "3.1 km",
    initial: "R",
    verified: true,
    licensed: true,
    hygiene: 94,
    specialties: ["Ouzi", "Mansaf", "Kunafa"],
  },
  {
    name: "Chef Priya Sharma",
    cuisine: "North Indian",
    rating: "4.7",
    reviews: 215,
    distance: "4.5 km",
    initial: "P",
    verified: true,
    licensed: true,
    hygiene: 92,
    specialties: ["Biryani", "Butter Chicken", "Naan"],
  },
  {
    name: "Chef Ming Wei",
    cuisine: "Pan-Asian",
    rating: "4.9",
    reviews: 198,
    distance: "5.0 km",
    initial: "M",
    verified: true,
    licensed: false,
    hygiene: 88,
    specialties: ["Dim Sum", "Pad Thai", "Ramen"],
  },
  {
    name: "Chef Sara Ahmed",
    cuisine: "Healthy & Organic",
    rating: "4.6",
    reviews: 156,
    distance: "1.8 km",
    initial: "S",
    verified: true,
    licensed: true,
    hygiene: 98,
    specialties: ["Salads", "Bowls", "Smoothies"],
  },
]

export function MarketplaceScreen({ onBack, onChefSelect }: { onBack: () => void; onChefSelect: () => void }) {
  return (
    <div className="flex flex-col min-h-[796px] bg-background">
      {/* Header */}
      <div className="bg-primary px-5 pt-12 pb-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="text-primary-foreground" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-serif font-bold text-primary-foreground flex-1">Verified Home Chefs</h1>
          <button className="w-8 h-8 rounded-lg bg-primary-foreground/10 flex items-center justify-center" aria-label="Filter">
            <Filter className="w-4 h-4 text-primary-foreground" />
          </button>
        </div>
        <div className="flex items-center gap-2 bg-primary-foreground/10 rounded-xl px-4 py-2.5">
          <Search className="w-4 h-4 text-primary-foreground/40" />
          <span className="text-primary-foreground/40 text-sm">Search chefs by name or cuisine...</span>
        </div>
      </div>

      {/* Chef Count */}
      <div className="px-5 pt-4 pb-2">
        <p className="text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">{chefs.length}</span> verified chefs near you
        </p>
      </div>

      {/* Chef List */}
      <div className="px-5 pb-6 flex flex-col gap-3">
        {chefs.map((chef) => (
          <button
            key={chef.name}
            className="bg-card rounded-2xl border border-border p-4 text-left hover:border-gold/30 transition-colors"
            onClick={onChefSelect}
          >
            <div className="flex items-start gap-3">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <span className="text-xl font-serif text-primary">{chef.initial}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground truncate pr-2">{chef.name}</h3>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <Star className="w-3.5 h-3.5 text-gold fill-gold" />
                    <span className="text-sm font-medium text-foreground">{chef.rating}</span>
                    <span className="text-[10px] text-muted-foreground">({chef.reviews})</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{chef.cuisine} &middot; {chef.distance}</p>

                {/* Badges */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {chef.verified && <VerifiedChefBadge />}
                  {chef.licensed && <LicensedKitchenBadge />}
                  <HygieneScore score={chef.hygiene} />
                </div>

                {/* Specialties */}
                <div className="flex gap-1.5 mt-2">
                  {chef.specialties.map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded-full bg-muted text-[10px] text-muted-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <LegalFooter />
    </div>
  )
}
