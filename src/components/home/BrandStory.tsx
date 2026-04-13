"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, Award, Package, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function BrandStory() {
  return (
    <section className="py-20 md:py-32 bg-charcoal-light relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-accent-red/5 rounded-full blur-[100px] md:blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="aspect-[4/5] relative rounded-sm overflow-hidden shadow-xl border border-foreground/5">
              <img 
                src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Luxora Craftsman" 
                className="object-cover w-full h-full transform hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-center md:text-left"
          >
            <h2 className="text-accent-red font-semibold tracking-widest uppercase text-xs md:text-sm mb-4 flex items-center justify-center md:justify-start gap-3">
              <span className="w-8 h-[1px] bg-accent-red hidden sm:inline-block"></span>
              Our Legacy
            </h2>
            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8 text-foreground tracking-tight leading-tight">
              Uncompromising Accuracy in Every Detail
            </h3>
            <p className="text-silver text-base sm:text-lg mb-6 leading-relaxed px-2 md:px-0">
              Founded by automotive enthusiasts and engineers, Luxora was born out of a desire to create diecast models that go beyond mere display pieces. We craft miniature tributes to automotive history.
            </p>
            <p className="text-silver text-lg mb-12 leading-relaxed">
              Every curve, every engine component, and every interior stitch is meticulously measured and replicated. Using a combination of modern 3D scanning technology and traditional hand-finishing techniques, our models meet the standards of the most discerning collectors worldwide.
            </p>
            
            <Link 
              href="/catalog"
              className="inline-flex border-b border-foreground text-foreground pb-2 hover:text-accent-red hover:border-accent-red transition-all font-bold uppercase text-sm tracking-[0.2em]"
            >
              Discover The Process
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function TrustBadges() {
  return (
    <section className="py-16 md:py-24 bg-charcoal-light border-b border-foreground/5">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <Badge 
            icon={<ShieldCheck size={32} className="text-accent-red" />}
            title="Authentic Replicas"
            description="Officially licensed by prestigious automotive manufacturers."
            delay={0}
          />
          <Badge 
            icon={<Award size={32} className="text-accent-red" />}
            title="Premium Materials"
            description="High-density Zamak alloys and carbon fiber detailing."
            delay={0.1}
          />
          <Badge 
            icon={<Package size={32} className="text-accent-red" />}
            title="Museum Packaging"
            description="Delivered in climate-resistant, elegant display boxes."
            delay={0.2}
          />
          <Badge 
            icon={<Clock size={32} className="text-accent-red" />}
            title="Limited Editions"
            description="Numbered certificates of authenticity with every model."
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
}

function Badge({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className="flex flex-col items-center text-center p-8 border border-foreground/5 bg-white rounded-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-500 group shadow-sm text-foreground"
    >
      <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mb-6 shadow-sm border border-[#e5e7eb] group-hover:bg-charcoal-light transition-colors duration-500">
        {icon}
      </div>
      <h4 className="font-display text-xl font-bold mb-3 tracking-tight text-foreground">{title}</h4>
      <p className="text-silver text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}
