import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export const CoupleCard = () => {
  const [inView, setInView] = useState(false);
  const cardRef = useRef(null);
  const bgVideoRef = useRef(null);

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
      const targets = '.couple-anim';

      if (reduced) {
        gsap.set(targets, { autoAlpha: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        targets,
        { autoAlpha: 0, y: 18, scale: 0.97 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          overwrite: 'auto',
        }
      );
    },
    { scope: cardRef, dependencies: [inView] }
  );

  return (
    <section
      ref={cardRef}
      id="wedding-details"
      className="relative w-full h-dvh max-w-[480px] mx-auto overflow-hidden flex flex-col items-center justify-center select-none shadow-2xl snap-start bg-[#F5ECE0]"
    >
      {/* Instant Poster Fallback */}
      <img
        src="/images/posters/poster-couple.webp"
        alt=""
        width={720}
        height={1280}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />

      {/* Background Palace Arch Video */}
      <video
        ref={bgVideoRef}
        src="/videos/palace-arch.mp4"
        poster="/images/posters/poster-couple.webp"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className={`absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-1000 ease-out ${
          inView ? 'scale-100' : 'scale-105'
        }`}
      />

      {/* Safe-Zone Inner Arch Framing (clears top ceiling vines, side pillars, and bottom garden fence) */}
      <div className="relative z-10 w-full h-full pt-[11dvh] pb-[27dvh] px-11 sm:px-14 flex flex-col items-center justify-evenly text-center">
        {/* Divine Invocation */}
        <div className="couple-anim flex flex-col items-center">
          <img
            src="/images/ganesha-black.png"
            alt="શ્રી ગણેશજી"
            width={96}
            height={96}
            className="w-[clamp(3.75rem,16vw,5.5rem)] h-[clamp(3.75rem,16vw,5.5rem)] object-contain filter drop-shadow-[0_2px_6px_rgba(255,255,255,0.95)]"
          />
          <p className="font-royal text-[clamp(0.7rem,2.9vw,0.85rem)] tracking-normal text-royal-maroon font-bold mt-1.5 filter drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]">
            ॥ શ્રી ગણેશાય નમઃ ॥
          </p>
        </div>

        {/* The Couple */}
        <div className="couple-anim w-full">
          <span className="font-script text-[clamp(1.65rem,7vw,2.25rem)] text-royal-goldDark block filter drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] leading-tight mb-1">
            શુભ વિવાહ
          </span>

          {/* The Bride */}
          <div className="space-y-0.5 my-1">
            <h2 className="font-cormorant text-[clamp(2rem,9vw,2.85rem)] font-bold tracking-normal text-royal-maroon filter drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)] leading-tight">
              ચિ. દ્રષ્ટિ
            </h2>
            <p className="font-body text-[11px] font-semibold text-gray-800 tracking-normal filter drop-shadow-sm">
              સંગીતાબેન તથા પીલકભાઈ ખડસલીયાની સુપુત્રી
            </p>
            <p className="font-body text-[10.5px] font-medium text-gray-800 tracking-normal filter drop-shadow-sm">
              દયાબેન તથા દર્શનભાઈ ખડસલીયા
            </p>
          </div>

          {/* Knot */}
          <div className="my-1.5 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-royal-goldDark/60" />
            <span className="font-script text-2xl text-royal-goldDark filter drop-shadow-sm leading-none">
              સંગ
            </span>
            <span className="h-px w-9 bg-royal-goldDark/60" />
          </div>

          {/* The Groom */}
          <div className="space-y-0.5 my-1">
            <h2 className="font-cormorant text-[clamp(2rem,9vw,2.85rem)] font-bold tracking-normal text-royal-maroon filter drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)] leading-tight">
              ચિ. કેનિલ
            </h2>
            <p className="font-body text-[11px] font-semibold text-gray-800 tracking-normal filter drop-shadow-sm">
              ભાવનાબેન તથા સ્વ. મયુરભાઈ શાહના સુપુત્ર
            </p>
          </div>
        </div>

        {/* Date and Venue */}
        <div className="couple-anim w-full flex flex-col items-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="h-px w-8 bg-royal-goldDark/50" />
            <span className="text-royal-goldDark text-xs font-serif">✦</span>
            <span className="h-px w-8 bg-royal-goldDark/50" />
          </div>

          <p className="font-cinzel text-[clamp(1rem,4.5vw,1.35rem)] font-black text-royal-maroon tracking-normal filter drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]">
            બુધવાર, ૩ ફેબ્રુઆરી, ૨૦૨૭
          </p>

          <a
            href="https://maps.app.goo.gl/esfkaXt5vwoZV6LG9"
            target="_blank"
            rel="noopener noreferrer"
            title="ગોવર્ધન ફાર્મ ગૂગલ મેપ્સમાં ખોલો"
            className="inline-flex items-center gap-1 font-body text-[clamp(0.75rem,3.2vw,0.88rem)] tracking-normal text-royal-goldDark font-bold mt-1 filter drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)] hover:text-royal-maroon transition-colors"
          >
            <span>ગોવર્ધન ફાર્મ • ભાવનગર</span>
          </a>
        </div>
      </div>
    </section>
  );
};
