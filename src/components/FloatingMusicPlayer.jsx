import React, { useState, useEffect, useRef } from 'react';
import { VolumeX, Music } from 'lucide-react';

export const FloatingMusicPlayer = ({ autoPlayTrigger }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const userPausedRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.55;

    const removeGestureListeners = () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('touchstart', handleFirstGesture);
      window.removeEventListener('click', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    const tryPlayAudio = () => {
      if (userPausedRef.current) return;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            removeGestureListeners();
          })
          .catch(() => {
            // Browser blocked unmuted autoplay before first interaction; will unlock immediately on first gesture
            setIsPlaying(false);
          });
      }
    };

    function handleFirstGesture() {
      if (!userPausedRef.current && audio.paused) {
        tryPlayAudio();
      }
    }

    // Attempt autoplay immediately on website load
    tryPlayAudio();

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('touchstart', handleFirstGesture, { passive: true });
    window.addEventListener('click', handleFirstGesture);
    window.addEventListener('keydown', handleFirstGesture);

    return () => {
      removeGestureListeners();
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !autoPlayTrigger || userPausedRef.current) return;
    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  }, [autoPlayTrigger]);

  const togglePlay = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <>
      {/* Background Wedding Audio: autoPlay + preload="auto" to begin playing on load */}
      <audio
        ref={audioRef}
        src="/audio/wedding-music.mp3"
        autoPlay
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Clean Floating Music Button with comfortable 44x44 tap target */}
      <button
        type="button"
        onClick={togglePlay}
        className="fixed bottom-4 right-4 z-50 min-w-[44px] min-h-[44px] flex items-center justify-center gap-1.5 p-2 bg-transparent text-royal-gold drop-shadow-[0_2px_5px_rgba(0,0,0,0.85)] cursor-pointer hover:scale-110 active:scale-90 transition-transform select-none rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-royal-gold"
        title={isPlaying ? 'સંગીત બંધ કરો' : 'શુભ વિવાહ સંગીત વગાડો'}
        aria-label={isPlaying ? 'લગ્નનું સંગીત બંધ કરો' : 'લગ્નનું સંગીત ચાલુ કરો'}
        aria-pressed={isPlaying}
      >
        <div className={`relative flex items-center justify-center ${isPlaying ? 'animate-spinSlow' : ''}`}>
          <Music className="w-5 h-5 text-royal-gold filter drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]" aria-hidden="true" />
        </div>

        {isPlaying ? (
          <div className="flex items-end gap-0.5 h-3" aria-hidden="true">
            <span className="w-0.5 bg-royal-gold rounded-full animate-bounce h-2.5" style={{ animationDuration: '0.6s' }} />
            <span className="w-0.5 bg-royal-gold rounded-full animate-bounce h-1.5" style={{ animationDuration: '0.8s', animationDelay: '0.2s' }} />
            <span className="w-0.5 bg-royal-gold rounded-full animate-bounce h-3" style={{ animationDuration: '0.5s', animationDelay: '0.1s' }} />
          </div>
        ) : (
          <VolumeX className="w-4 h-4 text-red-400 filter drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]" aria-hidden="true" />
        )}
      </button>
    </>
  );
};
