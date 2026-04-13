"use client";

import React, { useState, useMemo, Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, ChevronDown, ShoppingCart, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MOCK_CATEGORIES, Product } from "@/lib/mockData";
import { useCart } from "@/lib/CartContext";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabaseClient";

function CatalogContent() {
  const searchParams = useSearchParams();
  const defaultCategory = searchParams.get("category") || "All";

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(defaultCategory);
  const [sortBy, setSortBy] = useState("featured"); // featured, price-low, price-high

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*');
      
      if (error) {
        console.error('Error fetching products:', error);
      } else if (data) {
        setProducts(data as Product[]);
      }
      setLoading(false);
    }
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "All") {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (search) {
      result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));
    }

    // sort
    result.sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      // Default: featured first
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });

    return result;
  }, [products, selectedCategory, search, sortBy]);

  return (
    <div className="container mx-auto px-4 md:px-6 max-w-7xl py-16 md:py-24 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-16 border-b border-foreground/10 pb-6 md:pb-8 gap-6">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-foreground to-silver">
            The Collection
          </h1>
          <p className="text-silver text-base md:text-lg max-w-xl leading-relaxed mx-auto md:mx-0">
            Explore our curated inventory of high-fidelity diecast models. Meticulously detailed and crafted for the true automotive enthusiast.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <input 
            type="text" 
            placeholder="Search models..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-background border border-foreground/10 rounded-sm py-4 pl-12 pr-4 focus:outline-none focus:border-accent-red/50 transition-all text-sm shadow-sm"
          />
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-silver" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-16">
        {/* Filters Sidebar */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="sticky top-28 md:top-32 bg-charcoal border border-foreground/5 p-5 md:p-6 rounded-sm shadow-md mb-8 md:mb-0">
            <div className="flex items-center gap-3 mb-6 md:mb-8 font-display font-medium text-lg md:text-xl tracking-wide border-b border-foreground/10 pb-4 text-foreground/90">
              <SlidersHorizontal size={20} />
              Filters
            </div>

            <div className="mb-10">
              <h4 className="text-xs uppercase tracking-widest text-silver mb-5 font-bold">Category</h4>
              <div className="flex flex-col gap-4">
                {MOCK_CATEGORIES.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "text-left text-sm transition-all relative pl-6 group",
                      selectedCategory === category 
                        ? "text-foreground font-semibold" 
                        : "text-silver hover:text-foreground"
                    )}
                  >
                    <div className={cn(
                      "absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border transition-all",
                      selectedCategory === category
                        ? "border-accent-red bg-accent-red/20 shadow-[0_0_8px_rgba(220,38,38,0.5)]"
                        : "border-foreground/20 group-hover:border-foreground/40"
                    )} />
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-widest text-silver mb-5 font-bold">Sort By</h4>
              <div className="relative">
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-background border border-foreground/10 rounded-sm py-3 px-4 focus:outline-none focus:border-accent-red/50 transition-colors text-sm appearance-none cursor-pointer shadow-sm"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-silver pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-8 text-sm text-silver flex items-center justify-between border-b border-foreground/10 pb-4">
            <span>Showing <strong className="text-foreground">{filteredProducts.length}</strong> results</span>
          </div>

          {loading ? (
             <div className="py-32 flex justify-center items-center">
                <Loader2 size={32} className="animate-spin text-accent-red" />
             </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-32 text-center border border-foreground/5 bg-charcoal-light rounded-sm">
              <h3 className="font-display text-2xl mb-3">No models found</h3>
              <p className="text-silver mb-6">Try adjusting your filters or search term.</p>
              <button 
                onClick={() => { setSearch(""); setSelectedCategory("All"); }}
                className="inline-flex text-accent-red border-b border-accent-red pb-1 uppercase tracking-widest text-sm font-semibold transition-colors hover:text-foreground hover:border-foreground"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {filteredProducts.map((product) => (
                  <CatalogProductCard key={product.id} product={product} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-6 py-32 text-center text-silver font-display text-xl">Loading catalog...</div>}>
      <CatalogContent />
    </Suspense>
  );
}

function CatalogProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col bg-charcoal border border-[#e5e7eb] hover:border-gray-300 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 ease-out rounded-xl overflow-hidden shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-background">
        <Link href={`/catalog/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name}
            className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-1000 ease-out"
          />
        </Link>
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.bestSeller && (
            <span className="bg-accent-red text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm shadow-lg">
              Best Seller
            </span>
          )}
        </div>
        
        {/* Quick Add Block */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/60 to-transparent">
          <button 
            onClick={() => addToCart(product)}
            className="w-full bg-foreground text-background py-3 text-sm font-bold uppercase tracking-wider rounded-md hover:scale-[1.02] hover:shadow-lg transition-all duration-300 ease-out flex items-center justify-center gap-2 shadow-sm"
          >
            <ShoppingCart size={16} /> Quick Add
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-grow p-6 md:p-8 bg-charcoal">
        <div className="flex justify-between items-start mb-3">
          <Link href={`/catalog/${product.id}`} className="hover:text-accent-red transition-colors flex-1 pr-4">
            <h4 className="font-display font-semibold text-xl leading-tight line-clamp-2 text-foreground tracking-tight">
              {product.name}
            </h4>
          </Link>
          <span className="font-bold text-foreground tracking-wide text-lg">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <div className="flex items-center text-[11px] text-silver uppercase tracking-widest font-semibold mt-auto pt-5 border-t border-[#e5e7eb]">
          <span>{product.scale}</span>
          <span className="mx-2 w-1 h-1 rounded-full bg-gray-300"></span>
          <span>{product.category}</span>
        </div>
      </div>
    </motion.div>
  );
}
