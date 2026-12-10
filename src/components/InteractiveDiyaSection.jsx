import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { DiyaIcon, SwastikIcon } from './Icons';
import { Sparkles } from 'lucide-react';

export const InteractiveDiyaSection = () => {
  const [isLit, setIsLit] = useState(false);

  const handleLightDiya = () => {
    setIsLit(true);
    confetti({
      particleCount: 50,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#FFBF00', '#FF4500', '#D4AF37', '#FCF6BA'],
    });
  };

  return (
    <section className="relative py-16 px-4 bg-gradient-to-b from-royal-maroon via-[#3D050B] to-royal-maroon text-royal-gold text-center overflow-hidden my-14 border-y border-royal-gold/40">
      <div
        className={`absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,_rgba(255,191,0,0.2)_0%,_transparent_70%)] transition-opacity duration-1000 ${
          isLit ? 'opacity-100' : 'opacity-20'
        }`}
      />

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        <div className="flex items-center gap-2.5 mb-2">
          <SwastikIcon className="w-4 h-4 text-royal-gold" />
          <span className="font-serif font-bold text-xs tracking-[0.25em] uppercase text-royal-goldLight">
            Sacred Ritual
          </span>
          <SwastikIcon className="w-4 h-4 text-royal-gold" />
        </div>

        <h2 className="text-2xl sm:text-4xl font-serif font-bold text-gold-gradient tracking-wide mb-3">
          Light The Sacred Diya
        </h2>

        <p className="font-serif italic text-xs sm:text-sm text-royal-goldLight/80 max-w-md mb-8 leading-relaxed">
          Tap the traditional brass lamp to kindle divine warmth, peace, and eternal prosperity for Drashti &amp; Kenil.
        </p>

        {/* Diya Interactive Element */}
        <div
          onClick={handleLightDiya}
          className="relative cursor-pointer group p-6 rounded-full transition-all duration-300 hover:scale-105"
        >
          {isLit && (
            <div className="absolute inset-0 rounded-full bg-royal-amber/20 animate-ping opacity-50" />
          )}

          <DiyaIcon className="w-24 h-24 sm:w-32 sm:h-32 filter drop-shadow-2xl mx-auto" isLit={isLit} />

          {!isLit && (
            <div className="mt-4">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-royal-gold/20 border border-royal-gold text-royal-gold font-serif text-xs font-semibold tracking-wider uppercase animate-bounce">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tap To Light Diya</span>
              </span>
            </div>
          )}
        </div>

        {/* Blessing Reveal */}
        {isLit && (
          <div className="mt-6 p-5 rounded-2xl bg-black/45 border border-royal-gold/40 backdrop-blur-md animate-fadeIn max-w-lg">
            <p className="font-serif italic text-sm sm:text-base text-royal-goldLight leading-relaxed">
              "Where the holy flame shines, divine harmony flourishes. Wishing Drashti &amp; Kenil a lifetime of endless joy and profound love."
            </p>
            <p className="text-[11px] text-royal-gold/60 font-serif mt-2 tracking-[0.2em] uppercase">
              ✦ Deepam Jyoti Parabrahma ✦
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
