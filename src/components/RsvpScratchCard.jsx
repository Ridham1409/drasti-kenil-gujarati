import React, { useRef, useState, useEffect } from 'react';
import { ScratchCard } from './ScratchCard';
import { Send, Share2 } from 'lucide-react';

export const RsvpScratchCard = () => {
  const [inView, setInView] = useState(false);
  const cardRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (videoRef.current) {
            videoRef.current.play().catch(() => {});
          }
        } else {
          setInView(false);
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  // Ensure video plays continuously on mount
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const handleSendWish = () => {
    const targetPhone = "919824294464"; // Pilakbhai Khadsaliya
    const message = encodeURIComponent(
      `💐 *Wedding Blessings & RSVP*\n\n` +
      `Dear Khadsaliya Family,\n` +
      `Heartiest congratulations! Sending our warmest blessings to Drashti & Kenil for a joyful and blessed married life.\n\n` +
      `With warm regards 🙏`
    );
    window.open(`https://api.whatsapp.com/send?phone=${targetPhone}&text=${message}`, '_blank');
  };

  const handleShareInvite = () => {
    const shareText = encodeURIComponent(
      `🪔 *Royal Wedding Invitation - Khadsaliya Family* 🪔\n\n` +
      `With the divine grace of Shree Umiya Mataji & Lord Swaminarayan:\n\n` +
      `*Drashti* (D/o Sangeetaben & Pilakbhai Khadsaliya)\n` +
      `weds\n` +
      `*Kenil* (S/o Bhavanaben & Late Mayurbhai Shah)\n\n` +
      `🗓️ *Date:* Wednesday, February 3, 2027\n` +
      `📍 *Venue:* Govardhan Farm, Bhavnagar\n\n` +
      `👉 *View Invitation & Interactive Motion Card:* ${window.location.href}`
    );
    window.open(`https://api.whatsapp.com/send?text=${shareText}`, '_blank');
  };

  return (
    <div
      ref={cardRef}
      className="relative w-full h-screen max-w-[480px] mx-auto overflow-hidden flex flex-col justify-between items-center select-none shadow-2xl snap-start"
    >
      {/* Hanging Golden Lanterns Video with Motion Zoom */}
      <video
        ref={videoRef}
        src="/videos/pink-gold-lanterns.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className={`absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-1000 ease-out ${
          inView ? 'scale-100' : 'scale-110 filter blur-[1px]'
        }`}
      />

      {/* Pure Floating Typography (NO BOXES) with Staggered Arrivals */}
      <div className="relative z-10 w-full px-6 flex flex-col justify-between h-full pt-16 pb-20 sm:pt-20 sm:pb-24 text-center items-center">
        {/* 1. Header (Arrives first) */}
        <div
          className={`w-full transition-all duration-700 ease-out transform ${
            inView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-6 scale-90'
          }`}
          style={{ transitionDelay: '120ms' }}
        >
          <span className="font-script text-4xl sm:text-5xl text-royal-goldDark block filter drop-shadow-sm leading-none">
            With Warm Regards
          </span>
          <h2 className="font-royal text-2xl sm:text-4xl font-black text-royal-maroon tracking-wider filter drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)] mt-1">
            BLESSINGS &amp; SHAGUN
          </h2>
        </div>

        {/* 2. Scratch Card Component (Arrives second) */}
        <div
          className={`w-full max-w-[300px] my-auto transition-all duration-700 ease-out transform ${
            inView ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          <ScratchCard />
        </div>

        {/* 3. WhatsApp Actions & Family Signature (Arrives third) */}
        <div
          className={`w-full max-w-xs space-y-2.5 transition-all duration-700 ease-out transform ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '500ms' }}
        >
          <button
            onClick={handleSendWish}
            className="w-full py-2.5 px-4 rounded-full bg-royal-maroon text-royal-gold font-serif text-xs font-bold shadow-xl hover:bg-royal-crimson transition-all flex items-center justify-center gap-2"
          >
            <Send className="w-3.5 h-3.5 text-royal-gold" />
            <span>Send Blessings via WhatsApp</span>
          </button>

          <button
            onClick={handleShareInvite}
            className="w-full py-2 px-4 rounded-full bg-white/85 backdrop-blur-sm text-royal-maroon border border-royal-gold/60 font-serif text-xs font-bold shadow hover:bg-white transition-all flex items-center justify-center gap-2"
          >
            <Share2 className="w-3.5 h-3.5 text-royal-crimson" />
            <span>Share Digital Invitation</span>
          </button>

          <div className="pt-2 border-t border-royal-goldDark/30 w-full flex flex-col items-center">
            <span className="font-royal text-xs font-bold text-royal-maroon tracking-wider">
              ॥ સમસ્ત ખડસલીયા પરિવાર ॥
            </span>
            <span className="text-[10px] text-gray-700 font-body mt-0.5">
              Crafted with love by Ridham Bhavnagariya
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
