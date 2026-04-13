"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/30 to-transparent z-10" />
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10 text-center md:text-left flex flex-col items-center md:items-start pt-24 pb-16 md:pt-32 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl w-full"
        >
          <h2 className="text-accent-red font-semibold tracking-widest uppercase text-xs md:text-sm mb-6 flex items-center justify-center md:justify-start gap-3">
            <span className="w-8 md:w-12 h-[1px] bg-accent-red hidden sm:inline-block"></span>
            The Collector's Choice
          </h2>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] mb-8 text-foreground tracking-tight">
            Masterpieces in <br className="hidden md:block"/>
            <span className="text-foreground">Miniature</span>
          </h1>
          <p className="text-silver text-base sm:text-lg md:text-xl mb-10 md:mb-12 leading-relaxed max-w-2xl font-normal mx-auto md:mx-0 px-2 md:px-0">
            Experience the thrill of automotive perfection. High-fidelity diecast models engineered for the discerning collector.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6 w-full sm:w-auto px-4 sm:px-0">
            <Link 
              href="/catalog"
              className="w-full sm:w-auto bg-foreground text-background px-10 py-5 rounded-sm font-bold uppercase tracking-[0.2em] text-xs md:text-sm hover:scale-[1.02] hover:shadow-lg transition-all flex items-center justify-center gap-3 group"
            >
              Explore Collection
              <ArrowRight size={18} className="transform group-hover:translate-x-1.5 transition-transform" />
            </Link>
            <Link 
              href="/catalog?category=Hypercars"
              className="w-full sm:w-auto border border-foreground/20 text-foreground px-10 py-5 rounded-sm font-bold uppercase tracking-[0.2em] text-xs md:text-sm hover:bg-foreground/5 transition-all flex items-center justify-center"
            >
              View Hypercars
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10"
      >
        <span className="text-silver/60 text-xs uppercase tracking-widest mb-2 font-medium">Scroll</span>
        <div className="w-[1px] h-12 bg-foreground/10 overflow-hidden relative">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-accent-red"
          />
        </div>
      </motion.div>
    </section>
  );
}
