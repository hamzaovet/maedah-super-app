export function LegalFooter() {
  return (
    <div className="w-full py-3 px-4 text-center">
      <p className="text-[10px] text-muted-foreground leading-tight">
        {"© All Rights Reserved – Full Mark Work-2025 | Hamza Abbas"}
      </p>
    </div>
  )
}

export function Watermark() {
  return (
    <div className="fixed bottom-4 right-4 z-[100] pointer-events-none select-none">
      <p className="text-[9px] text-foreground/10 font-sans">
        Full Mark Work-2025 | Hamza Abbas
      </p>
    </div>
  )
}
