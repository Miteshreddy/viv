import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ActiveRoute } from './HeaderNav';
import { VivokiLogo } from './VivokiBrand';

/* ─────────── design tokens ─────────── */
export const INK = '#0a1230';
export const BLUE = '#1268e8';
export const EASE = [0.22, 0.7, 0.2, 1] as const;

export type Nav = (route: ActiveRoute, anchor?: string) => void;

/* ─────────── motion ─────────── */
export const Reveal: React.FC<{ children: React.ReactNode; className?: string; d?: number; y?: number }> = ({ children, className, d = 0, y = 26 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-70px' }}
    transition={{ duration: 0.8, delay: d, ease: EASE }}
  >
    {children}
  </motion.div>
);

/** number that counts up the first time it scrolls into view */
export const CountUp: React.FC<{ to: number; suffix?: string; prefix?: string; decimals?: number }> = ({ to, suffix = '', prefix = '', decimals = 0 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: setV });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{prefix}{v.toFixed(decimals)}{suffix}</span>;
};

/* ─────────── type ─────────── */
/** a word with a soft marker highlight that draws in */
export const Mark: React.FC<{ children: React.ReactNode; tone?: 'blue' | 'dark' }> = ({ children, tone = 'blue' }) => (
  <span className="relative inline-block whitespace-nowrap">
    <motion.span
      aria-hidden
      className="absolute inset-x-[-.08em] bottom-[.04em] top-[.56em] -z-0 origin-left rounded-[.12em]"
      style={{ background: tone === 'blue' ? 'linear-gradient(90deg,#dbe8ff,#c7dbff)' : 'rgba(255,255,255,.14)' }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
    />
    <span className={`relative ${tone === 'blue' ? 'text-[#1268e8]' : ''}`}>{children}</span>
  </span>
);

export const Eyebrow: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <span className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[13px] font-medium ${dark ? 'border-white/15 bg-white/[.06] text-white/80' : 'border-[#0a1230]/10 bg-white text-[#3a4361] shadow-[0_2px_10px_-6px_rgba(10,18,48,.25)]'}`}>
    <span className="h-1.5 w-1.5 rounded-full bg-[#1268e8]" />
    {children}
  </span>
);

export const H2: React.FC<{ children: React.ReactNode; className?: string; dark?: boolean }> = ({ children, className = '', dark }) => (
  <h2 className={`font-display text-[clamp(2.3rem,4.6vw,3.9rem)] font-semibold leading-[1.02] tracking-[-.045em] ${dark ? 'text-white' : 'text-[#0a1230]'} ${className}`}>{children}</h2>
);

export const SectionIntro: React.FC<{ eyebrow: string; title: React.ReactNode; text?: string; dark?: boolean; center?: boolean }> = ({ eyebrow, title, text, dark, center = true }) => (
  <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
    <Reveal><Eyebrow dark={dark}>{eyebrow}</Eyebrow></Reveal>
    <Reveal d={0.05}><H2 dark={dark} className="mt-5">{title}</H2></Reveal>
    {text && <Reveal d={0.1}><p className={`mt-5 text-[17px] leading-7 ${center ? 'mx-auto max-w-xl' : 'max-w-lg'} ${dark ? 'text-white/60' : 'text-[#5a6480]'}`}>{text}</p></Reveal>}
  </div>
);

/* ─────────── buttons ─────────── */
export const PrimaryBtn: React.FC<{ onClick?: () => void; children: React.ReactNode; light?: boolean; type?: 'submit' | 'button'; full?: boolean }> = ({ onClick, children, light, type = 'button', full }) => (
  <button
    type={type}
    onClick={onClick}
    className={`group relative inline-flex items-center justify-between gap-4 overflow-hidden rounded-full py-2 pl-6 pr-2 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#1268e8]/30 cursor-pointer ${full ? 'w-full' : ''} ${
      light
        ? 'bg-white text-[#0a1230] shadow-[0_10px_30px_-10px_rgba(255,255,255,.5)] hover:shadow-[0_16px_40px_-10px_rgba(255,255,255,.55)]'
        : 'bg-gradient-to-b from-[#1c2346] to-[#0a1230] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.16),0_12px_28px_-10px_rgba(10,18,48,.65)] ring-1 ring-[#0a1230] hover:shadow-[inset_0_1px_0_rgba(255,255,255,.16),0_18px_36px_-12px_rgba(18,104,232,.55)]'
    }`}
  >
    <span aria-hidden className={`pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 blur-md transition-all duration-700 group-hover:left-[130%] ${light ? 'bg-[#1268e8]/10' : 'bg-white/15'}`} />
    <span className="relative">{children}</span>
    <span className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 group-hover:translate-x-0.5 ${light ? 'bg-[#0a1230] text-white' : 'bg-white text-[#0a1230] group-hover:bg-[#1268e8] group-hover:text-white'}`}>
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
    </span>
  </button>
);

export const GhostBtn: React.FC<{ onClick?: () => void; children: React.ReactNode; icon?: React.ElementType; dark?: boolean }> = ({ onClick, children, icon: Icon, dark }) => (
  <button
    onClick={onClick}
    className={`group inline-flex items-center gap-3 rounded-full py-2 pl-2 pr-6 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[.98] cursor-pointer ${
      dark ? 'bg-white/[.07] text-white ring-1 ring-white/15 hover:bg-white/[.12]' : 'bg-white text-[#0a1230] shadow-[0_8px_22px_-12px_rgba(10,18,48,.35)] ring-1 ring-[#0a1230]/10 hover:ring-[#0a1230]/25'
    } ${Icon ? '' : 'pl-6'}`}
  >
    {Icon && (
      <span className={`grid h-9 w-9 place-items-center rounded-full transition-colors duration-300 ${dark ? 'bg-white/10 group-hover:bg-white group-hover:text-[#0a1230]' : 'bg-[#eef2ff] text-[#1268e8] group-hover:bg-[#1268e8] group-hover:text-white'}`}>
        <Icon className="h-4 w-4" />
      </span>
    )}
    {children}
  </button>
);

export const TextLink: React.FC<{ onClick?: () => void; children: React.ReactNode; dark?: boolean }> = ({ onClick, children, dark }) => (
  <button onClick={onClick} className={`group inline-flex items-center gap-1.5 text-[15px] font-semibold cursor-pointer ${dark ? 'text-white' : 'text-[#1268e8]'}`}>
    <span className="bg-[length:0%_1.5px] bg-[linear-gradient(currentColor,currentColor)] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1.5px]">{children}</span>
    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
  </button>
);

/* ─────────── surfaces ─────────── */
/** card that lights up with a soft spotlight following the cursor */
export const SpotCard: React.FC<{ children: React.ReactNode; className?: string; dark?: boolean; onClick?: () => void }> = ({ children, className = '', dark, onClick }) => {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty('--x', `${e.clientX - r.left}px`);
    ref.current!.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={move}
      onClick={onClick}
      className={`group/spot relative overflow-hidden rounded-[22px] transition-all duration-300 hover:-translate-y-1 ${onClick ? 'cursor-pointer' : ''} ${
        dark ? 'bg-[#121733] ring-1 ring-white/10 hover:ring-white/20' : 'bg-white ring-1 ring-[#0a1230]/[.07] shadow-[0_1px_2px_rgba(10,18,48,.04),0_14px_34px_-18px_rgba(10,18,48,.18)] hover:shadow-[0_1px_2px_rgba(10,18,48,.04),0_24px_50px_-20px_rgba(18,104,232,.28)] hover:ring-[#1268e8]/25'
      } ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background: `radial-gradient(420px circle at var(--x) var(--y), ${dark ? 'rgba(99,130,255,.16)' : 'rgba(18,104,232,.07)'}, transparent 60%)` }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};

/** subtle grid + glow page background */
export const GridGlow: React.FC<{ dark?: boolean }> = ({ dark }) => (
  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
    <div
      className="absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]"
      style={{
        backgroundImage: `linear-gradient(${dark ? 'rgba(255,255,255,.06)' : 'rgba(10,18,48,.055)'} 1px,transparent 1px),linear-gradient(90deg,${dark ? 'rgba(255,255,255,.06)' : 'rgba(10,18,48,.055)'} 1px,transparent 1px)`,
        backgroundSize: '64px 64px',
      }}
    />
    <div className="absolute left-1/2 top-[-260px] h-[620px] w-[1100px] -translate-x-1/2 rounded-full opacity-60 blur-[110px]" style={{ background: dark ? 'radial-gradient(closest-side,#1268e8,transparent)' : 'radial-gradient(closest-side,#c7d4ff,transparent)' }} />
  </div>
);

