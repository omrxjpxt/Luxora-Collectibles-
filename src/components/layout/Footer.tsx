"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, Mail, Globe, Share2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal border-t border-foreground/5 pt-16 md:pt-20 pb-10 mt-auto">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <span className="font-display font-bold text-2xl tracking-wider text-foreground">
                LUXORA
              </span>
            </Link>
            <p className="text-silver text-sm leading-relaxed mb-6">
              Curators of fine metal diecast models. We bring the luxury and heritage of automotive history to your collection with unparalleled detail and accuracy.
            </p>
            <div className="flex items-center gap-4">
              <SocialLink 
                onClick={async () => {
                  if (navigator.share) {
                    try {
                      await navigator.share({
                        title: 'Luxora Collectibles',
                        text: 'Check out these premium diecast models!',
                        url: window.location.href,
                      });
                    } catch (error) {
                      if ((error as Error).name !== 'AbortError') {
                        console.error('Error sharing:', error);
                      }
                    }
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copied to clipboard!');
                  }
                }}
                icon={<Share2 size={18} />} 
              />
              <SocialLink 
                href="https://wa.me/91XXXXXXXXXX?text=Hi, I want to inquire about Luxora Collectibles" 
                target="_blank"
                icon={<MessageCircle size={18} />} 
              />
              <SocialLink 
                href="mailto:contact@luxora.com" 
                icon={<Mail size={18} />} 
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 tracking-wide text-foreground/90">Explore</h4>
            <ul className="flex flex-col gap-3">
              <FooterLink href="/catalog">All Models</FooterLink>
              <FooterLink href="/catalog?category=Hypercars">Hypercars</FooterLink>
              <FooterLink href="/catalog?category=Vintage">Vintage Racing</FooterLink>
              <FooterLink href="/catalog?category=JDM">JDM Legends</FooterLink>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 tracking-wide text-foreground/90">Contact</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <a 
                  href="https://wa.me/91XXXXXXXXXX?text=Hi, I’m interested in your products"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-silver hover:text-foreground text-sm transition-colors relative group"
                >
                  <span>WhatsApp</span>
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent-red transition-all group-hover:w-full"></span>
                </a>
              </li>
              <FooterLink href="mailto:contact@luxora.com">Email Us</FooterLink>
              <FooterLink href="#">Instagram</FooterLink>
            </ul>
          </div>

          {/* Why Choose Us & Newsletter */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 tracking-wide text-foreground/90">Why Choose Us</h4>
            <ul className="flex flex-col gap-3 mb-8">
              <li className="text-silver text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-red"></span>
                Premium Quality Models
              </li>
              <li className="text-silver text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-red"></span>
                Authentic Collectibles
              </li>
              <li className="text-silver text-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-red"></span>
                Trusted Seller
              </li>
            </ul>
            
            <div className="pt-6 border-t border-foreground/5">
              <h4 className="font-display text-sm font-semibold mb-3 tracking-wide text-foreground/80 uppercase">Newsletter</h4>
              <p className="text-silver text-xs italic">
                Newsletter coming soon
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-silver/60">
          <p>&copy; {new Date().getFullYear()} Luxora Collectibles. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-silver transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-silver transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon, onClick, target }: { href?: string; icon: React.ReactNode; onClick?: () => void; target?: string }) {
  const className = "w-10 h-10 border border-foreground/10 rounded-full flex items-center justify-center text-silver hover:bg-foreground/5 hover:text-foreground hover:border-foreground/20 transition-all shadow-sm hover:shadow";
  
  if (onClick) {
    return (
      <button onClick={onClick} className={className}>
        {icon}
      </button>
    );
  }

  return (
    <a
      href={href}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined}
      className={className}
    >
      {icon}
    </a>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-silver hover:text-foreground text-sm transition-colors relative group"
      >
        <span>{children}</span>
        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent-red transition-all group-hover:w-full"></span>
      </Link>
    </li>
  );
}
