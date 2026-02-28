"use client"

import { useState } from "react"
import { PhoneFrame } from "@/components/maedah/phone-frame"
import { Watermark } from "@/components/maedah/legal-footer"
import { SplashScreen } from "@/components/maedah/splash-screen"
import { OnboardingScreens } from "@/components/maedah/onboarding-screens"
import { HomeScreen } from "@/components/maedah/home-screen"
import { MarketplaceScreen } from "@/components/maedah/marketplace-screen"
import { ChefProfileScreen } from "@/components/maedah/chef-profile-screen"
import { MealDetailsScreen } from "@/components/maedah/meal-details-screen"
import { CartCheckoutScreen } from "@/components/maedah/cart-checkout-screen"
import { OrderTrackingScreen } from "@/components/maedah/order-tracking-screen"
import { ChefDashboard } from "@/components/maedah/chef-dashboard"
import { AdminPanel } from "@/components/maedah/admin-panel"
import { InvestorDashboard } from "@/components/maedah/investor-dashboard"
import { Smartphone, ChefHat, ShieldCheck, BarChart3, ArrowRight } from "lucide-react"

type Screen =
  | "splash"
  | "onboarding"
  | "home"
  | "marketplace"
  | "chef-profile"
  | "meal-details"
  | "cart"
  | "order-tracking"
  | "chef-dashboard"
  | "admin-panel"
  | "investor-dashboard"

type AppSection = "customer" | "chef" | "admin" | "investor"

const appSections = [
  {
    key: "customer" as AppSection,
    label: "Customer App",
    labelAr: "تطبيق العميل",
    description: "Browse verified home chefs, order meals, track delivery",
    icon: Smartphone,
    startScreen: "splash" as Screen,
  },
  {
    key: "chef" as AppSection,
    label: "Chef Dashboard",
    labelAr: "لوحة الطاهي",
    description: "Manage orders, earnings, compliance status",
    icon: ChefHat,
    startScreen: "chef-dashboard" as Screen,
  },
  {
    key: "admin" as AppSection,
    label: "Admin Panel",
    labelAr: "لوحة المشرف",
    description: "Chef approvals, food safety monitoring",
    icon: ShieldCheck,
    startScreen: "admin-panel" as Screen,
  },
  {
    key: "investor" as AppSection,
    label: "Investor Dashboard",
    labelAr: "لوحة المستثمر",
    description: "KPIs, revenue charts, growth metrics",
    icon: BarChart3,
    startScreen: "investor-dashboard" as Screen,
  },
]

export default function MaedahApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen | null>(null)
  const [screenHistory, setScreenHistory] = useState<Screen[]>([])

  const navigateTo = (screen: Screen) => {
    setScreenHistory((prev) => [...prev, currentScreen || "splash"])
    setCurrentScreen(screen)
  }

  const goBack = () => {
    const prev = screenHistory[screenHistory.length - 1]
    setScreenHistory((h) => h.slice(0, -1))
    if (prev) {
      setCurrentScreen(prev)
    } else {
      setCurrentScreen(null)
    }
  }

  const goHome = () => {
    setScreenHistory([])
    setCurrentScreen(null)
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "splash":
        return <SplashScreen onContinue={() => navigateTo("onboarding")} />
      case "onboarding":
        return <OnboardingScreens onComplete={() => navigateTo("home")} />
      case "home":
        return (
          <HomeScreen
            onNavigate={(screen) => navigateTo(screen as Screen)}
          />
        )
      case "marketplace":
        return (
          <MarketplaceScreen
            onBack={goBack}
            onChefSelect={() => navigateTo("chef-profile")}
          />
        )
      case "chef-profile":
        return (
          <ChefProfileScreen
            onBack={goBack}
            onMealSelect={() => navigateTo("meal-details")}
          />
        )
      case "meal-details":
        return (
          <MealDetailsScreen
            onBack={goBack}
            onAddToCart={() => navigateTo("cart")}
          />
        )
      case "cart":
        return (
          <CartCheckoutScreen
            onBack={goBack}
            onPlaceOrder={() => navigateTo("order-tracking")}
          />
        )
      case "order-tracking":
        return <OrderTrackingScreen onBack={goBack} />
      case "chef-dashboard":
        return <ChefDashboard onBack={goHome} />
      case "admin-panel":
        return <AdminPanel onBack={goHome} />
      case "investor-dashboard":
        return <InvestorDashboard onBack={goHome} />
      default:
        return null
    }
  }

  // Main Hub view
  if (currentScreen === null) {
    return (
      <main className="min-h-screen bg-primary flex flex-col items-center justify-center px-4 py-8">
        <Watermark />

        {/* Brand */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-4">
            <div className="w-14 h-14 rounded-full bg-gold/30 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none" className="text-gold">
                <path d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20S35.046 4 24 4z" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M16 28c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="20" cy="18" r="2" fill="currentColor"/>
                <circle cx="28" cy="18" r="2" fill="currentColor"/>
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-serif font-bold text-primary-foreground tracking-tight">
            {"Ma'edah UAE"}
          </h1>
          <p className="text-primary-foreground/40 text-sm mt-1">
            Regulated Home Food Super App
          </p>
          <p className="text-gold/60 text-base font-serif mt-2" dir="rtl">
            {"مائدة الإمارات"}
          </p>
        </div>

        {/* App Sections */}
        <div className="w-full max-w-md flex flex-col gap-3">
          {appSections.map((section) => (
            <button
              key={section.key}
              onClick={() => setCurrentScreen(section.startScreen)}
              className="flex items-center gap-4 p-4 bg-primary-foreground/5 border border-primary-foreground/10 rounded-2xl text-left hover:bg-primary-foreground/10 hover:border-gold/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold/20 transition-colors">
                <section.icon className="w-5 h-5 text-gold" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold text-primary-foreground">{section.label}</h2>
                  <span className="text-xs text-gold/50 font-serif" dir="rtl">{section.labelAr}</span>
                </div>
                <p className="text-xs text-primary-foreground/40 mt-0.5">{section.description}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-primary-foreground/20 group-hover:text-gold transition-colors shrink-0" />
            </button>
          ))}
        </div>

        {/* Legal Footer */}
        <div className="mt-10 text-center">
          <p className="text-[10px] text-primary-foreground/20 leading-tight">
            {"© All Rights Reserved – Full Mark Work-2025 | Hamza Abbas"}
          </p>
        </div>
      </main>
    )
  }

  // Phone Frame view for all screens
  return (
    <main className="min-h-screen bg-primary/95 flex flex-col items-center justify-center px-4 py-8">
      <Watermark />

      {/* Back to Hub */}
      <button
        onClick={goHome}
        className="mb-4 text-xs text-primary-foreground/40 hover:text-gold transition-colors flex items-center gap-1"
      >
        <ArrowRight className="w-3 h-3 rotate-180" />
        Back to App Hub
      </button>

      <PhoneFrame>{renderScreen()}</PhoneFrame>

      {/* Screen navigation hints */}
      <div className="mt-4 text-center">
        <p className="text-[10px] text-primary-foreground/20">
          Interactive prototype &middot; Tap elements to navigate
        </p>
      </div>
    </main>
  )
}
