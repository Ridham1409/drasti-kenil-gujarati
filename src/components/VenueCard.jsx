import React, { useRef, useState, useEffect } from 'react';
import { Navigation, Phone, ArrowUpRight, Send, Share2, X } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScratchCard } from './ScratchCard';

gsap.registerPlugin(useGSAP);

export const VenueCard = () => {
  const [inView, setInView] = useState(false);
  const [isWishOpen, setIsWishOpen] = useState(false);
  const [wishText, setWishText] = useState('');
  const [wishError, setWishError] = useState('');

  const cardRef = useRef(null);
  const bgVideoRef = useRef(null);
  const wishDialogRef = useRef(null);
  const wishInputRef = useRef(null);
  const sendTriggerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && bgVideoRef.current && bgVideoRef.current.paused) {
          bgVideoRef.current.play().catch(() => {});
        }
      },
      { threshold: 0.15 }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (!inView) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced) {
        gsap.set('.venue-anim', { autoAlpha: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        '.venue-anim',
        { autoAlpha: 0, y: 20, scale: 0.98 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.16,
          ease: 'power3.out',
          overwrite: 'auto',
        }
      );
    },
    { scope: cardRef, dependencies: [inView] }
  );

  // Animate Wish Composer Modal open & manage focus + Escape key
  useGSAP(
    () => {
      if (!isWishOpen || !wishDialogRef.current) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduced) {
        gsap.set(wishDialogRef.current, { autoAlpha: 1, y: 0, scale: 1 });
      } else {
        gsap.fromTo(
          wishDialogRef.current,
          { autoAlpha: 0, y: 20, scale: 0.95 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: 'power3.out', overwrite: 'auto' }
        );
      }

      requestAnimationFrame(() => {
        wishInputRef.current?.focus();
      });
    },
    { scope: cardRef, dependencies: [isWishOpen] }
  );

  useEffect(() => {
    if (!isWishOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsWishOpen(false);
        setWishError('');
        sendTriggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isWishOpen]);

  const handleOpenWishBox = () => {
    setWishError('');
    setIsWishOpen(true);
  };

  const handleCloseWishBox = () => {
    setIsWishOpen(false);
    setWishError('');
    sendTriggerRef.current?.focus();
  };

  const handleSendWishSubmit = (e) => {
    e.preventDefault();
    const trimmed = wishText.trim();
    if (!trimmed) {
      setWishError('કૃપા કરીને પહેલા દ્રષ્ટિ અને કેનિલ માટે તમારી શુભેચ્છા લખો.');
      wishInputRef.current?.focus();
      return;
    }

    const drashtiPhone = '916354854343';
    const message = encodeURIComponent(trimmed);
    window.open(`https://api.whatsapp.com/send?phone=${drashtiPhone}&text=${message}`, '_blank', 'noopener,noreferrer');
    setWishText('');
    setWishError('');
    setIsWishOpen(false);
  };

  const handleShareInvite = () => {
    const shareText = encodeURIComponent(
      `🪔 *શુભ વિવાહ નિમંત્રણ - ખડસલીયા પરિવાર* 🪔\n\n` +
        `શ્રી ઉમિયા માતાજી તથા ભગવાન શ્રી સ્વામિનારાયણની અસીમ કૃપાથી:\n\n` +
        `*ચિ. દ્રષ્ટિ* (સંગીતાબેન તથા પીલકભાઈ ખડસલીયાની સુપુત્રી)\n` +
        `સંગ\n` +
        `*ચિ. કેનિલ* (ભાવનાબેન તથા સ્વ. મયુરભાઈ શાહના સુપુત્ર)\n\n` +
        `🗓️ *શુભ તારીખ:* બુધવાર, ૩ ફેબ્રુઆરી, ૨૦૨૭\n` +
        `📍 *શુભ સ્થળ:* ગોવર્ધન ફાર્મ, ભાવનગર\n\n` +
        `👉 *ડિજિટલ કંકોત્રી અને આમંત્રણ કાર્ડ જુઓ:* ${window.location.href}`
    );
    window.open(`https://api.whatsapp.com/send?text=${shareText}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      ref={cardRef}
      className="relative w-full h-dvh max-w-[480px] mx-auto overflow-hidden flex justify-end select-none shadow-2xl snap-start bg-[#F6E6E8]"
    >
      {/* Instant Poster Fallback */}
      <img
        src="/images/posters/poster-venue.webp"
        alt=""
        width={720}
        height={1280}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />

      {/* Pillar & Musicians Video */}
      <video
        ref={bgVideoRef}
        src="/videos/bg-1.mp4"
        poster="/images/posters/poster-venue.webp"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className={`absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-1000 ease-out ${
          inView ? 'scale-100' : 'scale-105'
        }`}
      />

      {/* Right Safe Column: Spans cleanly from top sky down to clearly above the dancing musicians (pb-[23dvh]) */}
      <div className="relative z-10 w-[77%] sm:w-[74%] ml-auto h-full pt-[4dvh] pb-[23dvh] pr-3.5 sm:pr-5 pl-2 flex flex-col justify-between items-center text-center">
        {/* 1. Destination Header */}
        <header className="venue-anim w-full flex flex-col items-center">
          <span className="font-cormorant italic font-semibold text-[clamp(1.25rem,5.4vw,1.65rem)] tracking-normal text-royal-goldDark block leading-tight filter drop-shadow-sm">
            શુભ વિવાહ સ્થળ
          </span>

          <h2 className="font-royal text-[clamp(1.2rem,5.4vw,1.6rem)] font-black text-royal-maroon tracking-normal filter drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)] mt-0.5 leading-tight">
            ગોવર્ધન ફાર્મ
          </h2>
          <p className="font-body text-[11px] text-gray-800 font-semibold leading-tight filter drop-shadow-sm mt-0.5">
            તળાજા રોડ, અધેવાડા, ભાવનગર
          </p>

          {/* Quick Map Button */}
          <div className="mt-2.5 w-full max-w-[195px]">
            <a
              href="https://maps.app.goo.gl/esfkaXt5vwoZV6LG9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 w-full min-h-[38px] py-1.5 px-3 rounded-full bg-royal-maroon text-royal-gold font-serif text-xs font-bold shadow-md hover:bg-royal-crimson active:scale-95 transition-all"
            >
              <Navigation className="w-3.5 h-3.5 text-royal-gold" aria-hidden="true" />
              <span>મેપમાં ખોલો</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </header>

        {/* 2. Blessings & Shagun Scratch Card */}
        <div className="venue-anim w-full flex flex-col items-center my-1">
          <div className="flex items-center justify-center gap-1.5 mb-2">
            <span className="h-px w-6 bg-royal-goldDark/50" />
            <span className="font-royal text-[10.5px] font-bold text-royal-maroon tracking-normal">
              શુભેચ્છા અને શગુન
            </span>
            <span className="h-px w-6 bg-royal-goldDark/50" />
          </div>

          <ScratchCard />
        </div>

        {/* 3. Actions & Family Signature (Sits right above the bottom procession with no empty gap) */}
        <div className="venue-anim w-full max-w-[265px] space-y-2">
          <button
            ref={sendTriggerRef}
            type="button"
            onClick={handleOpenWishBox}
            className="w-full min-h-[42px] py-2 px-3 rounded-full bg-royal-maroon text-royal-gold font-serif text-xs font-bold shadow-md hover:bg-royal-crimson active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5 text-royal-gold" aria-hidden="true" />
            <span>વોટ્સએપ પર શુભેચ્છા મોકલો</span>
          </button>

          <button
            type="button"
            onClick={handleShareInvite}
            className="w-full min-h-[38px] py-1.5 px-3 rounded-full bg-white/92 backdrop-blur-sm text-royal-maroon border border-royal-gold/65 font-serif text-[11.5px] font-bold shadow-sm hover:bg-white active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5 text-royal-crimson" aria-hidden="true" />
            <span>કંકોત્રી શેર કરો</span>
          </button>

          {/* Family Signature & Call Links */}
          <div className="pt-2 border-t border-royal-goldDark/30 w-full flex flex-col items-center">
            <span className="font-royal text-[11px] font-bold text-royal-maroon tracking-normal leading-snug">
              ॥ સમસ્ત ખડસલીયા પરિવાર ॥
            </span>

            <div className="flex items-center justify-center gap-2 mt-1.5 flex-wrap">
              <a
                href="tel:9824294464"
                className="inline-flex items-center justify-center gap-1 min-h-[34px] px-2.5 py-1 rounded-full bg-white/90 border border-royal-gold/55 text-[10px] font-body font-bold text-royal-maroon hover:bg-white active:scale-95 transition-all shadow-xs"
              >
                <Phone className="w-2.5 h-2.5 text-royal-crimson" aria-hidden="true" />
                <span>98242 94464</span>
              </a>
              <a
                href="tel:9825222343"
                className="inline-flex items-center justify-center gap-1 min-h-[34px] px-2.5 py-1 rounded-full bg-white/90 border border-royal-gold/55 text-[10px] font-body font-bold text-royal-maroon hover:bg-white active:scale-95 transition-all shadow-xs"
              >
                <Phone className="w-2.5 h-2.5 text-royal-crimson" aria-hidden="true" />
                <span>98252 22343</span>
              </a>
            </div>

            <span className="text-[9.5px] text-gray-700 font-body mt-1.5">
              પ્રેમપૂર્વક નિર્માણ: રિધમ ભાવનગરીયા
            </span>
          </div>
        </div>
      </div>

      {/* Animated WhatsApp Wish Composer Dialog */}
      {isWishOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F0306]/65 backdrop-blur-[2px]"
          onClick={handleCloseWishBox}
        >
          <div
            ref={wishDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="wish-dialog-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[360px] rounded-2xl bg-[#FFFDF9] border-2 border-royal-gold/75 shadow-2xl p-5 text-left"
          >
            <button
              type="button"
              onClick={handleCloseWishBox}
              aria-label="શુભેચ્છા બોક્સ બંધ કરો"
              className="absolute top-2.5 right-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-royal-maroon hover:bg-royal-goldLight/40 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <span className="font-cormorant italic font-semibold text-base text-royal-goldDark block">
              દ્રષ્ટિ અને કેનિલ માટે
            </span>
            <h3 id="wish-dialog-title" className="font-royal text-base font-black text-royal-maroon tracking-normal mt-0.5 pr-8">
              તમારી શુભેચ્છા લખો
            </h3>

            <form onSubmit={handleSendWishSubmit} className="mt-3 space-y-3" noValidate>
              <div>
                <label htmlFor="wedding-wish-input" className="block font-body text-xs font-semibold text-gray-800 mb-1.5">
                  તમારો સંદેશ
                </label>
                <textarea
                  ref={wishInputRef}
                  id="wedding-wish-input"
                  rows={4}
                  value={wishText}
                  onChange={(e) => {
                    setWishText(e.target.value);
                    if (wishError) setWishError('');
                  }}
                  placeholder="દ્રષ્ટિ અને કેનિલ માટે તમારા આશીર્વાદ અને શુભેચ્છાઓ અહીં લખો..."
                  className="w-full rounded-xl border border-royal-gold/60 bg-white px-3 py-2.5 font-body text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-royal-maroon focus:border-royal-maroon resize-none"
                />
                {wishError && (
                  <p role="alert" className="mt-1 font-body text-xs font-medium text-royal-crimson">
                    {wishError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full min-h-[44px] py-2.5 px-4 rounded-full bg-royal-maroon text-royal-gold font-serif text-sm font-bold shadow-md hover:bg-royal-crimson active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4 text-royal-gold" aria-hidden="true" />
                <span>વોટ્સએપ પર મોકલો</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
