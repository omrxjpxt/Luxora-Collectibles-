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
              <SocialLink href="#" icon={<Globe size={18} />} />
              <SocialLink href="#" icon={<Share2 size={18} />} />
              <SocialLink href="#" icon={<MessageCircle size={18} />} />
              <SocialLink href="#" icon={<Mail size={18} />} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 tracking-wide">Explore</h4>
            <ul className="flex flex-col gap-3">
              <FooterLink href="/catalog">All Models</FooterLink>
              <FooterLink href="/catalog?category=Hypercars">Hypercars</FooterLink>
              <FooterLink href="/catalog?category=Vintage">Vintage Racing</FooterLink>
              <FooterLink href="/catalog?category=JDM">JDM Legends</FooterLink>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 tracking-wide">Support</h4>
            <ul className="flex flex-col gap-3">
              <FooterLink href="/track-order">Track Order</FooterLink>
              <FooterLink href="#">Shipping & Returns</FooterLink>
              <FooterLink href="#">Care Guide</FooterLink>
              <FooterLink href="#">FAQ</FooterLink>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6 tracking-wide">Stay Updated</h4>
            <p className="text-silver text-sm mb-4">
              Subscribe to receive updates on limited edition releases and exclusive collections.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-background border border-foreground/10 rounded-l-sm px-4 py-3 w-full focus:outline-none focus:border-accent-red transition-colors text-sm shadow-sm"
              />
              <button
                type="button"
                className="bg-foreground text-background px-4 py-3 rounded-r-sm font-semibold uppercase text-xs tracking-wider hover:bg-silver transition-colors"
              >
                Join
              </button>
            </form>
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

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      className="w-10 h-10 border border-foreground/10 rounded-full flex items-center justify-center text-silver hover:bg-foreground/5 hover:text-foreground hover:border-foreground/20 transition-all shadow-sm hover:shadow"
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
