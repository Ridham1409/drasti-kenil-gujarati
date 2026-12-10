import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export const AudioPlayer = ({ autoPlayTrigger = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  // When door opens or user triggers interaction, start playing music
  useEffect(() => {
    if (autoPlayTrigger && audioRef.current && !isPlaying) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Browser may require direct click interaction
          console.log("Audio play blocked by autoplay policy");
        });
    }
  }, [autoPlayTrigger]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.error(err));
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group">
      {/* Background audio element */}
      <audio
        ref={audioRef}
        src="/audio/wedding-music.mp3"
        loop
        preload="auto"
      />

      {/* Floating Pill Widget */}
      <div
        onClick={togglePlay}
        className="flex items-center gap-2.5 px-4 py-2.5 bg-royal-maroon/90 backdrop-blur-md border border-royal-gold/60 text-royal-gold rounded-full shadow-2xl cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-royal-crimson hover:border-royal-gold"
      >
        {/* Animated sound bars when playing */}
        <div className="flex items-end gap-0.5 h-4 w-4">
          <span className={`w-1 bg-royal-gold rounded-full ${isPlaying ? 'animate-bounce h-4' : 'h-1.5'}`} style={{ animationDuration: '0.6s' }} />
          <span className={`w-1 bg-royal-gold rounded-full ${isPlaying ? 'animate-bounce h-3' : 'h-2'}`} style={{ animationDuration: '0.8s', animationDelay: '0.2s' }} />
          <span className={`w-1 bg-royal-gold rounded-full ${isPlaying ? 'animate-bounce h-4' : 'h-1.5'}`} style={{ animationDuration: '0.5s', animationDelay: '0.1s' }} />
        </div>

        <span className="text-xs font-semibold tracking-wider font-serif uppercase hidden sm:inline">
          {isPlaying ? "શરણાઈ વાગે છે" : "સંગીત સાંભળો"}
        </span>

        {/* Volume button */}
        <button
          onClick={toggleMute}
          className="p-1 hover:text-white transition-colors"
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-300" /> : <Volume2 className="w-4 h-4 text-royal-gold" />}
        </button>
      </div>
    </div>
  );
};
