import React, { useState, useEffect } from 'react';
import { weddingData } from '../data/weddingData';
import { KalashIcon } from './Icons';

export const LiveCountdown = () => {
  const targetDate = new Date(weddingData.couple.weddingDate).getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto my-14 px-4">
      <div className="relative bg-gradient-to-r from-royal-maroon via-[#4A0810] to-royal-maroon rounded-3xl p-6 sm:p-10 border border-royal-gold/60 shadow-2xl text-center overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-2.5 mb-2">
            <KalashIcon className="w-5 h-5 text-royal-gold" />
            <h3 className="font-serif font-bold text-xs sm:text-sm tracking-[0.25em] uppercase text-gold-gradient">
              Counting Down To The Auspicious Union
            </h3>
            <KalashIcon className="w-5 h-5 text-royal-gold" />
          </div>

          <p className="text-xs text-royal-goldLight/75 font-sans tracking-wider uppercase mb-8">
            {weddingData.couple.dateFormatted}
          </p>

          {/* Countdown Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {units.map((unit, idx) => (
              <div
                key={idx}
                className="relative bg-black/40 backdrop-blur-md rounded-2xl p-5 border border-royal-gold/40 shadow-inner group hover:border-royal-gold transition-all"
              >
                <div className="text-3xl sm:text-5xl font-serif font-extrabold text-gold-gradient tracking-tight">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="text-[11px] font-sans font-bold text-royal-goldLight/90 mt-2 uppercase tracking-[0.2em]">
                  {unit.label}
                </div>
                <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-royal-gold/60" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
