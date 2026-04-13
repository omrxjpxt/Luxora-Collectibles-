"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Minus, Plus, ShoppingCart, Truck, ShieldQuestion, Loader2 } from "lucide-react";
import { Product } from "@/lib/mockData";
import { useCart } from "@/lib/CartContext";
import { supabase } from "@/lib/supabaseClient";

export default function ProductDetailPage() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();
      
      if (!error && data) {
        setProduct(data as Product);
      }
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-32 text-center min-h-[60vh] flex flex-col items-center justify-center">
         <Loader2 size={40} className="animate-spin text-accent-red" />
      </div>
    );
  }

  if (!product && !loading) {
    return (
      <div className="container mx-auto px-6 py-32 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-4xl font-display mb-4">Model Not Found</h1>
        <p className="text-silver mb-8">The vehicle you are looking for does not exist in our current collection.</p>
        <Link href="/catalog" className="text-accent-red hover:text-foreground uppercase tracking-widest font-medium transition-colors">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const increment = () => setQuantity(q => q + 1);
  const decrement = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  return (
    <div className="container mx-auto px-6 max-w-7xl py-12">
      {/* Breadcrumb / Back */}
      <button 
        onClick={() => router.back()}
        className="flex items-center gap-2 text-silver hover:text-foreground transition-colors text-sm uppercase tracking-widest font-medium mb-8"
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Gallery */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="relative aspect-square md:aspect-[4/3] lg:aspect-square bg-charcoal rounded-sm overflow-hidden shadow-md border border-foreground/5"
        >
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Details */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-accent-red border border-accent-red/30 bg-accent-red/10 px-2 py-1 text-[10px] uppercase tracking-widest font-bold rounded-sm">
              {product.category}
            </span>
            <span className="text-silver text-xs uppercase tracking-widest">
              Scale {product.scale}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 leading-tight tracking-tight text-foreground">
            {product.name}
          </h1>
          
          <div className="text-2xl tracking-wide font-medium text-foreground mb-6">
            ${product.price.toFixed(2)}
          </div>

          <p className="text-silver text-lg leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-6 mb-10 pb-8 border-b border-[#e5e7eb]">
            <div>
              <span className="block text-xs uppercase tracking-widest text-silver font-semibold mb-1">Material</span>
              <span className="text-sm">{product.material}</span>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-widest text-silver font-semibold mb-1">Availability</span>
              <span className="text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                In Stock ({product.stock} left)
              </span>
            </div>
          </div>

          {/* Add to cart block */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center border border-[#e5e7eb] rounded-md shadow-sm">
              <button 
                onClick={decrement}
                className="w-12 h-12 flex items-center justify-center text-silver hover:text-foreground transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button 
                onClick={increment}
                className="w-12 h-12 flex items-center justify-center text-silver hover:text-foreground transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={added}
              className={`flex-1 h-12 rounded-md font-semibold uppercase tracking-wider text-sm transition-all duration-300 ease-out flex items-center justify-center gap-2 shadow-sm ${
                added 
                  ? "bg-green-600 text-white border-green-600 shadow-md transform -translate-y-0.5" 
                  : "bg-foreground text-background hover:scale-[1.02] hover:shadow-lg"
              }`}
            >
              {added ? (
                <>
                  <Check size={18} /> Added
                </>
              ) : (
                <>
                  <ShoppingCart size={18} /> Add to Cart
                </>
              )}
            </button>
          </div>

          {/* Guarantees */}
          <div className="flex flex-col gap-4 mt-auto">
            <div className="flex items-center gap-4 text-sm text-silver">
              <Truck size={18} className="text-foreground" />
              <span>Complimentary shipping on orders over $500</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-silver">
              <ShieldQuestion size={18} className="text-foreground" />
              <span>Includes Certificate of Authenticity</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
