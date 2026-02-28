"use client"

import { ArrowLeft, Minus, Plus, Trash2, CreditCard, Banknote, MapPin } from "lucide-react"
import { LegalFooter } from "./legal-footer"
import { useState } from "react"

const cartItems = [
  { name: "Chicken Machboos", chef: "Chef Fatima", price: 45, qty: 2 },
  { name: "Luqaimat (12 pcs)", chef: "Chef Fatima", price: 25, qty: 1 },
]

export function CartCheckoutScreen({ onBack, onPlaceOrder }: { onBack: () => void; onPlaceOrder: () => void }) {
  const [items, setItems] = useState(cartItems)
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cod">("card")

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const delivery = 10
  const vat = Math.round(subtotal * 0.05)
  const total = subtotal + delivery + vat

  const updateQty = (index: number, delta: number) => {
    setItems(prev => prev.map((item, i) => {
      if (i !== index) return item
      const newQty = Math.max(0, item.qty + delta)
      return { ...item, qty: newQty }
    }).filter(item => item.qty > 0))
  }

  return (
    <div className="flex flex-col min-h-[796px] bg-background">
      {/* Header */}
      <div className="bg-primary px-5 pt-12 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-primary-foreground" aria-label="Back">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-serif font-bold text-primary-foreground">Checkout</h1>
        </div>
      </div>

      {/* Delivery Address */}
      <div className="px-5 pt-5">
        <h2 className="text-sm font-semibold text-foreground mb-2">Delivery Address</h2>
        <div className="flex items-start gap-3 p-3 bg-card rounded-xl border border-border">
          <MapPin className="w-4 h-4 text-gold mt-0.5 shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Dubai Marina, Tower 5</p>
            <p className="text-xs text-muted-foreground">Apartment 2301, Dubai Marina, Dubai, UAE</p>
          </div>
          <button className="text-xs text-gold font-medium shrink-0">Change</button>
        </div>
      </div>

      {/* Cart Items */}
      <div className="px-5 pt-5">
        <h2 className="text-sm font-semibold text-foreground mb-2">Order Items</h2>
        <div className="flex flex-col gap-3">
          {items.map((item, index) => (
            <div key={item.name} className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border">
              <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center shrink-0">
                <span className="text-lg font-serif text-primary/30">{item.name[0]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-foreground truncate">{item.name}</h3>
                <p className="text-[10px] text-muted-foreground">{item.chef}</p>
                <span className="text-sm font-bold text-gold">AED {item.price}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => updateQty(index, -1)}
                  className="w-7 h-7 rounded-full border border-border flex items-center justify-center"
                  aria-label={item.qty === 1 ? "Remove item" : "Decrease quantity"}
                >
                  {item.qty === 1 ? <Trash2 className="w-3 h-3 text-destructive" /> : <Minus className="w-3 h-3" />}
                </button>
                <span className="text-sm font-medium w-4 text-center text-foreground">{item.qty}</span>
                <button
                  onClick={() => updateQty(index, 1)}
                  className="w-7 h-7 rounded-full border border-border flex items-center justify-center"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Method */}
      <div className="px-5 pt-5">
        <h2 className="text-sm font-semibold text-foreground mb-2">Payment Method</h2>
        <div className="flex gap-3">
          <button
            onClick={() => setPaymentMethod("card")}
            className={`flex-1 flex items-center gap-2 p-3 rounded-xl border text-left transition-colors ${
              paymentMethod === "card"
                ? "border-gold bg-gold/5"
                : "border-border bg-card"
            }`}
          >
            <CreditCard className={`w-4 h-4 ${paymentMethod === "card" ? "text-gold" : "text-muted-foreground"}`} />
            <div>
              <p className="text-xs font-medium text-foreground">Card</p>
              <p className="text-[10px] text-muted-foreground">Visa **** 4242</p>
            </div>
          </button>
          <button
            onClick={() => setPaymentMethod("cod")}
            className={`flex-1 flex items-center gap-2 p-3 rounded-xl border text-left transition-colors ${
              paymentMethod === "cod"
                ? "border-gold bg-gold/5"
                : "border-border bg-card"
            }`}
          >
            <Banknote className={`w-4 h-4 ${paymentMethod === "cod" ? "text-gold" : "text-muted-foreground"}`} />
            <div>
              <p className="text-xs font-medium text-foreground">Cash</p>
              <p className="text-[10px] text-muted-foreground">Pay on delivery</p>
            </div>
          </button>
        </div>
      </div>

      {/* Order Summary */}
      <div className="px-5 pt-5 mt-auto">
        <div className="p-4 bg-card rounded-xl border border-border">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="text-foreground font-medium">AED {subtotal}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Delivery Fee</span>
              <span className="text-foreground font-medium">AED {delivery}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">VAT (5%)</span>
              <span className="text-foreground font-medium">AED {vat}</span>
            </div>
            <div className="border-t border-border my-1" />
            <div className="flex justify-between">
              <span className="text-sm font-semibold text-foreground">Total</span>
              <span className="text-sm font-bold text-gold">AED {total}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Place Order */}
      <div className="px-5 pt-4 pb-4">
        <button
          onClick={onPlaceOrder}
          className="w-full py-3.5 bg-gold text-accent-foreground rounded-xl text-sm font-bold hover:bg-gold/90 transition-colors"
        >
          Place Order &middot; AED {total}
        </button>
      </div>

      <LegalFooter />
    </div>
  )
}
