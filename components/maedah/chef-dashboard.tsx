"use client"

import { ArrowLeft, DollarSign, ShoppingBag, Star, Clock, TrendingUp, ShieldCheck, AlertTriangle, CheckCircle2, XCircle } from "lucide-react"
import { VerifiedChefBadge, LicensedKitchenBadge, HygieneScore } from "./compliance-badges"
import { LegalFooter } from "./legal-footer"

const stats = [
  { label: "Today's Orders", value: "12", icon: ShoppingBag, change: "+3" },
  { label: "Earnings", value: "AED 1,245", icon: DollarSign, change: "+18%" },
  { label: "Rating", value: "4.9", icon: Star, change: "+0.1" },
  { label: "Avg. Prep Time", value: "28 min", icon: Clock, change: "-2 min" },
]

const recentOrders = [
  { id: "#0847", items: "Chicken Machboos x2", customer: "Ahmad K.", amount: "AED 90", status: "preparing", time: "5 min ago" },
  { id: "#0846", items: "Lamb Harees x1", customer: "Sarah M.", amount: "AED 55", status: "ready", time: "15 min ago" },
  { id: "#0845", items: "Luqaimat x3", customer: "James L.", amount: "AED 75", status: "delivered", time: "45 min ago" },
  { id: "#0844", items: "Thareed x1, Balaleet x2", customer: "Maha R.", amount: "AED 110", status: "delivered", time: "1 hr ago" },
]

const complianceItems = [
  { label: "Food Handler Certificate", status: "valid", expiry: "Dec 2025" },
  { label: "Kitchen License (ADAFSA)", status: "valid", expiry: "Mar 2026" },
  { label: "Hygiene Inspection", status: "due", expiry: "Overdue by 5 days" },
  { label: "Health Screening", status: "valid", expiry: "Jun 2026" },
]

const weeklyEarnings = [
  { day: "Mon", amount: 320 },
  { day: "Tue", amount: 480 },
  { day: "Wed", amount: 290 },
  { day: "Thu", amount: 560 },
  { day: "Fri", amount: 720 },
  { day: "Sat", amount: 650 },
  { day: "Sun", amount: 410 },
]

const maxEarning = Math.max(...weeklyEarnings.map(e => e.amount))

export function ChefDashboard({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col min-h-[796px] bg-background">
      {/* Header */}
      <div className="bg-primary px-5 pt-12 pb-5">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="text-primary-foreground" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-serif font-bold text-primary-foreground">Chef Dashboard</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center border border-gold/30">
            <span className="text-lg font-serif text-gold">F</span>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-primary-foreground">Chef Fatima Al Mansouri</h2>
            <div className="flex gap-2 mt-1">
              <VerifiedChefBadge />
              <LicensedKitchenBadge />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-5 pt-5">
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div key={stat.label} className="p-3 bg-card rounded-xl border border-border">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className="w-4 h-4 text-gold" />
                <span className="text-[10px] text-emerald font-medium flex items-center gap-0.5">
                  <TrendingUp className="w-2.5 h-2.5" />
                  {stat.change}
                </span>
              </div>
              <p className="text-lg font-bold text-foreground">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Earnings Chart */}
      <div className="px-5 pt-5">
        <h2 className="text-sm font-semibold text-foreground mb-3">Weekly Earnings</h2>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-end justify-between gap-2 h-28">
            {weeklyEarnings.map((day) => (
              <div key={day.day} className="flex flex-col items-center gap-1 flex-1">
                <div
                  className="w-full rounded-t-md bg-gold/80 transition-all"
                  style={{ height: `${(day.amount / maxEarning) * 100}%` }}
                />
                <span className="text-[9px] text-muted-foreground">{day.day}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
            <span className="text-xs text-muted-foreground">Total this week</span>
            <span className="text-sm font-bold text-gold">AED {weeklyEarnings.reduce((s, d) => s + d.amount, 0).toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="px-5 pt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Recent Orders</h2>
          <button className="text-xs text-gold font-medium">View All</button>
        </div>
        <div className="flex flex-col gap-2">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-foreground">{order.id}</span>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    order.status === "preparing" ? "bg-gold/10 text-gold" :
                    order.status === "ready" ? "bg-emerald/10 text-emerald" :
                    "bg-muted text-muted-foreground"
                  }`}>
                    {order.status}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">{order.items}</p>
                <p className="text-[10px] text-muted-foreground">{order.customer} &middot; {order.time}</p>
              </div>
              <span className="text-sm font-bold text-foreground shrink-0">{order.amount}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Status */}
      <div className="px-5 pt-5 pb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Compliance Status</h2>
          <HygieneScore score={96} />
        </div>
        <div className="flex flex-col gap-2">
          {complianceItems.map((item) => (
            <div key={item.label} className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
              {item.status === "valid" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald shrink-0" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-gold shrink-0" />
              )}
              <div className="flex-1">
                <p className="text-xs font-medium text-foreground">{item.label}</p>
                <p className={`text-[10px] ${item.status === "valid" ? "text-muted-foreground" : "text-gold"}`}>
                  {item.expiry}
                </p>
              </div>
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                item.status === "valid" ? "bg-emerald/10 text-emerald" : "bg-gold/10 text-gold"
              }`}>
                {item.status === "valid" ? "Valid" : "Action Needed"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <LegalFooter />
    </div>
  )
}
