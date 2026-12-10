import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { WaxSealMonogram, SwastikIcon, GaneshaIcon } from './Icons';

export const GateIntro = ({ onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullyHidden, setIsFullyHidden] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);

    // Auspicious confetti & golden petals burst
    confetti({
      particleCount: 70,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#D4AF37', '#9B111E', '#FFBF00', '#FAD2E1', '#FCF6BA'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#D4AF37', '#851824'],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#D4AF37', '#851824'],
      });
    }, 250);

    // Notify parent to start audio and scroll
    if (onOpen) onOpen();

    // After animation finishes, hide the gate completely so user can interact with page
    setTimeout(() => {
      setIsFullyHidden(true);
    }, 1400);
  };

  if (isFullyHidden) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-royal-maroon perspective-1000 transition-opacity duration-700 ${
        isOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{ transitionDelay: isOpen ? '900ms' : '0ms' }}
    >
      {/* 3D Gate Wrapper */}
      <div className="relative w-full h-full flex transform-style-3d">
        {/* Left Temple Door */}
        <div
          className="relative w-1/2 h-full bg-[#3B070D] border-r border-royal-gold/40 shadow-2xl transition-transform duration-1000 ease-out origin-left flex flex-col justify-between p-6 sm:p-12 overflow-hidden"
          style={{
            transform: isOpen ? 'rotateY(-110deg)' : 'rotateY(0deg)',
            backgroundImage: `radial-gradient(circle at 100% 50%, #4D0911 0%, #2A0408 80%)`,
          }}
        >
          {/* Wooden Carved Textures & Panels */}
          <div className="absolute inset-4 sm:inset-8 border-2 border-royal-gold/30 rounded-t-3xl pointer-events-none flex flex-col justify-between p-4">
            {/* Top Carving */}
            <div className="flex justify-start">
              <SwastikIcon className="w-8 h-8 text-royal-gold opacity-60" />
            </div>

            {/* Medallions Pattern */}
            <div className="flex flex-col items-center gap-12 my-auto opacity-40">
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full border-2 border-royal-gold/60 flex items-center justify-center">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border border-royal-gold/80" />
              </div>
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full border-2 border-royal-gold/60 flex items-center justify-center">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border border-royal-gold/80" />
              </div>
            </div>

            {/* Bottom brass studs */}
            <div className="flex justify-between px-4">
              <span className="w-3 h-3 rounded-full bg-royal-gold/70" />
              <span className="w-3 h-3 rounded-full bg-royal-gold/70" />
              <span className="w-3 h-3 rounded-full bg-royal-gold/70" />
            </div>
          </div>
        </div>

        {/* Right Temple Door */}
        <div
          className="relative w-1/2 h-full bg-[#3B070D] border-l border-royal-gold/40 shadow-2xl transition-transform duration-1000 ease-out origin-right flex flex-col justify-between p-6 sm:p-12 overflow-hidden"
          style={{
            transform: isOpen ? 'rotateY(110deg)' : 'rotateY(0deg)',
            backgroundImage: `radial-gradient(circle at 0% 50%, #4D0911 0%, #2A0408 80%)`,
          }}
        >
          {/* Wooden Carved Textures & Panels */}
          <div className="absolute inset-4 sm:inset-8 border-2 border-royal-gold/30 rounded-t-3xl pointer-events-none flex flex-col justify-between p-4">
            {/* Top Carving */}
            <div className="flex justify-end">
              <SwastikIcon className="w-8 h-8 text-royal-gold opacity-60" />
            </div>

            {/* Medallions Pattern */}
            <div className="flex flex-col items-center gap-12 my-auto opacity-40">
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full border-2 border-royal-gold/60 flex items-center justify-center">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border border-royal-gold/80" />
              </div>
              <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full border-2 border-royal-gold/60 flex items-center justify-center">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border border-royal-gold/80" />
              </div>
            </div>

            {/* Bottom brass studs */}
            <div className="flex justify-between px-4">
              <span className="w-3 h-3 rounded-full bg-royal-gold/70" />
              <span className="w-3 h-3 rounded-full bg-royal-gold/70" />
              <span className="w-3 h-3 rounded-full bg-royal-gold/70" />
            </div>
          </div>
        </div>

        {/* Center Royal Wax Seal & Open Trigger */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center z-10 transition-transform duration-500 ${
            isOpen ? 'scale-125 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
          }`}
        >
          {/* Auspicious Ganesh Header */}
          <div className="text-center mb-6 animate-pulseGlow">
            <GaneshaIcon className="w-16 h-16 mx-auto mb-2 text-royal-gold filter drop-shadow-md" />
            <p className="text-royal-gold font-gujarati text-sm sm:text-base tracking-widest font-semibold">
              ॥ શ્રી ગણેશાય નમઃ ॥
            </p>
            <h1 className="text-2xl sm:text-4xl font-serif text-gold-gradient font-bold tracking-wider mt-1">
              શુભ વિવાહ
            </h1>
          </div>

          {/* Wax Seal Monogram Button */}
          <div className="relative cursor-pointer" onClick={handleOpen}>
            {/* Pulsing ring aura */}
            <div className="absolute -inset-4 rounded-full bg-royal-gold/20 animate-ping opacity-75" />
            <div className="absolute -inset-2 rounded-full border-2 border-royal-gold/60 animate-pulse" />
            
            <WaxSealMonogram className="w-28 h-28 sm:w-36 sm:h-36" />
          </div>

          {/* Invitation Call to Action */}
          <div className="mt-6 text-center cursor-pointer" onClick={handleOpen}>
            <p className="inline-block px-5 py-2 rounded-full bg-royal-maroon/80 border border-royal-gold text-royal-gold font-serif text-xs sm:text-sm tracking-widest uppercase shadow-lg hover:bg-royal-crimson transition-all animate-bounce">
              ✨ કંકુપગલાં કરો (Tap To Open) ✨
            </p>
            <p className="text-royal-goldLight/70 font-gujarati text-xs sm:text-sm mt-3">
              ચિ. દ્રષ્ટિ અને ચિ. કેનિલના મંગળ વિવાહ
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
