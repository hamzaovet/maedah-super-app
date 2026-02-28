"use client"

import { ArrowLeft, TrendingUp, Users, DollarSign, ShoppingBag, Target, BarChart3, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { LegalFooter } from "./legal-footer"
import {
  Line,
  LineChart,
  Bar,
  BarChart,
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
} from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const emerald = "#0E3B3B"
const gold = "#C9A86A"
const emeraldLight = "#1A5C5C"
const goldLight = "#D4B87A"
const teal = "#2D7A7A"

const kpiData = [
  { label: "Monthly Revenue", value: "AED 2.4M", change: "+23%", positive: true, icon: DollarSign },
  { label: "Active Users", value: "48.2K", change: "+12%", positive: true, icon: Users },
  { label: "Total Orders", value: "15.8K", change: "+18%", positive: true, icon: ShoppingBag },
  { label: "Avg. Order Value", value: "AED 152", change: "+5%", positive: true, icon: Target },
]

const revenueData = [
  { month: "Jul", revenue: 850, target: 800 },
  { month: "Aug", revenue: 1020, target: 900 },
  { month: "Sep", revenue: 1180, target: 1000 },
  { month: "Oct", revenue: 1350, target: 1100 },
  { month: "Nov", revenue: 1680, target: 1200 },
  { month: "Dec", revenue: 1920, target: 1400 },
  { month: "Jan", revenue: 2150, target: 1600 },
  { month: "Feb", revenue: 2400, target: 1800 },
]

const userGrowthData = [
  { month: "Jul", customers: 12400, chefs: 85 },
  { month: "Aug", customers: 18200, chefs: 112 },
  { month: "Sep", customers: 24500, chefs: 148 },
  { month: "Oct", customers: 29800, chefs: 178 },
  { month: "Nov", customers: 35600, chefs: 205 },
  { month: "Dec", customers: 40100, chefs: 228 },
  { month: "Jan", customers: 44300, chefs: 240 },
  { month: "Feb", customers: 48200, chefs: 248 },
]

const ordersByCategory = [
  { name: "Emirati", value: 35 },
  { name: "Arabic", value: 28 },
  { name: "Indian", value: 20 },
  { name: "Asian", value: 12 },
  { name: "Other", value: 5 },
]
const pieColors = [emerald, gold, emeraldLight, goldLight, teal]

const unitEconomics = [
  { label: "Customer Acquisition Cost", value: "AED 18", change: "-12%", positive: true },
  { label: "Lifetime Value (LTV)", value: "AED 840", change: "+8%", positive: true },
  { label: "LTV:CAC Ratio", value: "46.7x", change: "+22%", positive: true },
  { label: "Monthly Burn Rate", value: "AED 380K", change: "-5%", positive: true },
  { label: "Gross Margin", value: "32%", change: "+3%", positive: true },
  { label: "Runway", value: "24 months", change: "+2", positive: true },
]

export function InvestorDashboard({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col min-h-[796px] bg-background">
      {/* Header */}
      <div className="bg-primary px-5 pt-12 pb-5">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="text-primary-foreground" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-serif font-bold text-primary-foreground">Investor Dashboard</h1>
            <p className="text-xs text-primary-foreground/50">{"Ma'edah UAE - Q1 2025 Performance"}</p>
          </div>
          <BarChart3 className="w-5 h-5 text-gold" />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="px-5 pt-5">
        <div className="grid grid-cols-2 gap-3">
          {kpiData.map((kpi) => (
            <div key={kpi.label} className="p-3 bg-card rounded-xl border border-border">
              <div className="flex items-center justify-between mb-1.5">
                <kpi.icon className="w-3.5 h-3.5 text-gold" />
                <span className={`text-[10px] font-medium flex items-center gap-0.5 ${
                  kpi.positive ? "text-emerald" : "text-destructive"
                }`}>
                  {kpi.positive ? <ArrowUpRight className="w-2.5 h-2.5" /> : <ArrowDownRight className="w-2.5 h-2.5" />}
                  {kpi.change}
                </span>
              </div>
              <p className="text-base font-bold text-foreground">{kpi.value}</p>
              <p className="text-[10px] text-muted-foreground">{kpi.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="px-5 pt-5">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-semibold text-foreground">Revenue Growth</h2>
              <p className="text-[10px] text-muted-foreground">{"AED '000s - Last 8 months"}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: gold }} />
                <span className="text-[9px] text-muted-foreground">Revenue</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: emeraldLight }} />
                <span className="text-[9px] text-muted-foreground">Target</span>
              </div>
            </div>
          </div>
          <ChartContainer
            config={{
              revenue: { label: "Revenue", color: gold },
              target: { label: "Target", color: emeraldLight },
            }}
            className="h-[140px] w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={gold} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={gold} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#5A7272" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fill: "#5A7272" }} axisLine={false} tickLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area type="monotone" dataKey="revenue" stroke={gold} fill="url(#revGrad)" strokeWidth={2} />
                <Line type="monotone" dataKey="target" stroke={emeraldLight} strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </div>

      {/* User Growth Chart */}
      <div className="px-5 pt-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-semibold text-foreground">User Growth</h2>
              <p className="text-[10px] text-muted-foreground">Customers & Chefs</p>
            </div>
          </div>
          <ChartContainer
            config={{
              customers: { label: "Customers", color: emerald },
              chefs: { label: "Chefs", color: gold },
            }}
            className="h-[120px] w-full"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userGrowthData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fontSize: 9, fill: "#5A7272" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 9, fill: "#5A7272" }} axisLine={false} tickLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="customers" fill={emerald} radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </div>

      {/* Orders by Category Pie */}
      <div className="px-5 pt-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <h2 className="text-sm font-semibold text-foreground mb-3">Orders by Cuisine</h2>
          <div className="flex items-center gap-4">
            <ChartContainer
              config={{
                Emirati: { label: "Emirati", color: emerald },
                Arabic: { label: "Arabic", color: gold },
                Indian: { label: "Indian", color: emeraldLight },
                Asian: { label: "Asian", color: goldLight },
                Other: { label: "Other", color: teal },
              }}
              className="h-[100px] w-[100px] shrink-0"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={ordersByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={25}
                    outerRadius={45}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {ordersByCategory.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={pieColors[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
            <div className="flex flex-col gap-1.5 flex-1">
              {ordersByCategory.map((cat, i) => (
                <div key={cat.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: pieColors[i] }} />
                  <span className="text-[10px] text-foreground flex-1">{cat.name}</span>
                  <span className="text-[10px] font-medium text-foreground">{cat.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Unit Economics */}
      <div className="px-5 pt-4 pb-6">
        <h2 className="text-sm font-semibold text-foreground mb-3">Unit Economics</h2>
        <div className="grid grid-cols-2 gap-2">
          {unitEconomics.map((item) => (
            <div key={item.label} className="p-3 bg-card rounded-xl border border-border">
              <p className="text-[10px] text-muted-foreground">{item.label}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm font-bold text-foreground">{item.value}</span>
                <span className={`text-[9px] font-medium ${item.positive ? "text-emerald" : "text-destructive"}`}>
                  {item.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <LegalFooter />
    </div>
  )
}
