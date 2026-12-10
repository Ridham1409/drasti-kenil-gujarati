import React from 'react';
import { GaneshaIcon } from './Icons';
import { Send } from 'lucide-react';

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 bg-royal-cream/90 backdrop-blur-md border-b border-royal-gold/40 shadow-sm transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <div className="flex items-center gap-2.5">
          <GaneshaIcon className="w-8 h-8 text-royal-gold" />
          <div>
            <span className="font-serif font-black text-sm sm:text-base text-royal-maroon tracking-wider block">
              Drashti &amp; Kenil
            </span>
            <span className="text-[10px] text-royal-goldDark font-serif tracking-widest uppercase block -mt-0.5">
              Royal Wedding
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 font-serif text-xs font-bold text-royal-charcoal uppercase tracking-wider">
          <a href="#events" className="hover:text-royal-crimson transition-colors">
            Ceremonies
          </a>
          <a href="#venues" className="hover:text-royal-crimson transition-colors">
            Venues
          </a>
          <a href="#family" className="hover:text-royal-crimson transition-colors">
            Family
          </a>
          <a href="#rsvp" className="hover:text-royal-crimson transition-colors">
            RSVP
          </a>
        </nav>

        {/* Quick CTA */}
        <div className="flex items-center gap-2">
          <a
            href="#rsvp"
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-royal-gold bg-royal-maroon text-royal-gold font-serif text-xs font-bold hover:bg-royal-crimson transition-all shadow-sm"
          >
            <Send className="w-3 h-3 text-royal-gold" />
            <span>Send RSVP</span>
          </a>
        </div>
      </div>
    </header>
  );
};
