"use client"

import type { ReactNode } from "react"

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto w-[375px] min-h-[812px] bg-card rounded-[3rem] shadow-2xl border-[8px] border-foreground/10 overflow-hidden">
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[160px] h-[34px] bg-foreground/10 rounded-b-[1.2rem] z-50" />
      {/* Screen Content */}
      <div className="relative w-full h-full min-h-[796px] overflow-y-auto">
        {children}
      </div>
      {/* Home Indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-foreground/20 rounded-full" />
    </div>
  )
}
