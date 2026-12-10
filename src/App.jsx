import React, { useState } from 'react';
import { HeroVideoExperience } from './components/HeroVideoExperience';
import { CoupleCard } from './components/CoupleCard';
import { EventsCard } from './components/EventsCard';
import { VenueCard } from './components/VenueCard';
import { FloatingMusicPlayer } from './components/FloatingMusicPlayer';

export function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [audioTrigger, setAudioTrigger] = useState(false);

  const handleStartAudio = () => {
    setAudioTrigger(true);
  };

  return (
    <div className="relative min-h-dvh bg-[#1F0306] text-royal-charcoal flex justify-center items-center overflow-x-hidden">
      {/* Desktop Ambient Background Glow */}
      <div className="fixed inset-0 pointer-events-none opacity-30 bg-[radial-gradient(circle_at_center,_#5E0B15_0%,_#0D0102_100%)] z-0" />

      {/* Clean Floating Shehnai Wedding Music (Loads on interaction, zero initial contention) */}
      <FloatingMusicPlayer autoPlayTrigger={audioTrigger} />

      {/* Main 9:16 Mobile Viewport Container */}
      <main
        id="invitation-container"
        className={`relative z-10 w-full max-w-[480px] h-dvh bg-[#2A0509] shadow-2xl overscroll-y-contain ${
          isUnlocked
            ? 'overflow-y-auto snap-y snap-mandatory scroll-smooth no-scrollbar'
            : 'overflow-hidden'
        }`}
      >
        {/* 1. HERO VIDEO EXPERIENCE */}
        <div className="snap-start h-dvh w-full shrink-0">
          <HeroVideoExperience
            onUnlocked={() => setIsUnlocked(true)}
            onStartAudio={handleStartAudio}
          />
        </div>

        {/* 2. THE COUPLE, SCHEDULE & VENUE */}
        {isUnlocked && (
          <>
            <CoupleCard />
            <EventsCard />
            <VenueCard />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
