"use client"

import { useState } from "react"

export function LanguageToggle() {
  const [lang, setLang] = useState<"EN" | "AR">("EN")
  return (
    <button
      onClick={() => setLang(lang === "EN" ? "AR" : "EN")}
      className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-border text-xs font-medium text-foreground bg-card hover:bg-muted transition-colors"
      aria-label={`Switch to ${lang === "EN" ? "Arabic" : "English"}`}
    >
      <span className={lang === "EN" ? "text-gold font-semibold" : "text-muted-foreground"}>EN</span>
      <span className="text-muted-foreground">|</span>
      <span className={lang === "AR" ? "text-gold font-semibold" : "text-muted-foreground"}>AR</span>
    </button>
  )
}
