import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  showTagline = false,
}) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#111315]';
  const subTextColor = variant === 'light' ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Isotipo geométrico industrial: perfil estructural en escuadra */}
      <span
        className="relative flex h-9 w-9 items-center justify-center bg-[#1A1D21] border border-white/15"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Marco arquitectónico exterior */}
          <path
            d="M5 26V6H14.5L16 13.5L17.5 6H27V26"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          {/* Acento técnico ámbar en corte a 45° */}
          <rect x="13.5" y="20" width="5" height="6" fill="#D97706" />
        </svg>
      </span>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-bold tracking-tight ${textColor}`}
        >
          metalka<span className="text-[#D97706]">.</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.18em] ${subTextColor}`}
          >
            Aluminio &amp; Herrería
          </span>
        )}
      </div>
    </div>
  );
};

