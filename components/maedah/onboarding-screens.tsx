"use client"

import { useState } from "react"
import { ChevronRight, ShieldCheck, Utensils, Sparkles } from "lucide-react"
import { LegalFooter } from "./legal-footer"

const slides = [
  {
    icon: Utensils,
    title: "Discover Home Chefs",
    titleAr: "اكتشف الطهاة المنزليين",
    description: "Explore authentic homemade cuisines from verified home chefs across the UAE.",
    descriptionAr: "اكتشف المأكولات المنزلية الأصيلة من طهاة منزليين معتمدين في جميع أنحاء الإمارات",
  },
  {
    icon: ShieldCheck,
    title: "Fully Regulated",
    titleAr: "منظم بالكامل",
    description: "Every chef is verified, every kitchen is licensed, and every meal meets food safety standards.",
    descriptionAr: "كل طاهٍ معتمد، كل مطبخ مرخص، وكل وجبة تلبي معايير سلامة الغذاء",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Discovery",
    titleAr: "اكتشاف بالذكاء الاصطناعي",
    description: "Our AI learns your tastes, dietary needs, and preferences to recommend perfect meals.",
    descriptionAr: "يتعلم ذكاؤنا الاصطناعي أذواقك واحتياجاتك الغذائية لتوصية الوجبات المثالية",
  },
]

export function OnboardingScreens({ onComplete }: { onComplete: () => void }) {
  const [current, setCurrent] = useState(0)

  const next = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1)
    } else {
      onComplete()
    }
  }

  const slide = slides[current]
  const Icon = slide.icon

  return (
    <div className="flex flex-col min-h-[796px] bg-card">
      {/* Skip */}
      <div className="flex justify-end pt-12 px-6">
        <button
          onClick={onComplete}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 gap-8">
        {/* Icon */}
        <div className="w-24 h-24 rounded-full bg-primary/5 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Icon className="w-8 h-8 text-gold" />
          </div>
        </div>

        {/* English */}
        <div className="text-center">
          <h2 className="text-2xl font-serif font-bold text-foreground text-balance">
            {slide.title}
          </h2>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed max-w-[280px]">
            {slide.description}
          </p>
        </div>

        {/* Arabic */}
        <div className="text-center" dir="rtl">
          <h3 className="text-xl font-serif font-bold text-foreground">
            {slide.titleAr}
          </h3>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed max-w-[280px]">
            {slide.descriptionAr}
          </p>
        </div>
      </div>

      {/* Pagination & Next */}
      <div className="px-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          {/* Dots */}
          <div className="flex gap-2">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === current ? "w-8 bg-gold" : "w-1.5 bg-border"
                }`}
              />
            ))}
          </div>

          {/* Next */}
          <button
            onClick={next}
            className="w-12 h-12 rounded-full bg-primary flex items-center justify-center hover:bg-emerald-light transition-colors"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5 text-primary-foreground" />
          </button>
        </div>

        <LegalFooter />
      </div>
    </div>
  )
}
