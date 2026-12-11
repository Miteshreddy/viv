import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const VivokiLogo: React.FC<LogoProps> = ({ variant = 'light', size = 'md' }) => {
  const iconSize = size === 'lg' ? 'w-10 h-10' : size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const titleSize = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-[22px]';
  const subSize = size === 'lg' ? 'text-[10px]' : 'text-[9px]';

  const titleColor = variant === 'dark' ? 'text-white' : 'text-[#110045]';
  const subColor = variant === 'dark' ? 'text-sky-200/80' : 'text-[#626B94]';

  return (
    <div className="inline-flex items-center gap-2.5 select-none" role="img" aria-label="Vivoki by IWIL Ignite">
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0 drop-shadow-sm`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`vivoki-grad-${variant}-${size}`} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#168FF0" />
            <stop offset="100%" stopColor="#110045" />
          </linearGradient>
        </defs>
        <rect width="36" height="36" rx="8" fill={`url(#vivoki-grad-${variant}-${size})`} />
        <path
          d="M10.5 11.5L18 25.5L25.5 11.5"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="26.5" cy="24.5" r="2.2" fill="#02B7EB" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-extrabold tracking-tight leading-none ${titleSize} ${titleColor}`}>
          Vivoki<span className="text-[#168FF0]">.</span>
        </span>
        <span className={`font-sans font-bold uppercase tracking-[0.14em] mt-1 leading-none ${subSize} ${subColor}`}>
          by IWIL Ignite
        </span>
      </div>
    </div>
  );
};

export const WaveDivider: React.FC<{
  fill?: string;
  flip?: boolean;
  variant?: 'sweeping' | 'gentle' | 'layered';
  className?: string;
}> = ({ fill = '#FFFFFF', flip = false, variant = 'sweeping', className = '' }) => {
  const transform = flip ? 'rotate(180deg)' : undefined;

  if (variant === 'layered') {
    return (
      <div className={`w-full overflow-hidden leading-none pointer-events-none ${className}`} style={{ transform }}>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-14 sm:h-20 md:h-24 block">
          <path
            d="M0,48 C280,115 560,5 920,64 C1150,100 1320,76 1440,38 L1440,120 L0,120 Z"
            fill={fill}
            opacity="0.35"
          />
          <path
            d="M0,74 C320,12 680,116 1060,42 C1240,8 1360,36 1440,62 L1440,120 L0,120 Z"
            fill={fill}
          />
        </svg>
      </div>
    );
  }

  if (variant === 'gentle') {
    return (
      <div className={`w-full overflow-hidden leading-none pointer-events-none ${className}`} style={{ transform }}>
        <svg viewBox="0 0 1440 96" preserveAspectRatio="none" className="w-full h-12 sm:h-16 block">
          <path d="M0,32 C420,96 1020,0 1440,56 L1440,96 L0,96 Z" fill={fill} />
        </svg>
      </div>
    );
  }

  return (
    <div className={`w-full overflow-hidden leading-none pointer-events-none ${className}`} style={{ transform }}>
      <svg viewBox="0 0 1440 130" preserveAspectRatio="none" className="w-full h-16 sm:h-24 md:h-28 block">
        <path
          d="M0,26 C240,118 540,122 860,60 C1120,10 1300,18 1440,68 L1440,130 L0,130 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
};
