"use client"

import { ArrowLeft, ShieldCheck, Users, AlertTriangle, CheckCircle2, XCircle, Clock, Search, Eye, ThumbsUp, ThumbsDown } from "lucide-react"
import { HygieneScore } from "./compliance-badges"
import { LegalFooter } from "./legal-footer"
import { useState } from "react"

const overviewStats = [
  { label: "Total Chefs", value: "248", icon: Users, color: "text-emerald" },
  { label: "Pending Approvals", value: "12", icon: Clock, color: "text-gold" },
  { label: "Compliance Alerts", value: "5", icon: AlertTriangle, color: "text-destructive" },
  { label: "Approved Today", value: "8", icon: CheckCircle2, color: "text-emerald" },
]

const pendingApprovals = [
  {
    name: "Chef Noura Al Hashmi",
    cuisine: "Emirati",
    submitted: "2 hours ago",
    documents: ["Trade License", "Food Handler Cert", "Kitchen Photos"],
    status: "pending",
    initial: "N",
  },
  {
    name: "Chef Vikram Patel",
    cuisine: "Indian",
    submitted: "5 hours ago",
    documents: ["Trade License", "Food Handler Cert"],
    status: "pending",
    initial: "V",
  },
  {
    name: "Chef Yuki Tanaka",
    cuisine: "Japanese",
    submitted: "1 day ago",
    documents: ["Trade License", "Food Handler Cert", "Kitchen Photos", "Health Screening"],
    status: "pending",
    initial: "Y",
  },
]

const complianceAlerts = [
  { chef: "Chef Rashid Hassan", issue: "Hygiene inspection overdue", severity: "high", daysOverdue: 5 },
  { chef: "Chef Priya Sharma", issue: "Food handler cert expiring", severity: "medium", daysOverdue: 0 },
  { chef: "Chef Ming Wei", issue: "Kitchen license renewal needed", severity: "high", daysOverdue: 3 },
  { chef: "Chef Sara Ahmed", issue: "Health screening due", severity: "low", daysOverdue: 0 },
  { chef: "Chef Omar Khalil", issue: "Temperature log missing", severity: "medium", daysOverdue: 1 },
]

const monitoringChefs = [
  { name: "Chef Fatima Al Mansouri", hygiene: 96, orders: 342, complaints: 0, status: "excellent" },
  { name: "Chef Rashid Hassan", hygiene: 94, orders: 287, complaints: 1, status: "good" },
  { name: "Chef Priya Sharma", hygiene: 92, orders: 215, complaints: 0, status: "good" },
  { name: "Chef Ming Wei", hygiene: 88, orders: 198, complaints: 2, status: "watch" },
  { name: "Chef Sara Ahmed", hygiene: 98, orders: 156, complaints: 0, status: "excellent" },
]

export function AdminPanel({ onBack }: { onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<"approvals" | "alerts" | "monitoring">("approvals")

  return (
    <div className="flex flex-col min-h-[796px] bg-background">
      {/* Header */}
      <div className="bg-primary px-5 pt-12 pb-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="text-primary-foreground" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-serif font-bold text-primary-foreground">Admin Panel</h1>
            <p className="text-xs text-primary-foreground/50">Compliance & Food Safety</p>
          </div>
          <ShieldCheck className="w-5 h-5 text-gold" />
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 bg-primary-foreground/10 rounded-xl px-4 py-2.5">
          <Search className="w-4 h-4 text-primary-foreground/40" />
          <span className="text-primary-foreground/40 text-sm">Search chefs, issues...</span>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="px-5 pt-5">
        <div className="grid grid-cols-2 gap-3">
          {overviewStats.map((stat) => (
            <div key={stat.label} className="p-3 bg-card rounded-xl border border-border">
              <stat.icon className={`w-4 h-4 ${stat.color} mb-1.5`} />
              <p className="text-lg font-bold text-foreground">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 pt-5">
        <div className="flex gap-1 bg-muted rounded-xl p-1">
          {([
            { key: "approvals" as const, label: "Approvals" },
            { key: "alerts" as const, label: "Alerts" },
            { key: "monitoring" as const, label: "Monitoring" },
          ]).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2 text-xs font-medium rounded-lg transition-colors ${
                activeTab === tab.key
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-5 pt-4 pb-6 flex-1">
        {activeTab === "approvals" && (
          <div className="flex flex-col gap-3">
            <p className="text-xs text-muted-foreground mb-1">
              {pendingApprovals.length} chefs awaiting approval
            </p>
            {pendingApprovals.map((chef) => (
              <div key={chef.name} className="bg-card rounded-xl border border-border p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <span className="text-sm font-serif text-gold">{chef.initial}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold text-foreground">{chef.name}</h3>
                    <p className="text-xs text-muted-foreground">{chef.cuisine} &middot; {chef.submitted}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {chef.documents.map((doc) => (
                        <span key={doc} className="px-2 py-0.5 rounded-full bg-muted text-[10px] text-muted-foreground">
                          {doc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-primary/5 text-xs font-medium text-foreground hover:bg-primary/10 transition-colors">
                    <Eye className="w-3.5 h-3.5" />
                    Review
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-emerald/10 text-xs font-medium text-emerald hover:bg-emerald/20 transition-colors">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    Approve
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-destructive/10 text-xs font-medium text-destructive hover:bg-destructive/20 transition-colors">
                    <ThumbsDown className="w-3.5 h-3.5" />
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "alerts" && (
          <div className="flex flex-col gap-2">
            <p className="text-xs text-muted-foreground mb-1">
              {complianceAlerts.length} active compliance alerts
            </p>
            {complianceAlerts.map((alert, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
                <div className={`w-2 h-2 rounded-full shrink-0 ${
                  alert.severity === "high" ? "bg-destructive" :
                  alert.severity === "medium" ? "bg-gold" :
                  "bg-emerald-light"
                }`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground">{alert.chef}</p>
                  <p className="text-[10px] text-muted-foreground">{alert.issue}</p>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${
                  alert.severity === "high" ? "bg-destructive/10 text-destructive" :
                  alert.severity === "medium" ? "bg-gold/10 text-gold" :
                  "bg-emerald-light/10 text-emerald-light"
                }`}>
                  {alert.severity}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "monitoring" && (
          <div className="flex flex-col gap-2">
            <p className="text-xs text-muted-foreground mb-1">
              Food safety monitoring for {monitoringChefs.length} active chefs
            </p>
            {monitoringChefs.map((chef) => (
              <div key={chef.name} className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{chef.name}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <HygieneScore score={chef.hygiene} />
                    <span className="text-[10px] text-muted-foreground">{chef.orders} orders</span>
                    <span className="text-[10px] text-muted-foreground">{chef.complaints} complaints</span>
                  </div>
                </div>
                <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${
                  chef.status === "excellent" ? "bg-emerald/10 text-emerald" :
                  chef.status === "good" ? "bg-gold/10 text-gold" :
                  "bg-destructive/10 text-destructive"
                }`}>
                  {chef.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <LegalFooter />
    </div>
  )
}
