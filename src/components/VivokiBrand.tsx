import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export const VivokiLogo: React.FC<LogoProps> = ({ variant = 'light', size = 'md' }) => {
  const iconSize = size === 'lg' ? 'w-11 h-11' : size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const titleSize = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-[22px]';
  const subSize = size === 'lg' ? 'text-[10px]' : 'text-[9px]';

  const titleColor = variant === 'dark' ? 'text-white' : 'text-[#090B18]';
  const subColor = variant === 'dark' ? 'text-white/40' : 'text-[#626B94]';
  const primary = variant === 'dark' ? '#FFFFFF' : '#090B18';
  const signal = variant === 'dark' ? '#45C8FF' : '#168FF0';

  return (
    <div className="inline-flex items-center gap-2.5 select-none" role="img" aria-label="Vivoki by IWIL Ignite">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M4.8 5.5H13.4L21.1 22.6L16.7 34.1C16.1 35.7 13.9 35.8 13.2 34.2L3.1 10.1C2.2 8 3.1 5.5 4.8 5.5Z"
          fill={primary}
        />
        <path
          d="M27.2 5.5H35.7C37.5 5.5 38.3 8 37.4 10.1L27.2 34.3C26.8 35.3 25.8 36 24.7 36H15.3L20.2 23.8L27.2 5.5Z"
          fill={signal}
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-extrabold tracking-tight leading-none ${titleSize} ${titleColor}`}>
          Vivoki
        </span>
        <span className={`font-sans font-bold uppercase tracking-[0.14em] mt-1 leading-none ${subSize} ${subColor}`}>
          Capability Intelligence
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
