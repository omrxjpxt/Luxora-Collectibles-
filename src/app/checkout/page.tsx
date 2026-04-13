"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/CartContext";
import { ShieldCheck, Lock } from "lucide-react";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();
  
  const [isProcessing, setIsProcessing] = useState(false);

  const shipping = subtotal > 500 ? 0 : 45.0; 
  const tax = subtotal * 0.08; 
  const total = subtotal + shipping + tax;

  // If they refresh or land without items
  if (items.length === 0) {
    if (typeof window !== "undefined") {
      router.push("/cart");
    }
    return null;
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call for order placement
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      // Dummy redirect to tracking. In a real app we'd redirect to a success page with an order ID.
      router.push("/track-order?success=true");
    }, 2000);
  };

  return (
    <div className="container mx-auto px-4 md:px-6 max-w-7xl py-16 md:py-24 min-h-screen">
      <div className="mb-12 md:mb-16 border-b border-foreground/10 pb-6 md:pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h1 className="text-4xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-foreground to-silver">Checkout</h1>
        <div className="flex items-center gap-2 text-silver text-xs uppercase tracking-widest font-bold">
          <Lock size={14} className="text-accent-red" /> Secure Encrypted Connection
        </div>
      </div>

      <div className="flex flex-col lg:flex-row-reverse gap-16">
        
        {/* Order Summary Sidebar (Right) */}
        <div className="w-full lg:w-96 flex-shrink-0">
          <div className="bg-charcoal border border-foreground/5 rounded-sm p-8 sticky top-32 shadow-xl">
            <h3 className="font-display text-xl font-bold mb-6">In Your Cart</h3>
            
            <div className="flex flex-col gap-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="relative">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 object-cover rounded-sm border border-foreground/5 bg-background shadow-sm"
                    />
                    <span className="absolute -top-2 -right-2 bg-background border border-foreground/10 text-xs w-5 h-5 flex items-center justify-center rounded-full shadow-sm text-foreground">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <span className="text-sm font-medium leading-tight truncate">{item.name}</span>
                    <span className="text-silver text-xs mt-1">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-foreground/10 pt-6 flex flex-col gap-3 text-sm">
              <div className="flex justify-between items-center text-silver">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-silver">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between items-center text-silver">
                <span>Taxes</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-foreground/10 pt-4 mt-6">
              <div className="flex justify-between items-center font-bold text-xl tracking-wide">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Checkout Form (Left) */}
        <div className="flex-1">
          <form onSubmit={handlePlaceOrder} className="flex flex-col gap-10">
            {/* Contact Information */}
            <section>
              <h2 className="text-xl font-display font-semibold mb-6 flex items-center gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-background border border-foreground/10 text-xs font-bold text-foreground shadow-sm">1</span>
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-silver">Email Address</label>
                  <input required type="email" className="bg-background border border-foreground/10 rounded-sm py-3 px-4 focus:outline-none focus:border-accent-red/50 transition-colors shadow-sm" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-silver">Phone Number</label>
                  <input required type="tel" className="bg-background border border-foreground/10 rounded-sm py-3 px-4 focus:outline-none focus:border-accent-red/50 transition-colors shadow-sm" />
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section>
              <h2 className="text-xl font-display font-semibold mb-6 flex items-center gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-background border border-foreground/10 shadow-sm text-xs font-bold text-foreground">2</span>
                Shipping Address
              </h2>
              <div className="flex flex-col gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-silver">First Name</label>
                    <input required type="text" className="bg-background border border-foreground/10 rounded-sm py-3 px-4 focus:outline-none focus:border-accent-red/50 transition-colors shadow-sm" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-silver">Last Name</label>
                    <input required type="text" className="bg-background border border-foreground/10 rounded-sm py-3 px-4 focus:outline-none focus:border-accent-red/50 transition-colors shadow-sm" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-silver">Street Address</label>
                  <input required type="text" className="bg-background border border-foreground/10 rounded-sm py-3 px-4 focus:outline-none focus:border-accent-red/50 transition-colors shadow-sm" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-silver">City</label>
                    <input required type="text" className="bg-background border border-foreground/10 rounded-sm py-3 px-4 focus:outline-none focus:border-accent-red/50 transition-colors shadow-sm" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-silver">State / Province</label>
                    <input required type="text" className="bg-background border border-foreground/10 rounded-sm py-3 px-4 focus:outline-none focus:border-accent-red/50 transition-colors shadow-sm" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm text-silver">Postal Code</label>
                    <input required type="text" className="bg-background border border-foreground/10 rounded-sm py-3 px-4 focus:outline-none focus:border-accent-red/50 transition-colors shadow-sm" />
                  </div>
                </div>
              </div>
            </section>

            {/* Payment (Dummy block) */}
            <section>
              <h2 className="text-xl font-display font-semibold mb-6 flex items-center gap-3">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-background border border-foreground/10 text-xs font-bold shadow-sm">3</span>
                Payment Method
              </h2>
              <div className="border border-foreground/10 bg-charcoal rounded-sm p-6 flex flex-col gap-4 shadow-sm">
                <p className="text-silver text-sm mb-2">Since this is a demonstration environment, no real payment will be processed. You can simply submit the order.</p>
                
                <div className="flex items-center gap-4 bg-background p-4 border border-foreground/5 rounded-sm opacity-50 pointer-events-none">
                  <div className="w-5 h-5 rounded-full border-4 border-foreground bg-accent-red flex-shrink-0" />
                  <span className="font-medium">Standard Credit Card</span>
                  <div className="ml-auto flex gap-2">
                    <div className="w-8 h-5 bg-foreground/20 rounded-xs" />
                    <div className="w-8 h-5 bg-foreground/20 rounded-xs" />
                  </div>
                </div>
              </div>
            </section>

            {/* Submit Block */}
            <div className="pt-6 border-t border-foreground/10">
              <button 
                type="submit"
                disabled={isProcessing}
                className="w-full md:w-auto min-w-[240px] bg-foreground text-background py-4 px-8 rounded-sm font-semibold uppercase tracking-wider text-sm hover:bg-silver transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isProcessing ? "Processing Order..." : `Pay $${total.toFixed(2)} & Place Order`}
              </button>
              <p className="text-xs text-silver mt-4 flex items-center gap-1">
                <ShieldCheck size={14} /> By placing this order, you agree to our terms and conditions.
              </p>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}
