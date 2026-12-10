import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export const HeroVideoExperience = ({ onUnlocked, onStartAudio }) => {
  // Stages: 'before-click' -> 'when-click' -> 'after-play'
  const [stage, setStage] = useState('before-click');

  const video1Ref = useRef(null);
  const video2Ref = useRef(null);
  const video3Ref = useRef(null);
  const preloadedNextRef = useRef(false);

  // Play Video 1 cleanly in an unbroken loop on mount
  useEffect(() => {
    const v1 = video1Ref.current;
    if (!v1) return;

    v1.muted = true;
    v1.loop = true;

    const ensureLooping = () => {
      if (v1.paused && stage === 'before-click') {
        v1.play().catch(() => {});
      }
    };

    ensureLooping();
    window.addEventListener('pointerdown', ensureLooping, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', ensureLooping);
    };
  }, [stage]);

  // Fallback loop handler for mobile browsers that occasionally pause at end of clip
  const handleManualLoopFallback = (e) => {
    const vid = e.currentTarget;
    vid.currentTime = 0;
    vid.play().catch(() => {});
  };

  // Staged preload: only buffer Video 2 and tiny next-card posters AFTER Video 1 is ready
  const handleVideo1Ready = () => {
    if (preloadedNextRef.current) return;
    preloadedNextRef.current = true;

    if (video2Ref.current) {
      video2Ref.current.load();
    }

    // Quietly warm browser cache for poster images of subsequent slides
    ['/images/posters/poster-couple.webp', '/images/posters/poster-events.webp', '/images/posters/poster-venue.webp'].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  };

  // Handle center click (Wax Seal / Envelope Tap)
  const handleCenterClick = () => {
    if (stage !== 'before-click') return;

    if (onStartAudio) {
      onStartAudio();
    }

    setStage('when-click');

    if (video1Ref.current) {
      video1Ref.current.pause();
    }

    if (video2Ref.current) {
      video2Ref.current.currentTime = 0;
      video2Ref.current.muted = true;
      video2Ref.current.play().catch(() => {
        handleVideo2Ended();
      });
    }

    if (video3Ref.current) {
      video3Ref.current.muted = true;
      video3Ref.current.loop = true;
      video3Ref.current.load();
    }
  };

  // Video 2 finished -> switch to Video 3 (Muted Infinite Loop) and UNLOCK SCROLLING
  const handleVideo2Ended = () => {
    setStage('after-play');

    if (video3Ref.current) {
      video3Ref.current.currentTime = 0;
      video3Ref.current.muted = true;
      video3Ref.current.loop = true;
      video3Ref.current.play().catch(() => {});
    }

    if (onUnlocked) {
      onUnlocked();
    }
  };

  const scrollToContent = () => {
    const el = document.getElementById('wedding-details');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full h-dvh overflow-hidden bg-[#2A0509] flex items-center justify-center select-none z-30">
      <div className="relative w-full h-full max-w-[480px] mx-auto flex items-center justify-center overflow-hidden shadow-2xl">
        {/* Instant high-priority poster image so phone never flashes an empty maroon screen */}
        <img
          src="/images/posters/poster-hero.webp"
          alt="શુભ વિવાહ કંકોત્રી સીલ"
          width={720}
          height={1280}
          fetchPriority="high"
          decoding="sync"
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${
            stage === 'before-click' ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        />

        {/* Stage 1: Continuous envelope loop until center tap */}
        <video
          ref={video1Ref}
          src="/videos/BeforeClick-1.mp4"
          poster="/images/posters/poster-hero.webp"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onCanPlay={handleVideo1Ready}
          onEnded={handleManualLoopFallback}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            stage === 'before-click' ? 'opacity-100 z-20' : 'opacity-0 pointer-events-none z-0'
          }`}
        />

        {/* Stage 2: One-time click transition (buffered after stage 1 paints) */}
        <video
          ref={video2Ref}
          src="/videos/onclick.mp4"
          poster="/images/posters/poster-hero.webp"
          playsInline
          preload="auto"
          onEnded={handleVideo2Ended}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            stage === 'when-click' ? 'opacity-100 z-20' : 'opacity-0 pointer-events-none z-0'
          }`}
        />

        {/* Stage 3: Ambient continuous loop after click video completes */}
        <img
          src="/images/posters/poster-after.webp"
          alt=""
          width={720}
          height={1280}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${
            stage === 'after-play' ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        />
        <video
          ref={video3Ref}
          src="/videos/afterclick.mp4"
          poster="/images/posters/poster-after.webp"
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
          onEnded={handleManualLoopFallback}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            stage === 'after-play' ? 'opacity-100 z-20' : 'opacity-0 pointer-events-none z-0'
          }`}
        />

        {/* Stage 1: Accessible Wax Seal Trigger */}
        {stage === 'before-click' && (
          <button
            type="button"
            onClick={handleCenterClick}
            aria-label="કંકોત્રી ખોલવા માટે સોનેરી મુદ્રા પર ટેપ કરો"
            className="absolute inset-0 z-40 flex flex-col items-center justify-center cursor-pointer bg-transparent border-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal-gold"
          >
            <span className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full flex items-center justify-center">
              <span className="absolute inset-3 rounded-full border border-royal-gold/45 animate-pulseGlow pointer-events-none" />
            </span>
          </button>
        )}

        {/* Stage 3: Accessible Scroll Down Indicator */}
        {stage === 'after-play' && (
          <button
            type="button"
            onClick={scrollToContent}
            aria-label="લગ્નની વધુ વિગતો જોવા નીચે સ્ક્રોલ કરો"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 min-w-[48px] min-h-[48px] flex items-center justify-center cursor-pointer animate-bounce bg-transparent border-0 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal-gold"
          >
            <ChevronDown className="w-7 h-7 text-royal-gold filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] hover:scale-125 transition-transform" aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
};
