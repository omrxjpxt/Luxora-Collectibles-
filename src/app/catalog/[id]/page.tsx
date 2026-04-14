"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, MessageCircle, Truck, ShieldQuestion, Loader2 } from "lucide-react";
import { Product, MOCK_PRODUCTS } from "@/data/products";

export default function ProductDetailPage() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate slight delay for aesthetic transition
    const timer = setTimeout(() => {
      const foundProduct = MOCK_PRODUCTS.find((p) => p.id === id);
      setProduct(foundProduct || null);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timer);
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

  const whatsappLink = `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(`Hi, I want to buy ${product!.name}`)}`;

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
            src={product!.image} 
            alt={product!.name}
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
              {product!.category}
            </span>
            <span className="text-silver text-xs uppercase tracking-widest">
              Scale {product!.scale}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 leading-tight tracking-tight text-foreground">
            {product!.name}
          </h1>
          
          <div className="text-2xl tracking-wide font-medium text-foreground mb-6">
            ${product!.price.toFixed(2)}
          </div>

          <p className="text-silver text-lg leading-relaxed mb-8">
            {product!.description}
          </p>

          <div className="grid grid-cols-2 gap-6 mb-10 pb-8 border-b border-[#e5e7eb]">
            <div>
              <span className="block text-xs uppercase tracking-widest text-silver font-semibold mb-1">Material</span>
              <span className="text-sm">{product!.material}</span>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-widest text-silver font-semibold mb-1">Availability</span>
              <span className="text-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                In Stock ({product!.stock} left)
              </span>
            </div>
          </div>

          {/* Order Block -> WhatsApp */}
          <div className="flex flex-col gap-3 mb-8">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-16 rounded-md font-bold uppercase tracking-[0.1em] text-sm transition-all duration-300 ease-out flex items-center justify-center gap-3 shadow-md bg-[#25D366] text-white hover:bg-[#20bd5a] hover:shadow-xl transform hover:-translate-y-1"
            >
              <MessageCircle size={24} /> Order on WhatsApp
            </a>
            <p className="text-center text-[10px] uppercase tracking-widest text-silver font-medium">
              Directly chat with seller on WhatsApp
            </p>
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
