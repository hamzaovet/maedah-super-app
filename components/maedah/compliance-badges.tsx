import { ShieldCheck, Award, Utensils, Sparkles } from "lucide-react"

export function VerifiedChefBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald/10 text-emerald text-[11px] font-medium">
      <ShieldCheck className="w-3 h-3" />
      Verified Chef
    </span>
  )
}

export function LicensedKitchenBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gold/10 text-gold text-[11px] font-medium">
      <Award className="w-3 h-3" />
      Licensed Kitchen
    </span>
  )
}

export function FoodSafetyBadge() {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-light/10 text-emerald-light text-[11px] font-medium">
      <Utensils className="w-3 h-3" />
      Food Safety Approved
    </span>
  )
}

export function HygieneScore({ score }: { score: number }) {
  const getColor = () => {
    if (score >= 90) return "text-emerald bg-emerald/10"
    if (score >= 75) return "text-gold bg-gold/10"
    return "text-destructive bg-destructive/10"
  }
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${getColor()}`}>
      <Sparkles className="w-3 h-3" />
      Hygiene: {score}%
    </span>
  )
}
