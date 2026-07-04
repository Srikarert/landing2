import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'light', className = '' }) => {
  const isDark = variant === 'dark';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* SVG Icon Monogram */}
      <svg
        width="44"
        height="44"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
      >
        {/* Background Emerald Shield/Hexagon */}
        <polygon
          points="50,5 90,25 90,75 50,95 10,75 10,25"
          fill={isDark ? "url(#emerald-grad-dark)" : "url(#emerald-grad-light)"}
          className="transition-all duration-300"
        />
        
        {/* Inner Golden Building Geometry / Monogram Shape */}
        {/* Architectural Pillars / S shape */}
        <path
          d="M32 30 H68 L50 15 L32 30Z"
          fill="url(#gold-grad)"
          opacity="0.9"
        />
        <path
          d="M32 35 H46 V65 H32 V35Z"
          fill="url(#gold-grad)"
        />
        <path
          d="M54 35 H68 V65 H54 V35Z"
          fill="url(#gold-grad)"
        />
        <path
          d="M40 50 H60 V56 H40 V50Z"
          fill="url(#gold-grad)"
        />
        
        {/* Diamond Accent */}
        <polygon
          points="50,42 56,50 50,58 44,50"
          fill="#FFFFFF"
          opacity="0.9"
        />

        {/* Base Foundation Bar */}
        <rect
          x="26"
          y="70"
          width="48"
          height="6"
          rx="2"
          fill="url(#gold-grad)"
        />

        {/* Definitions for Gradients */}
        <defs>
          {/* Light Emerald Gradient */}
          <linearGradient id="emerald-grad-light" x1="10" y1="25" x2="90" y2="75" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#064E3B" />
            <stop offset="100%" stopColor="#0B3C2E" />
          </linearGradient>
          {/* Dark Emerald Gradient */}
          <linearGradient id="emerald-grad-dark" x1="10" y1="25" x2="90" y2="75" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#095D47" />
            <stop offset="100%" stopColor="#043226" />
          </linearGradient>
          {/* Luxury Gold Gradient */}
          <linearGradient id="gold-grad" x1="26" y1="15" x2="74" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F1DB50" />
            <stop offset="30%" stopColor="#D4AF37" />
            <stop offset="70%" stopColor="#C5A880" />
            <stop offset="100%" stopColor="#94671A" />
          </linearGradient>
        </defs>
      </svg>

      {/* Typography */}
      <div className="flex flex-col justify-center">
        <div className="flex items-baseline gap-1">
          <span 
            className={`font-poppins font-extrabold text-2xl tracking-tight leading-none ${
              isDark ? 'text-white' : 'text-brand-charcoal-900'
            }`}
          >
            SKB
          </span>
          <span className="text-brand-gold-500 font-poppins font-medium text-xs tracking-wider uppercase">
            BUILDERS
          </span>
        </div>
        <span 
          className={`font-inter text-[9px] font-semibold tracking-[0.25em] uppercase leading-none mt-1 ${
            isDark ? 'text-brand-cream-300' : 'text-brand-charcoal-600'
          }`}
        >
          &amp; Developers
        </span>
      </div>
    </div>
  );
};
