import React, { useRef, useState, useEffect } from 'react';
import { Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

export const EventsCard = () => {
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

      if (reduced) {
        gsap.set(['.ev-header', '.ev-card', '.ev-footer'], { autoAlpha: 1, x: 0, y: 0, scale: 1 });
        gsap.set('.ev-line', { scaleY: 1 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out', overwrite: 'auto' } });

      tl.fromTo(
        '.ev-header',
        { autoAlpha: 0, y: -16 },
        { autoAlpha: 1, y: 0, duration: 0.55 }
      )
        .fromTo(
          '.ev-line',
          { scaleY: 0 },
          { scaleY: 1, duration: 0.75, ease: 'power2.inOut' },
          '-=0.3'
        )
        .fromTo(
          '.ev-card',
          { autoAlpha: 0, x: -20, y: 8 },
          { autoAlpha: 1, x: 0, y: 0, duration: 0.6, stagger: 0.15 },
          '-=0.55'
        )
        .fromTo(
          '.ev-footer',
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.5 },
          '-=0.25'
        );
    },
    { scope: cardRef, dependencies: [inView] }
  );

  const GOVARDHAN_MAP = 'https://maps.app.goo.gl/esfkaXt5vwoZV6LG9';
  const RESIDENCE_MAP = 'https://maps.app.goo.gl/faNaaNV4LiJpMLBy7';
  const SONANI_MAP = 'https://maps.app.goo.gl/DxWT9pBiZn5Vho2V9';

  const weddingDayEvents = [
    { name: 'હલ્દી રસમ', time: 'સવારે ૯:૩૦' },
    { name: 'જાન આગમન', time: 'સાંજે ૬:૩૦' },
    { name: 'હસ્તમેળાપ', time: 'રાત્રે ૮:૦૦' },
    { name: 'સ્વરુચિ ભોજન', time: 'રાત્રે ૮:૩૦' },
  ];

  return (
    <section
      ref={cardRef}
      className="relative w-full h-dvh max-w-[480px] mx-auto overflow-hidden flex flex-col justify-between items-center select-none shadow-2xl snap-start bg-[#F5F1EC]"
    >
      {/* Instant Poster Fallback */}
      <img
        src="/images/posters/poster-events.webp"
        alt=""
        width={720}
        height={1280}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />

      {/* Mogra Garlands & Elephants Video */}
      <video
        ref={bgVideoRef}
        src="/videos/pink-gold-elephants.mp4"
        poster="/images/posters/poster-events.webp"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className={`absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-1000 ease-out ${
          inView ? 'scale-100' : 'scale-105'
        }`}
      />

      {/* Full-Height Balanced Flex Layout: Clears top garlands & fills canvas cleanly above bottom elephants */}
      <div className="relative z-10 w-full h-full pt-[4.5dvh] pb-[3dvh] px-3.5 sm:px-5 flex flex-col justify-between items-center">
        {/* Header */}
        <header className="ev-header w-auto max-w-full text-center shrink-0 bg-[#FAF6F0]/85 backdrop-blur-[3px] px-4 py-1.5 rounded-2xl border border-royal-gold/35 shadow-[0_4px_18px_rgba(250,246,240,0.85)]">
          <span className="font-script text-[clamp(1.45rem,6.4vw,2rem)] text-royal-goldDark block leading-none">
            મંગળ પ્રસંગો
          </span>
          <h2 className="font-royal text-[clamp(1rem,4.3vw,1.35rem)] font-black text-royal-maroon tracking-normal mt-0.5 leading-tight">
            શુભ લગ્ન કાર્યક્રમ
          </h2>
          <div className="flex items-center justify-center gap-2 mt-0.5">
            <span className="h-px w-6 bg-royal-goldDark/60" />
            <span className="text-[10.5px] font-body font-bold tracking-normal text-royal-goldDark">
              ૧ થી ૩ ફેબ્રુઆરી, ૨૦૨૭
            </span>
            <span className="h-px w-6 bg-royal-goldDark/60" />
          </div>
        </header>

        {/* 3-DAY / 7-FUNCTION ROADMAP TIMELINE */}
        <div className="relative w-full max-w-[420px] flex-1 flex flex-col justify-center py-1.5">
          <div className="relative w-full">
            {/* Animated Connecting Vertical Path Line */}
            <div
              className="ev-line absolute left-[14px] sm:left-[16px] top-5 bottom-5 w-[2px] origin-top bg-gradient-to-b from-royal-goldDark via-royal-crimson to-royal-gold"
              aria-hidden="true"
            />

            <div className="flex flex-col gap-[clamp(0.55rem,1.4dvh,0.95rem)]">
              {/* DAY 01: MONDAY, FEB 1, 2027 */}
              <div className="ev-card relative flex items-center gap-2.5 sm:gap-3">
                <div className="relative flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-md z-10 border-2 bg-royal-maroon border-royal-gold">
                  <span className="font-cinzel text-[11px] font-bold text-royal-gold">૦૧</span>
                </div>

                <div className="flex-1 text-left bg-[#FFFDF9]/95 px-3 sm:px-3.5 py-[clamp(0.45rem,1dvh,0.7rem)] rounded-2xl border border-royal-gold/45 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] tracking-normal font-body font-bold text-royal-goldDark">
                      સોમવાર, ૧ ફેબ્રુઆરી, ૨૦૨૭
                    </span>
                    <span className="text-[10px] font-body font-bold text-royal-crimson bg-royal-goldLight/60 px-2 py-0.5 rounded-full shrink-0">
                      રાત્રે ૮:૦૦
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <div>
                      <h3 className="font-cinzel text-[clamp(0.88rem,3.8vw,1.02rem)] font-bold text-royal-maroon tracking-normal leading-snug">
                        લગ્ન ગીત
                      </h3>
                      <p className="font-body text-[10.5px] text-gray-800 font-medium leading-tight mt-0.5">
                        નિવાસસ્થાન, નીલકંઠ સોસાયટી, સરદારનગર
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-1.5">
                    <a
                      href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=%E0%AA%A6%E0%AB%8D%E0%AA%B0%E0%AA%B7%E0%AB%8D%E0%AA%9F%E0%AA%BF+%E0%AA%85%E0%AA%A8%E0%AB%87+%E0%AA%95%E0%AB%87%E0%AA%A8%E0%AA%BF%E0%AA%B2+-+%E0%AA%B2%E0%AA%97%E0%AB%8D%E0%AA%A8+%E0%AA%97%E0%AB%80%E0%AA%A4&dates=20270201T200000/20270201T220000&location=Plot+44+Nilkanth+Society+Sardarnagar+Bhavnagar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 min-h-[34px] px-3 py-1 rounded-full bg-white border border-royal-gold/65 text-[10.5px] font-serif font-bold text-royal-maroon hover:bg-royal-maroon hover:text-royal-gold active:scale-95 transition-all"
                    >
                      <Calendar className="w-3 h-3 text-royal-goldDark" aria-hidden="true" />
                      <span>કેલેન્ડર</span>
                    </a>
                    <a
                      href={RESIDENCE_MAP}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 min-h-[34px] px-3 py-1 rounded-full bg-royal-maroon text-royal-gold text-[10.5px] font-serif font-bold hover:bg-royal-crimson active:scale-95 transition-all"
                    >
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      <span>મેપ જુઓ</span>
                      <ArrowUpRight className="w-2.5 h-2.5 opacity-80" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* DAY 02: TUESDAY, FEB 2, 2027 (MANDAP MUHURAT & MAMERU + SANGEET SANDHYA) */}
              <div className="ev-card relative flex items-center gap-2.5 sm:gap-3">
                <div className="relative flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-md z-10 border-2 bg-royal-maroon border-royal-gold">
                  <span className="font-cinzel text-[11px] font-bold text-royal-gold">૦૨</span>
                </div>

                <div className="flex-1 text-left bg-[#FFFDF9]/95 px-3 sm:px-3.5 py-[clamp(0.45rem,1dvh,0.7rem)] rounded-2xl border border-royal-gold/45 shadow-sm space-y-2">
                  <div className="flex items-center justify-between border-b border-royal-gold/25 pb-1">
                    <span className="text-[10.5px] tracking-normal font-body font-bold text-royal-goldDark">
                      મંગળવાર, ૨ ફેબ્રુઆરી, ૨૦૨૭
                    </span>
                    <span className="text-[10px] font-body font-semibold text-royal-maroon/80">
                      ૨ શુભ પ્રસંગો
                    </span>
                  </div>

                  {/* Function 2A: Mandap Muhurat & Mameru */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="font-cinzel text-[clamp(0.84rem,3.6vw,0.96rem)] font-bold text-royal-maroon tracking-normal leading-tight">
                          મંડપ મુહૂર્ત અને મામેરું
                        </h3>
                        <span className="text-[9.5px] font-body font-bold text-royal-crimson bg-royal-goldLight/60 px-1.5 py-0.5 rounded-full shrink-0">
                          બપોરે ૨:૩૦
                        </span>
                      </div>
                      <p className="font-body text-[10px] text-gray-800 font-medium leading-tight mt-0.5">
                        ગોવર્ધન ફાર્મ, તળાજા રોડ, અધેવાડા
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                      <a
                        href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=%E0%AA%A6%E0%AB%8D%E0%AA%B0%E0%AA%B7%E0%AB%8D%E0%AA%9F%E0%AA%BF+%E0%AA%85%E0%AA%A8%E0%AB%87+%E0%AA%95%E0%AB%87%E0%AA%A8%E0%AA%BF%E0%AA%B2+-+%E0%AA%AE%E0%AA%82%E0%AA%A1%E0%AA%AA+%E0%AA%AE%E0%AB%81%E0%AA%B9%E0%AB%82%E0%AA%B0%E0%AB%8D%E0%AA%A4+%E0%AA%85%E0%AA%A8%E0%AB%87+%E0%AA%AE%E0%AA%BE%E0%AA%AE%E0%AB%87%E0%AA%B0%E0%AB%81%E0%AA%82&dates=20270202T143000/20270202T173000&location=Govardhan+Farm+Talaja+Road+Adhewada+Bhavnagar"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="મંડપ મુહૂર્ત અને મામેરું ગૂગલ કેલેન્ડરમાં ઉમેરો"
                        title="કેલેન્ડરમાં ઉમેરો"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-royal-gold/65 text-royal-maroon hover:bg-royal-maroon hover:text-royal-gold active:scale-95 transition-all"
                      >
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={GOVARDHAN_MAP}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="ગોવર્ધન ફાર્મ ગૂગલ મેપ્સમાં ખોલો"
                        title="મેપ જુઓ"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-royal-maroon text-royal-gold hover:bg-royal-crimson active:scale-95 transition-all"
                      >
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Function 2B: Sangeet Sandhya */}
                  <div className="flex items-start justify-between gap-2 pt-1.5 border-t border-royal-gold/20">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="font-cinzel text-[clamp(0.84rem,3.6vw,0.96rem)] font-bold text-royal-maroon tracking-normal leading-tight">
                          સંગીત સંધ્યા
                        </h3>
                        <span className="text-[9.5px] font-body font-bold text-royal-crimson bg-royal-goldLight/60 px-1.5 py-0.5 rounded-full shrink-0">
                          રાત્રે ૮:૦૦
                        </span>
                      </div>
                      <p className="font-body text-[10px] text-gray-800 font-medium leading-tight mt-0.5">
                        સોનાની ફાર્મ, બુધેલ ચોકડી, ભાવનગર
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                      <a
                        href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=%E0%AA%A6%E0%AB%8D%E0%AA%B0%E0%AA%B7%E0%AB%8D%E0%AA%9F%E0%AA%BF+%E0%AA%85%E0%AA%A8%E0%AB%87+%E0%AA%95%E0%AB%87%E0%AA%A8%E0%AA%BF%E0%AA%B2+-+%E0%AA%B8%E0%AA%82%E0%AA%97%E0%AB%80%E0%AA%A4+%E0%AA%B8%E0%AA%82%E0%AA%A7%E0%AB%8D%E0%AA%AF%E0%AA%BE&dates=20270202T200000/20270202T233000&location=Sonani+Farm+Budhel+Chokdi+Bhavnagar"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="સંગીત સંધ્યા ગૂગલ કેલેન્ડરમાં ઉમેરો"
                        title="કેલેન્ડરમાં ઉમેરો"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-royal-gold/65 text-royal-maroon hover:bg-royal-maroon hover:text-royal-gold active:scale-95 transition-all"
                      >
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={SONANI_MAP}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="સોનાની ફાર્મ ગૂગલ મેપ્સમાં ખોલો"
                        title="મેપ જુઓ"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-royal-maroon text-royal-gold hover:bg-royal-crimson active:scale-95 transition-all"
                      >
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* DAY 03: WEDNESDAY, FEB 3, 2027 (WEDDING DAY AT GOVARDHAN FARM) */}
              <div className="ev-card relative flex items-center gap-2.5 sm:gap-3">
                <div className="relative flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-md z-10 border-2 bg-royal-maroon border-royal-gold">
                  <span className="font-cinzel text-[11px] font-bold text-royal-gold">૦૩</span>
                </div>

                <div className="flex-1 text-left bg-[#FFFDF9]/95 px-3 sm:px-3.5 py-[clamp(0.45rem,1dvh,0.7rem)] rounded-2xl border border-royal-gold/45 shadow-sm">
                  <div className="flex items-center justify-between gap-2 border-b border-royal-gold/25 pb-1">
                    <span className="text-[10.5px] tracking-normal font-body font-bold text-royal-goldDark">
                      બુધવાર, ૩ ફેબ્રુઆરી, ૨૦૨૭
                    </span>
                    <span className="text-[10px] font-body font-semibold text-royal-maroon/80">
                      શુભ લગ્ન દિન
                    </span>
                  </div>

                  {/* 4 Wedding Day Functions styled identically to Day 01 & Day 02 */}
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-1.5">
                    {weddingDayEvents.map((fn) => (
                      <div
                        key={fn.name}
                        className="flex flex-col justify-between gap-0.5 border-b border-royal-gold/20 pb-1"
                      >
                        <h3 className="font-cinzel text-[clamp(0.78rem,3.3vw,0.88rem)] font-bold text-royal-maroon tracking-normal leading-tight truncate">
                          {fn.name}
                        </h3>
                        <span className="self-start text-[9.5px] font-body font-bold text-royal-crimson bg-royal-goldLight/60 px-1.5 py-0.5 rounded-full leading-none">
                          {fn.time}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="font-body text-[10px] text-gray-800 font-medium leading-tight mt-1.5">
                    ગોવર્ધન ફાર્મ, તળાજા રોડ, અધેવાડા
                  </p>

                  <div className="flex items-center gap-2 mt-1.5">
                    <a
                      href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=%E0%AA%A6%E0%AB%8D%E0%AA%B0%E0%AA%B7%E0%AB%8D%E0%AA%9F%E0%AA%BF+%E0%AA%85%E0%AA%A8%E0%AB%87+%E0%AA%95%E0%AB%87%E0%AA%A8%E0%AA%BF%E0%AA%B2+-+%E0%AA%B6%E0%AB%81%E0%AA%AD+%E0%AA%B2%E0%AA%97%E0%AB%8D%E0%AA%A8+%E0%AA%A6%E0%AA%BF%E0%AA%A8&dates=20270203T093000/20270203T230000&details=Haldi%3A+9%3A30+AM+%7C+Jaan+Aagman%3A+6%3A30+PM+%7C+Hastamelap%3A+8%3A00+PM+%7C+Swaruchi+Bhojan%3A+8%3A30+PM&location=Govardhan+Farm+Talaja+Road+Adhewada+Bhavnagar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 min-h-[34px] px-3 py-1 rounded-full bg-white border border-royal-gold/65 text-[10.5px] font-serif font-bold text-royal-maroon hover:bg-royal-maroon hover:text-royal-gold active:scale-95 transition-all"
                    >
                      <Calendar className="w-3 h-3 text-royal-goldDark" aria-hidden="true" />
                      <span>કેલેન્ડર</span>
                    </a>
                    <a
                      href={GOVARDHAN_MAP}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 min-h-[34px] px-3 py-1 rounded-full bg-royal-maroon text-royal-gold text-[10.5px] font-serif font-bold hover:bg-royal-crimson active:scale-95 transition-all"
                    >
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      <span>મેપ જુઓ</span>
                      <ArrowUpRight className="w-2.5 h-2.5 opacity-80" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM FOOTER: Centered cleanly on 1 line between left & right elephants */}
        <footer className="ev-footer shrink-0 text-center max-w-[72%] mx-auto pb-0.5">
          <p className="font-script text-[clamp(0.88rem,3.6vw,1.15rem)] text-royal-maroon/90 whitespace-nowrap leading-tight filter drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
            આપના આગમનની હાર્દિક પ્રતીક્ષામાં...
          </p>
        </footer>
      </div>
    </section>
  );
};
