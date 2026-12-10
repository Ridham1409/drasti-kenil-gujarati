import React from 'react';
import { GaneshaIcon, SwastikIcon, LotusIcon } from './Icons';
import { Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="relative bg-[#2A0509] text-royal-gold pt-16 pb-12 px-4 sm:px-6 text-center border-t-2 border-royal-gold overflow-hidden">
      {/* Background Subtle Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.08)_0%,_transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Divine Blessings */}
        <GaneshaIcon className="w-14 h-14 text-royal-gold mb-3 filter drop-shadow-md" />

        <div className="flex items-center gap-2 mb-3">
          <SwastikIcon className="w-4 h-4 text-royal-gold" />
          <span className="font-serif font-bold text-xs sm:text-sm text-royal-goldLight uppercase tracking-widest">
            ॥ Shree Umiya Mataji &amp; Shree Swaminarayan Bhagwan Bless Us ॥
          </span>
          <SwastikIcon className="w-4 h-4 text-royal-gold" />
        </div>

        <p className="font-serif italic text-xs sm:text-sm text-royal-goldLight/80 max-w-lg mb-6 leading-relaxed">
          "With faith in the Divine, we embark on this sacred journey of life.<br />
          O Mother Umiya, protect and shower your eternal grace upon the newlyweds."
        </p>

        <div className="flex items-center gap-3 my-4">
          <LotusIcon className="w-6 h-6 text-royal-gold" />
          <h3 className="font-serif font-black text-xl sm:text-3xl text-gold-gradient tracking-widest uppercase">
            Khadsaliya Family
          </h3>
          <LotusIcon className="w-6 h-6 text-royal-gold" />
        </div>

        <p className="font-sans text-xs sm:text-sm text-royal-goldLight/70 max-w-md mx-auto leading-relaxed">
          Plot No. 44, Nilkanth Society, Opp. Meghani Auditorium Gate No. 2, Sardarnagar, Bhavnagar, Gujarat.
        </p>

        <div className="mt-10 pt-6 border-t border-royal-gold/20 w-full flex flex-col sm:flex-row items-center justify-between text-xs text-royal-goldLight/60 gap-3">
          <span className="font-serif">© 2027 Drashti &amp; Kenil Royal Wedding Celebration</span>
          <span className="flex items-center gap-1 font-sans">
            Crafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> by Ridham Bhavnagariya
          </span>
        </div>
      </div>
    </footer>
  );
};
