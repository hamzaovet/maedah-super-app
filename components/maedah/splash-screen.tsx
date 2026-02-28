"use client"

import { LegalFooter } from "./legal-footer"

export function SplashScreen({ onContinue }: { onContinue: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[796px] bg-primary px-8 cursor-pointer"
      onClick={onContinue}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onContinue()}
    >
      <div className="flex flex-col items-center gap-6 animate-in fade-in duration-1000">
        {/* Logo Mark */}
        <div className="w-28 h-28 rounded-full bg-gold/20 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-gold/40 flex items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-gold">
              <path d="M24 4C12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20S35.046 4 24 4z" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M16 28c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="20" cy="18" r="2" fill="currentColor"/>
              <circle cx="28" cy="18" r="2" fill="currentColor"/>
              <path d="M24 32v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M14 12l4 4M34 12l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        {/* Brand Name */}
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold text-primary-foreground tracking-tight">
            {"Ma'edah"}
          </h1>
          <p className="text-gold text-sm font-medium mt-1 tracking-widest uppercase">
            UAE
          </p>
        </div>

        {/* Arabic subtitle */}
        <p className="text-primary-foreground/60 text-lg font-serif" dir="rtl">
          {"مائدة الإمارات"}
        </p>

        {/* Tagline */}
        <p className="text-primary-foreground/50 text-xs text-center max-w-[240px] leading-relaxed">
          Regulated Home Food Marketplace
        </p>

        {/* Tap indicator */}
        <div className="mt-8 flex flex-col items-center gap-2 animate-pulse">
          <div className="w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-gold" />
          </div>
          <p className="text-primary-foreground/30 text-[10px]">Tap to continue</p>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <div className="text-center pb-1">
          <p className="text-[10px] text-primary-foreground/30 leading-tight">
            {"© All Rights Reserved – Full Mark Work-2025 | Hamza Abbas"}
          </p>
        </div>
      </div>
    </div>
  )
}
