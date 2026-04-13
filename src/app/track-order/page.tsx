"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Package, CheckCircle, Truck, Inbox, CircleDashed } from "lucide-react";
import { MOCK_ORDERS, OrderTrackInfo, OrderStatus } from "@/lib/mockData";
import { cn } from "@/lib/utils";

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const successParam = searchParams.get("success");

  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OrderTrackInfo | null | "not_found">(null);

  useEffect(() => {
    if (successParam === "true") {
      // Dummy success flow: prepopulate and show mock result
      setOrderId("ORD-DEMO");
      setEmail("demo@example.com");
      setResult({
        id: "ORD-DEMO",
        email: "demo@example.com",
        status: "Pending",
        estimatedDelivery: "Unknown (Demo Order)",
      });
    }
  }, [successParam]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    // Mock API Call
    setTimeout(() => {
      const found = MOCK_ORDERS.find(
        (o) => o.id.toLowerCase() === orderId.toLowerCase() && o.email.toLowerCase() === email.toLowerCase()
      );
      
      setResult(found || "not_found");
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-6 max-w-4xl py-12 min-h-[70vh]">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Track Your Order</h1>
        <p className="text-silver">Enter your order ID and email address to check the status of your shipment.</p>
        {successParam && (
          <div className="mt-6 bg-green-500/10 border border-green-500/30 text-green-400 p-4 rounded-sm inline-flex items-center gap-2">
            <CheckCircle size={18} />
            Your mock order was placed successfully!
          </div>
        )}
      </div>

      <div className="bg-charcoal border border-foreground/5 p-8 rounded-sm shadow-xl max-w-2xl mx-auto mb-16">
        <form onSubmit={handleSearch} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold uppercase tracking-widest text-silver">Order ID</label>
            <input 
              type="text" 
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g. ORD-9921"
              required
              className="bg-background border border-foreground/10 rounded-sm py-4 px-4 focus:outline-none focus:border-foreground/30 transition-colors shadow-sm"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold uppercase tracking-widest text-silver">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email used for the order"
              required
              className="bg-background border border-foreground/10 rounded-sm py-4 px-4 focus:outline-none focus:border-foreground/30 transition-colors shadow-sm"
            />
          </div>
          <button 
            type="submit"
            disabled={isLoading}
            className="mt-4 bg-foreground text-background py-4 flex items-center justify-center gap-2 font-bold uppercase tracking-wider rounded-sm hover:bg-silver transition-colors disabled:opacity-50"
          >
            {isLoading ? <CircleDashed className="animate-spin" size={20} /> : <Search size={20} />}
            {isLoading ? "Searching..." : "Track Order"}
          </button>
        </form>
      </div>

      {result === "not_found" && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center p-8 bg-accent-red/10 border border-accent-red/20 rounded-sm max-w-2xl mx-auto text-accent-red"
        >
          We couldn't find an order with that ID and email combination. Please check your details and try again.
          <br/><br/>
          <span className="text-xs text-silver/80 block">For demo purposes, try ID: ORD-9921 and email: customer@example.com</span>
        </motion.div>
      )}

      {result && result !== "not_found" && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-charcoal border border-foreground/5 p-8 rounded-sm shadow-xl max-w-3xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 pb-6 border-b border-foreground/10 gap-4">
            <div>
              <span className="text-silver uppercase tracking-widest text-xs font-semibold block mb-1">Order Summary</span>
              <h3 className="font-display text-2xl font-bold">{result.id}</h3>
            </div>
            <div className="sm:text-right">
              <span className="text-silver uppercase tracking-widest text-xs font-semibold block mb-1">Estimated Delivery</span>
              <h3 className="text-foreground tracking-wide font-medium">{result.estimatedDelivery}</h3>
            </div>
          </div>

          <Timeline currentStatus={result.status} />
        </motion.div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-6 py-32 text-center text-silver font-display text-xl">Loading tracking information...</div>}>
      <TrackOrderContent />
    </Suspense>
  );
}

function Timeline({ currentStatus }: { currentStatus: OrderStatus }) {
  const steps: { status: OrderStatus, icon: React.ReactNode, label: string }[] = [
    { status: "Pending", icon: <Package size={20} />, label: "Order Placed" },
    { status: "Confirmed", icon: <CheckCircle size={20} />, label: "Confirmed" },
    { status: "Processing", icon: <Inbox size={20} />, label: "Processing" },
    { status: "Shipped", icon: <Truck size={20} />, label: "Shipped" },
    { status: "Delivered", icon: <CheckCircle size={20} />, label: "Delivered" },
  ];

  const currentIndex = steps.findIndex(s => s.status === currentStatus);

  return (
    <div className="relative">
      <div className="hidden sm:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-foreground/5 z-0" />
      
      <div className="hidden sm:block absolute top-[28px] left-[10%] h-[2px] bg-accent-red z-0 transition-all duration-1000" 
           style={{ width: `${(Math.max(0, currentIndex) / (steps.length - 1)) * 80}%` }} />

      <div className="flex flex-col sm:flex-row justify-between gap-6 relative z-10">
        {steps.map((step, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;
          
          return (
            <div key={step.status} className="flex sm:flex-col items-center gap-4 sm:gap-2 w-full sm:w-1/5 relative">
              {/* Mobile connecting line */}
              {index !== steps.length - 1 && (
                <div className={cn(
                  "block sm:hidden absolute left-[28px] top-[48px] bottom-[-24px] w-[2px]",
                  index < currentIndex ? "bg-accent-red" : "bg-foreground/5"
                )} />
              )}
              
              <div 
                className={cn(
                  "w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 shrink-0",
                  isCompleted ? "bg-accent-red text-white shadow-md" : "bg-background border border-foreground/10 text-silver shadow-sm",
                  isCurrent ? "scale-110" : "scale-100"
                )}
              >
                {step.icon}
              </div>
              <div className="sm:text-center mt-1">
                <span className={cn(
                  "block text-sm font-semibold uppercase tracking-wider",
                  isCompleted ? "text-foreground" : "text-silver/60"
                )}>
                  {step.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
