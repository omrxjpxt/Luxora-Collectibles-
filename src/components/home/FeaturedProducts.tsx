"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingCart, Loader2 } from "lucide-react";
import { Product } from "@/lib/mockData";
import { useCart } from "@/lib/CartContext";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabaseClient";

export function FeaturedProducts() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('featured', true)
        .limit(4);
      
      if (!error && data) {
        setFeatured(data as Product[]);
      }
      setLoading(false);
    }
    fetchFeatured();
  }, []);

  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-charcoal-light/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-20 border-b border-foreground/10 pb-6 md:pb-8 gap-6">
          <div>
            <h2 className="text-accent-red font-semibold tracking-widest uppercase text-xs md:text-sm mb-3 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-accent-red hidden sm:inline-block"></span>
              Curated Selection
            </h2>
            <h3 className="text-3xl md:text-4xl lg:text-6xl font-display font-bold text-foreground tracking-tight">
              Featured Models
            </h3>
          </div>
          <Link 
            href="/catalog" 
            className="group flex items-center gap-2 text-sm uppercase tracking-widest font-semibold text-silver hover:text-foreground transition-colors pb-1"
          >
            <span>View Catalog</span>
            <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 min-h-[300px]">
          {loading ? (
            <div className="col-span-1 sm:col-span-2 lg:col-span-4 flex justify-center items-center h-full">
               <Loader2 size={32} className="animate-spin text-accent-red" />
            </div>
          ) : (
            featured.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))
          )}
        </div>
      </div>
    </section>
  );
}

// Inline ProductCard for now, though it can be moved to a shared component
function ProductCard({ product, index }: { product: Product, index?: number }) {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index !== undefined ? index * 0.1 : 0 }}
      className="group flex flex-col bg-white border border-foreground/5 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 rounded-sm overflow-hidden shadow-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-background">
        <img 
          src={product.image} 
          alt={product.name}
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-1000 ease-out"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.bestSeller && (
            <span className="bg-accent-red text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm shadow-lg">
              Best Seller
            </span>
          )}
        </div>

        {/* Hover Actions */}
        <div 
          className={cn(
            "absolute inset-0 bg-foreground/40 flex items-center justify-center gap-4 transition-opacity duration-300 backdrop-blur-[2px]",
            isHovered ? "opacity-100" : "opacity-0"
          )}
        >
          <button 
            onClick={() => addToCart(product)}
            className="w-12 h-12 bg-background text-foreground rounded-full flex items-center justify-center hover:bg-accent-red hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 shadow-md"
            title="Add to Cart"
          >
            <ShoppingCart size={18} />
          </button>
          <Link 
            href={`/catalog/${product.id}`}
            className="w-12 h-12 bg-charcoal text-foreground rounded-full flex items-center justify-center hover:bg-silver hover:text-background transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75 shadow-md"
            title="View Details"
          >
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      <div className="flex flex-col p-6 md:p-8 flex-grow bg-charcoal">
        <div className="flex flex-col md:flex-row justify-between items-start mb-3 gap-2 md:gap-0">
          <Link href={`/catalog/${product.id}`} className="hover:text-accent-red transition-colors flex-1 md:pr-4">
            <h4 className="font-display font-semibold text-xl leading-snug line-clamp-2 text-foreground tracking-tight">
              {product.name}
            </h4>
          </Link>
          <span className="font-bold text-foreground tracking-wide text-lg">
            ${product.price.toFixed(2)}
          </span>
        </div>
        
        <div className="flex items-center text-[10px] md:text-[11px] text-silver uppercase tracking-widest font-semibold mt-auto pt-5 border-t border-[#e5e7eb]">
          <span>{product.scale}</span>
          <span className="mx-2 w-1 h-1 rounded-full bg-gray-300"></span>
          <span>{product.category}</span>
        </div>
      </div>
    </motion.div>
  );
}
