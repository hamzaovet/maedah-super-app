"use client"

import { ArrowLeft, Phone, MessageCircle, Check } from "lucide-react"
import { LegalFooter } from "./legal-footer"

const trackingSteps = [
  { label: "Order Confirmed", labelAr: "تم تأكيد الطلب", time: "2:30 PM", completed: true },
  { label: "Chef Preparing", labelAr: "الطاهي يحضّر", time: "2:35 PM", completed: true },
  { label: "Quality Check", labelAr: "فحص الجودة", time: "2:55 PM", completed: true },
  { label: "Out for Delivery", labelAr: "في الطريق", time: "3:10 PM", completed: false, active: true },
  { label: "Delivered", labelAr: "تم التوصيل", time: "Est. 3:25 PM", completed: false },
]

export function OrderTrackingScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col min-h-[796px] bg-background">
      {/* Header */}
      <div className="bg-primary px-5 pt-12 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-primary-foreground" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-serif font-bold text-primary-foreground">Order Tracking</h1>
        </div>
      </div>

      {/* Order Info */}
      <div className="px-5 pt-5">
        <div className="p-4 bg-card rounded-2xl border border-border">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Order ID</p>
              <p className="text-sm font-bold text-foreground">#MAE-2025-0847</p>
            </div>
            <div className="px-3 py-1 rounded-full bg-gold/10 text-gold text-xs font-medium">
              In Transit
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-sm font-serif text-primary">F</span>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Chef Fatima Al Mansouri</p>
              <p className="text-xs text-muted-foreground">2 items &middot; AED 125</p>
            </div>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="px-5 pt-4">
        <div className="h-40 bg-primary/5 rounded-2xl border border-border flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-8 w-20 h-[1px] bg-primary/40" />
            <div className="absolute top-12 left-4 w-32 h-[1px] bg-primary/30" />
            <div className="absolute top-20 left-12 w-24 h-[1px] bg-primary/20" />
            <div className="absolute top-8 left-20 w-[1px] h-24 bg-primary/30" />
            <div className="absolute top-4 left-32 w-[1px] h-32 bg-primary/20" />
            <div className="absolute bottom-4 right-8 w-20 h-[1px] bg-primary/40" />
            <div className="absolute bottom-12 right-4 w-28 h-[1px] bg-primary/30" />
            <div className="absolute top-4 right-20 w-[1px] h-20 bg-primary/20" />
          </div>
          <div className="relative flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center animate-pulse">
              <div className="w-3 h-3 rounded-full bg-card" />
            </div>
            <p className="text-xs text-muted-foreground">Estimated arrival: 15 min</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="px-5 pt-5">
        <h2 className="text-sm font-semibold text-foreground mb-4">Order Status</h2>
        <div className="flex flex-col">
          {trackingSteps.map((step, i) => (
            <div key={step.label} className="flex gap-3">
              {/* Line and Dot */}
              <div className="flex flex-col items-center">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                  step.completed
                    ? "bg-emerald text-primary-foreground"
                    : step.active
                      ? "bg-gold text-accent-foreground"
                      : "bg-muted text-muted-foreground"
                }`}>
                  {step.completed ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <div className={`w-2 h-2 rounded-full ${step.active ? "bg-accent-foreground" : "bg-muted-foreground/40"}`} />
                  )}
                </div>
                {i < trackingSteps.length - 1 && (
                  <div className={`w-0.5 h-10 ${step.completed ? "bg-emerald" : "bg-border"}`} />
                )}
              </div>

              {/* Content */}
              <div className="pb-6">
                <div className="flex items-center gap-2">
                  <p className={`text-sm font-medium ${step.completed || step.active ? "text-foreground" : "text-muted-foreground"}`}>
                    {step.label}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground" dir="rtl">{step.labelAr}</p>
                <p className="text-[10px] text-muted-foreground/60 mt-0.5">{step.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Driver Contact */}
      <div className="px-5 pb-4 mt-auto">
        <div className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-sm font-serif text-primary">A</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Ahmed - Driver</p>
            <p className="text-xs text-muted-foreground">Toyota Corolla &middot; A 12345</p>
          </div>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center" aria-label="Call driver">
              <Phone className="w-4 h-4 text-primary" />
            </button>
            <button className="w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center" aria-label="Message driver">
              <MessageCircle className="w-4 h-4 text-gold" />
            </button>
          </div>
        </div>
      </div>

      <LegalFooter />
    </div>
  )
}
