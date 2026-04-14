"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Menu, X, ArrowRight, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { MOCK_PRODUCTS } from "@/data/products";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Catalog", href: "/catalog" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close search and mobile menu on route change
  useEffect(() => {
    setIsSearchOpen(false);
    setMobileMenuOpen(false);
    setSearchQuery("");
  }, [pathname]);

  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return MOCK_PRODUCTS.filter(
      (p) => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    ).slice(0, 5);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/catalog?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled || isSearchOpen
            ? "bg-charcoal/90 backdrop-blur-md border-b border-foreground/10 py-4 shadow-sm"
            : "bg-transparent py-6"
        )}
      >
        <div className="container mx-auto px-4 md:px-6 max-w-7xl">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group z-50">
              <div className="w-7 h-7 md:w-8 md:h-8 bg-foreground rounded-sm flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <div className="w-3.5 h-3.5 md:w-4 md:h-4 bg-background rounded-sm"></div>
              </div>
              <span className="font-display font-bold text-xl md:text-2xl tracking-wider text-foreground">
                LUXORA
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-accent-red uppercase tracking-widest",
                    pathname === link.href ? "text-foreground" : "text-silver"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-5 md:gap-6 z-50">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="text-silver hover:text-foreground transition-colors hidden sm:block p-1"
                aria-label="Open search"
              >
                <Search size={22} strokeWidth={1.5} />
              </button>
              
              <a
                href="https://wa.me/91XXXXXXXXXX?text=Hi, I want to inquire about Luxora Collectibles"
                target="_blank"
                rel="noopener noreferrer"
                className="relative text-silver hover:text-[#25D366] transition-colors p-1"
                title="Contact on WhatsApp"
              >
                <MessageCircle size={22} strokeWidth={1.5} />
              </a>

              {/* Mobile Toggle */}
              <button
                className="md:hidden text-foreground p-1"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/98 backdrop-blur-xl"
          >
            <div className="container mx-auto px-6 max-w-4xl pt-32 pb-10">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-sm uppercase tracking-[0.3em] text-silver font-semibold">Search Collection</h2>
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="text-silver hover:text-foreground transition-colors group flex items-center gap-2"
                >
                  <span className="text-xs uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity">Close</span>
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSearchSubmit} className="relative mb-16">
                <input
                  autoFocus
                  type="text"
                  placeholder="Type to search e.g. 'Mustang', 'Porsche'..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-foreground/10 py-6 text-2xl md:text-5xl font-display focus:outline-none focus:border-accent-red transition-colors placeholder:text-foreground/10"
                />
                <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-silver hover:text-accent-red transition-colors">
                  <ArrowRight size={32} strokeWidth={1} />
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-[10px] uppercase tracking-widest text-silver mb-8 font-bold border-b border-foreground/5 pb-2">Results</h3>
                  {filteredResults.length > 0 ? (
                    <div className="flex flex-col gap-6">
                      {filteredResults.map((product) => (
                        <Link 
                          key={product.id}
                          href={`/catalog/${product.id}`}
                          className="group flex items-center gap-5 p-2 rounded-sm hover:bg-foreground/[0.02] transition-colors"
                        >
                          <div className="w-16 h-16 rounded-sm overflow-hidden bg-charcoal flex-shrink-0">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                          </div>
                          <div>
                            <h4 className="font-display font-medium text-lg leading-tight group-hover:text-accent-red transition-colors">{product.name}</h4>
                            <p className="text-xs text-silver mt-1 uppercase tracking-widest">{product.category} • ${product.price}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : searchQuery ? (
                    <p className="text-silver italic text-sm">No models match your search.</p>
                  ) : (
                    <p className="text-silver italic text-sm">Start typing to see results...</p>
                  )}
                </div>

                <div>
                  <h3 className="text-[10px] uppercase tracking-widest text-silver mb-8 font-bold border-b border-foreground/5 pb-2">Popular Categories</h3>
                  <div className="flex flex-wrap gap-3">
                    {["Hypercars", "Sports Cars", "Muscle Cars", "JDM"].map((cat) => (
                      <Link
                        key={cat}
                        href={`/catalog?category=${cat}`}
                        className="px-4 py-2 border border-foreground/10 rounded-full text-xs hover:border-accent-red hover:text-accent-red transition-all"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center px-6"
          >
            <nav className="flex flex-col items-center gap-10 w-full">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "text-2xl font-display font-medium uppercase tracking-widest transition-colors hover:text-accent-red",
                    pathname === link.href ? "text-foreground" : "text-silver"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="w-12 h-px bg-foreground/10" />
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="flex items-center gap-3 text-silver hover:text-foreground transition-colors uppercase tracking-[0.2em] text-xs font-bold"
              >
                <Search size={18} /> Search Collection
              </button>
              <div className="w-12 h-px bg-foreground/10" />
              <a 
                href="https://wa.me/91XXXXXXXXXX?text=Hi, I want to inquire about Luxora Collectibles"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 text-silver hover:text-[#25D366] transition-colors uppercase tracking-[0.2em] text-xs font-bold"
              >
                <MessageCircle size={18} /> Contact on WhatsApp
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
