import React from 'react';

// Sacred Vedic Swastik
export const SwastikIcon = ({ className = "w-6 h-6", color = "#D4AF37" }) => (
  <svg viewBox="0 0 100 100" className={className} fill={color}>
    <path d="M44,8 L56,8 L56,44 L92,44 L92,56 L56,56 L56,92 L44,92 L44,56 L8,56 L8,44 L44,44 Z M8,20 L8,8 L44,8 L44,20 L20,20 L20,44 L8,44 Z M80,8 L92,8 L92,44 L80,44 L80,20 L56,20 L56,8 Z M80,80 L80,56 L92,56 L92,92 L56,92 L56,80 Z M20,80 L56,80 L56,92 L8,92 L8,80 L8,56 L20,56 Z" />
    <circle cx="28" cy="28" r="4" />
    <circle cx="72" cy="28" r="4" />
    <circle cx="28" cy="72" r="4" />
    <circle cx="72" cy="72" r="4" />
  </svg>
);

// Lord Ganesha
export const GaneshaIcon = ({ className = "w-16 h-16" }) => (
  <svg viewBox="0 0 120 120" className={className} fill="none" stroke="currentColor">
    <path
      d="M60 20 C52 20 45 26 45 34 C45 42 50 48 55 52 C52 54 48 58 45 64 C40 72 38 82 45 90 C50 96 60 98 68 95 C75 92 78 84 76 76 C74 68 68 62 62 60 C68 56 75 50 75 38 C75 28 68 20 60 20 Z"
      stroke="#D4AF37"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="url(#goldGrad)"
    />
    <path
      d="M50 38 Q60 30 70 38 M55 46 Q60 42 65 46 M60 52 L60 85 Q60 92 52 92 Q46 92 48 84"
      stroke="#B38728"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Crown / Mukut */}
    <path
      d="M52 20 L60 10 L68 20 L73 14 L68 24 L52 24 L47 14 Z"
      fill="#D4AF37"
      stroke="#996515"
      strokeWidth="1.5"
    />
    {/* Modak in Hand */}
    <circle cx="78" cy="68" r="7" fill="#F3E5AB" stroke="#D4AF37" strokeWidth="2" />
    <circle cx="78" cy="65" r="2" fill="#D4AF37" />
    {/* Tilak */}
    <path d="M57 28 Q60 36 63 28 Z" fill="#9B111E" />
    <circle cx="60" cy="37" r="1.5" fill="#9B111E" />
    <defs>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FCF6BA" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#BF953F" stopOpacity="0.1" />
      </linearGradient>
    </defs>
  </svg>
);

// Kashtbhanjan Dev Symbol (Gada & Sacred Aura)
export const KashtbhanjanIcon = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    {/* Sunburst background */}
    <circle cx="50" cy="50" r="42" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" />
    <circle cx="50" cy="50" r="36" stroke="#B38728" strokeWidth="1" />
    {/* Gada (Mace) */}
    <path d="M48 90 L52 90 L52 46 L48 46 Z" fill="#D4AF37" stroke="#996515" strokeWidth="1" />
    <circle cx="50" cy="34" r="16" fill="url(#kashtGold)" stroke="#D4AF37" strokeWidth="2" />
    <path d="M38 34 Q50 20 62 34 Q50 48 38 34" stroke="#996515" strokeWidth="1.5" fill="none" />
    <circle cx="50" cy="18" r="3" fill="#D4AF37" />
    {/* Sacred Tilak */}
    <path d="M46 68 L54 68 L52 82 L48 82 Z" fill="#9B111E" />
    <circle cx="50" cy="74" r="2" fill="#FFBF00" />
    <defs>
      <linearGradient id="kashtGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FCF6BA" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#851824" />
      </linearGradient>
    </defs>
  </svg>
);

// Maa Umiya Divine Symbol (Trishul & Holy Mataji Aura)
export const UmiyaMaaIcon = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    <circle cx="50" cy="50" r="42" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
    {/* Divine Trishul */}
    <path d="M48 90 L52 90 L52 30 L48 30 Z" fill="#D4AF37" />
    <path d="M50 14 L50 40 M34 26 C34 40 46 44 50 44 C54 44 66 40 66 26" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" />
    {/* Trishul Tips */}
    <polygon points="50,10 46,20 54,20" fill="#9B111E" />
    <polygon points="34,22 30,30 38,30" fill="#9B111E" />
    <polygon points="66,22 62,30 70,30" fill="#9B111E" />
    {/* Kumkum Bindi */}
    <circle cx="50" cy="58" r="5" fill="#9B111E" />
    <circle cx="50" cy="58" r="2" fill="#FFBF00" />
    {/* Lotus Petals Base */}
    <path d="M38 78 Q50 68 62 78 Q50 86 38 78 Z" fill="#D4AF37" opacity="0.8" />
  </svg>
);

// Shree Swaminarayan Bhagwan Tilak Chandlo
export const SwaminarayanIcon = ({ className = "w-12 h-12" }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none">
    <circle cx="50" cy="50" r="42" stroke="#D4AF37" strokeWidth="1.5" opacity="0.5" />
    {/* U-shaped Chandan Tilak */}
    <path
      d="M40 22 C40 54 44 64 50 64 C56 64 60 54 60 22 L66 22 C66 60 58 72 50 72 C42 72 34 60 34 22 Z"
      fill="#D4AF37"
    />
    {/* Red Kumkum Chandlo in center */}
    <circle cx="50" cy="45" r="7" fill="#9B111E" stroke="#FFBF00" strokeWidth="1.5" />
    {/* Aura rays */}
    <path d="M50 6 L50 14 M84 50 L92 50 M8 50 L16 50 M22 22 L28 28 M78 22 L72 28" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
  </svg>
);

// Intricate 36-spoke Rotating Mandala
export const MandalaSVG = ({ className = "w-64 h-64", color = "#D4AF37" }) => (
  <svg viewBox="0 0 200 200" className={className} fill="none" stroke={color}>
    <circle cx="100" cy="100" r="92" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.7" />
    <circle cx="100" cy="100" r="84" strokeWidth="2" opacity="0.9" />
    <circle cx="100" cy="100" r="76" strokeWidth="1" strokeDasharray="6 3" />
    <circle cx="100" cy="100" r="58" strokeWidth="1.5" />
    <circle cx="100" cy="100" r="42" strokeWidth="2" />
    <circle cx="100" cy="100" r="24" strokeWidth="1.5" />
    <circle cx="100" cy="100" r="10" fill={color} opacity="0.4" />
    
    {/* Petal groups rotated around center */}
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
      <g key={deg} transform={`rotate(${deg} 100 100)`}>
        <path d="M100 16 C94 34 94 48 100 58 C106 48 106 34 100 16 Z" strokeWidth="1.5" fill={color} fillOpacity="0.08" />
        <circle cx="100" cy="20" r="2.5" fill={color} />
        <path d="M100 58 C96 68 96 76 100 84 C104 76 104 68 100 58 Z" strokeWidth="1" fill={color} fillOpacity="0.15" />
        <path d="M92 90 Q100 80 108 90" strokeWidth="1" />
      </g>
    ))}
  </svg>
);

// Auspicious Kalash
export const KalashIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    {/* Base Pot */}
    <path d="M20 32 C14 36 12 46 16 52 C20 58 44 58 48 52 C52 46 50 36 44 32 Z" fill="#D4AF37" stroke="#996515" strokeWidth="2" />
    <ellipse cx="32" cy="32" rx="12" ry="3" fill="#B38728" />
    {/* Mango leaves */}
    <path d="M32 30 C22 22 18 16 22 14 C26 14 30 22 32 30 Z" fill="#2C5E3B" stroke="#1B4D3E" strokeWidth="1" />
    <path d="M32 30 C42 22 46 16 42 14 C38 14 34 22 32 30 Z" fill="#2C5E3B" stroke="#1B4D3E" strokeWidth="1" />
    <path d="M32 30 C30 18 32 10 32 8 C32 10 34 18 32 30 Z" fill="#3D7E50" stroke="#1B4D3E" strokeWidth="1" />
    {/* Coconut on top */}
    <ellipse cx="32" cy="18" rx="8" ry="10" fill="#8B4513" stroke="#5E2605" strokeWidth="1.5" />
    {/* Swastik on Kalash */}
    <path d="M30 40 H34 V48 H30 Z" fill="#9B111E" />
    <circle cx="32" cy="44" r="3" fill="#9B111E" />
  </svg>
);

// Traditional Brass Diya with Animated Glow
export const DiyaIcon = ({ className = "w-10 h-10", isLit = true }) => (
  <svg viewBox="0 0 80 80" className={className} fill="none">
    {/* Flame with pulse */}
    {isLit && (
      <g className="animate-pulseGlow origin-bottom">
        <ellipse cx="40" cy="24" rx="14" ry="20" fill="url(#flameGlow)" opacity="0.5" />
        <path
          d="M40 10 C34 22 34 30 40 34 C46 30 46 22 40 10 Z"
          fill="url(#flameInner)"
        />
        <circle cx="40" cy="26" r="3" fill="#FFFFFF" />
      </g>
    )}
    {/* Diya Brass Body */}
    <path
      d="M16 46 C16 62 64 62 64 46 C60 48 48 50 40 50 C32 50 20 48 16 46 Z"
      fill="url(#brassGrad)"
      stroke="#996515"
      strokeWidth="2"
    />
    <path d="M32 56 L28 66 L52 66 L48 56 Z" fill="#B38728" stroke="#996515" strokeWidth="1.5" />
    <defs>
      <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFBF00" stopOpacity="0.9" />
        <stop offset="60%" stopColor="#FF4500" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#FF4500" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="flameInner" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#FF4500" />
        <stop offset="50%" stopColor="#FFBF00" />
        <stop offset="100%" stopColor="#FFFFCC" />
      </linearGradient>
      <linearGradient id="brassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FCF6BA" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#996515" />
      </linearGradient>
    </defs>
  </svg>
);

// Wedding Dholak for Sangeet
export const DholakIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <ellipse cx="14" cy="32" rx="4" ry="12" fill="#D4AF37" stroke="#996515" strokeWidth="1.5" />
    <ellipse cx="50" cy="32" rx="4" ry="12" fill="#D4AF37" stroke="#996515" strokeWidth="1.5" />
    <path d="M14 20 Q32 16 50 20 L50 44 Q32 48 14 44 Z" fill="#8B4513" stroke="#5E2605" strokeWidth="1.5" />
    {/* Ropes */}
    <path d="M14 20 L32 46 L50 20 M14 44 L32 18 L50 44" stroke="#D4AF37" strokeWidth="1" opacity="0.8" />
  </svg>
);

// Haldi Bowl with Turmeric
export const HaldiBowlIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <ellipse cx="32" cy="28" rx="20" ry="8" fill="#FFC72C" />
    <path d="M12 28 C12 44 52 44 52 28 Z" fill="#D4AF37" stroke="#996515" strokeWidth="2" />
    {/* Turmeric mound */}
    <path d="M22 28 Q32 16 42 28 Z" fill="#FFA500" />
    {/* Marigold flower */}
    <circle cx="32" cy="22" r="4" fill="#FF4500" />
    <circle cx="32" cy="22" r="2" fill="#FFFF00" />
  </svg>
);

// Havan Kund for Hasta Melap
export const HavanKundIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <polygon points="12,40 52,40 44,56 20,56" fill="#8B3A1C" stroke="#D4AF37" strokeWidth="2" />
    <rect x="8" y="36" width="48" height="4" fill="#D4AF37" rx="1" />
    {/* Sacred Fire */}
    <path d="M32 16 C26 26 24 32 32 36 C40 32 38 26 32 16 Z" fill="#FF4500" />
    <path d="M32 22 C29 27 28 31 32 34 C36 31 35 27 32 22 Z" fill="#FFBF00" />
    <circle cx="32" cy="30" r="2" fill="#FFFFFF" />
  </svg>
);

// Royal Shehnai
export const ShehnaiIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <path d="M12 16 L44 44" stroke="#8B4513" strokeWidth="4" strokeLinecap="round" />
    <polygon points="44,44 54,42 56,54 44,48" fill="#D4AF37" stroke="#996515" strokeWidth="1.5" />
    <circle cx="20" cy="24" r="1.5" fill="#D4AF37" />
    <circle cx="26" cy="30" r="1.5" fill="#D4AF37" />
    <circle cx="32" cy="36" r="1.5" fill="#D4AF37" />
  </svg>
);

// Feast / Royal Bhojan
export const FeastIcon = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none">
    <ellipse cx="32" cy="36" rx="24" ry="14" fill="#D4AF37" stroke="#996515" strokeWidth="2" />
    <ellipse cx="32" cy="36" rx="20" ry="11" fill="#FCF6BA" opacity="0.6" />
    <circle cx="24" cy="34" r="4" fill="#851824" />
    <circle cx="40" cy="34" r="4" fill="#2C5E3B" />
    <circle cx="32" cy="40" r="3" fill="#FFA500" />
  </svg>
);

// Wax Seal Monogram "D & K"
export const WaxSealMonogram = ({ onClick, className = "w-28 h-28 cursor-pointer" }) => (
  <div onClick={onClick} className={`relative group ${className}`}>
    <svg viewBox="0 0 100 100" className="w-full h-full filter drop-shadow-xl transition-transform duration-300 group-hover:scale-105">
      {/* Irregular organic wax edge */}
      <path
        d="M50 4 C65 2, 78 8, 88 18 C98 28, 98 42, 96 55 C94 68, 86 82, 74 90 C62 98, 45 98, 30 94 C15 90, 4 78, 3 62 C2 46, 8 32, 18 18 C28 4, 40 5, 50 4 Z"
        fill="#851824"
        stroke="#5E0B15"
        strokeWidth="2"
      />
      {/* Inner Rim */}
      <circle cx="50" cy="50" r="36" fill="#9B111E" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="50" cy="50" r="32" fill="#75111B" />
      
      {/* Monogram D & K */}
      <text
        x="50"
        y="56"
        textAnchor="middle"
        fontFamily="'Cinzel Decorative', 'Great Vibes', serif"
        fontSize="20"
        fontWeight="bold"
        fill="#FCF6BA"
        letterSpacing="2"
      >
        D &amp; K
      </text>
      
      {/* Crown on top of initials */}
      <path d="M44 38 L47 33 L50 38 L53 33 L56 38 Z" fill="#D4AF37" />
    </svg>
  </div>
);

// Royal Pichwai Lotus
export const LotusIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 100 80" className={className} fill="none">
    <path d="M50 10 C42 30 38 46 50 64 C62 46 58 30 50 10 Z" fill="#E06287" stroke="#9B111E" strokeWidth="1.5" />
    <path d="M50 30 C30 38 20 48 30 62 C40 64 48 56 50 50 Z" fill="#F5A3B7" stroke="#9B111E" strokeWidth="1" />
    <path d="M50 30 C70 38 80 48 70 62 C60 64 52 56 50 50 Z" fill="#F5A3B7" stroke="#9B111E" strokeWidth="1" />
    <path d="M28 50 C14 56 12 66 22 72 C32 72 40 66 44 60 Z" fill="#FAD2E1" stroke="#9B111E" strokeWidth="1" />
    <path d="M72 50 C86 56 88 66 78 72 C68 72 60 66 56 60 Z" fill="#FAD2E1" stroke="#9B111E" strokeWidth="1" />
  </svg>
);
