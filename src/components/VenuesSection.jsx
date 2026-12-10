import React from 'react';
import { weddingData } from '../data/weddingData';
import { Navigation, Sparkles, ArrowUpRight } from 'lucide-react';
import { LotusIcon } from './Icons';

export const VenuesSection = () => {
  return (
    <section id="venues" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="text-center mb-14">
        <div className="flex items-center justify-center gap-2.5 mb-2">
          <LotusIcon className="w-5 h-5 text-royal-gold" />
          <span className="font-serif font-bold text-xs uppercase tracking-[0.25em] text-royal-goldDark">
            Destinations &amp; Directions
          </span>
          <LotusIcon className="w-5 h-5 text-royal-gold" />
        </div>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold text-royal-maroon tracking-tight">
          Wedding Venues
        </h2>
        <p className="font-serif italic text-xs sm:text-sm text-gray-600 mt-2">
          Bhavnagar, Gujarat
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {weddingData.venues.map((venue) => (
          <div
            key={venue.id}
            className="bg-white/95 rounded-3xl p-6 border border-royal-gold/40 shadow-lg flex flex-col justify-between transition-all duration-300 hover:border-royal-gold hover:shadow-2xl group"
          >
            <div>
              {/* Category Pill */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal-parchment text-royal-maroon border border-royal-gold/40 text-[11px] font-serif font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3 h-3 text-royal-gold" />
                <span>{venue.category}</span>
              </div>

              {/* Venue Name */}
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-royal-maroon mb-2">
                {venue.name}
              </h3>

              {/* Address */}
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4 font-sans">
                {venue.address}
              </p>

              {/* Events Celebrated Here */}
              <div className="p-3.5 bg-royal-parchment/60 rounded-xl border border-royal-gold/20 mb-6">
                <span className="text-[10px] font-serif uppercase tracking-[0.2em] text-royal-goldDark font-bold block mb-1">
                  Ceremonies Hosted:
                </span>
                <p className="text-xs font-semibold text-royal-crimson font-serif">
                  {venue.events}
                </p>
              </div>
            </div>

            {/* Direct Google Maps Navigation Button */}
            <a
              href={venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-royal-maroon text-royal-gold border border-royal-gold font-serif text-xs font-bold shadow-md hover:bg-royal-crimson transition-all duration-200 group-hover:scale-[1.02]"
            >
              <Navigation className="w-4 h-4 text-royal-gold" />
              <span>Get Directions in Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
