"use client";

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Minus, Plus, ArrowRight, ShieldCheck } from "lucide-react";
import { useCart } from "@/lib/CartContext";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, subtotal } = useCart();

  const shipping = subtotal > 500 ? 0 : 45.0; // dummy shipping logic
  const tax = subtotal * 0.08; // dummy 8% tax
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-6 py-32 max-w-4xl text-center flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-24 h-24 rounded-full bg-charcoal-light/50 flex items-center justify-center mb-8 border border-foreground/5">
          <Trash2 size={32} className="text-silver/50" />
        </div>
        <h1 className="text-4xl font-display mb-4">Your collection is empty</h1>
        <p className="text-silver mb-10 max-w-md">There are no models in your cart. Discover our extensive catalog of authentic replicas.</p>
        <Link 
          href="/catalog" 
          className="bg-foreground text-background px-8 py-4 rounded-sm font-semibold uppercase tracking-wider text-sm hover:bg-silver transition-colors"
        >
          Explore Models
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 max-w-7xl py-16 md:py-24 min-h-screen">
      <h1 className="text-4xl md:text-6xl font-display font-bold mb-10 md:mb-16 text-transparent bg-clip-text bg-gradient-to-r from-foreground to-silver">
        Your Cart
      </h1>

      <div className="flex flex-col lg:flex-row gap-12 md:gap-16">
        {/* Cart Items */}
        <div className="flex-1">
          <div className="hidden border-b border-foreground/10 pb-4 mb-6 md:grid grid-cols-[1fr_120px_120px_40px] gap-4 text-xs uppercase tracking-[0.15em] font-bold text-silver">
            <div>Model</div>
            <div className="text-center">Quantity</div>
            <div className="text-right">Price</div>
            <div></div>
          </div>

          <div className="flex flex-col gap-6">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98, height: 0, overflow: "hidden" }}
                  className="grid grid-cols-1 md:grid-cols-[1fr_120px_120px_40px] items-center gap-6 py-6 border-b border-foreground/5 group"
                >
                  {/* Product Info */}
                  <div className="flex items-center gap-4 md:gap-6">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-20 h-20 md:w-28 md:h-28 object-cover rounded-sm bg-background border border-foreground/10 shadow-md flex-shrink-0"
                    />
                    <div className="flex flex-col">
                      <Link href={`/catalog/${item.id}`} className="font-display font-semibold text-xl leading-tight mb-2 hover:text-accent-red transition-colors text-foreground/90 group-hover:text-foreground">
                        {item.name}
                      </Link>
                      <span className="text-silver/80 text-sm font-medium border border-foreground/5 bg-charcoal-light px-2 py-1 rounded-[2px] w-max">
                        ${item.price.toFixed(2)} each
                      </span>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center justify-center">
                    <div className="flex items-center border border-foreground/20 rounded-sm w-max">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-silver hover:text-foreground transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-silver hover:text-foreground transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Line Total */}
                  <div className="text-right font-medium tracking-wide">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                  {/* Remove */}
                  <div className="flex justify-end">
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="w-8 h-8 flex items-center justify-center text-silver hover:text-accent-red transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-[400px] flex-shrink-0">
          <div className="bg-charcoal border border-foreground/5 rounded-sm p-8 pb-10 sticky top-32 shadow-xl">
            <h3 className="font-display text-2xl font-bold mb-8 text-foreground/90 pb-4 border-b border-foreground/5">Order Summary</h3>
            
            <div className="flex flex-col gap-5 mb-8 text-sm">
              <div className="flex justify-between items-center text-silver/90">
                <span>Subtotal</span>
                <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-silver/90">
                <span>Shipping</span>
                <span className="font-medium text-foreground">{shipping === 0 ? "Complimentary" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between items-center text-silver/90">
                <span>Estimated Tax (8%)</span>
                <span className="font-medium text-foreground">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-foreground/10 pt-6 mb-10">
              <div className="flex justify-between items-center font-bold text-xl tracking-wide">
                <span>Total</span>
                <span className="text-accent-red">${total.toFixed(2)}</span>
              </div>
            </div>

            <Link 
              href="/checkout"
              className="w-full bg-foreground text-background py-5 rounded-sm font-bold uppercase tracking-[0.2em] text-sm hover:bg-silver transition-all flex items-center justify-center gap-3 group shadow-lg"
            >
              Secure Checkout
              <ArrowRight size={18} className="transform group-hover:translate-x-1 border border-background rounded-full p-0.5 transition-transform" />
            </Link>

            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-silver/60 uppercase tracking-widest font-semibold">
              <ShieldCheck size={14} className="text-accent-red" /> 256-bit Encryption
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
