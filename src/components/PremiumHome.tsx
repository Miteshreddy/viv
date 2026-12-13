import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, Inbox, Plus, ShieldCheck, X } from 'lucide-react';
import type { ActiveRoute } from './HeaderNav';
import { DOMAIN_PILLARS, EIGHT_SCORING_PARAMETERS, FAQ_ITEMS, SIMULATION_SUITES } from '../data/vivokiData';
import { VivokiLogo } from './VivokiBrand';
import { PremiumHero } from './PremiumHero';

interface PremiumHomeProps {
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onOpenDemo: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

const NAVY = '#0a1230';
const BLUE = '#1268e8';
const SOFT = '#8fb4ff';
const EASE = [0.2, 0.8, 0.2, 1] as const;

/* ───────────────────────── small pieces ───────────────────────── */

const Up: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.7, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

const Count: React.FC<{ to: number; suffix?: string; prefix?: string }> = ({ to, suffix = '', prefix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{prefix}{n}{suffix}</span>;
};

/** Hand-drawn underline that draws itself in on scroll. */
const Box: React.FC<{ children: React.ReactNode; color?: string; className?: string }> = ({ children, color = BLUE, className = '' }) => (
  <span className={`relative inline-block whitespace-nowrap ${className}`}>
    <span className="relative">{children}</span>
    <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-[.12em] left-0 h-[.22em] w-full overflow-visible">
      <motion.path d="M2 9 C 40 3, 90 2, 130 5 S 185 10, 198 4" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.3, ease: EASE }} />
    </svg>
  </span>
);


const NavyBtn: React.FC<{ children: React.ReactNode; onClick: () => void; light?: boolean; className?: string }> = ({ children, onClick, light, className = '' }) => (
  <button
    onClick={onClick}
    className={`group relative inline-flex items-center gap-4 overflow-hidden rounded-full py-2.5 pl-7 pr-2.5 text-[15px] font-bold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2b7bff]/40 cursor-pointer ${
      light
        ? 'bg-white text-[#0a1230] shadow-[0_12px_30px_-12px_rgba(0,0,0,.6)] hover:shadow-[0_18px_40px_-12px_rgba(220,255,80,.45)]'
        : 'bg-gradient-to-b from-[#1a2350] to-[#0a1230] text-white shadow-[0_1px_0_rgba(255,255,255,.18)_inset,0_12px_28px_-10px_rgba(10,18,48,.6)] ring-1 ring-[#0a1230] hover:shadow-[0_1px_0_rgba(255,255,255,.18)_inset,0_18px_36px_-12px_rgba(10,18,48,.7)]'
    } ${className}`}
  >
    <span aria-hidden className={`pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 blur-md transition-all duration-700 group-hover:left-[120%] ${light ? 'bg-[#0a1230]/10' : 'bg-white/10'}`} />
    <span className="relative">{children}</span>
    <span className={`relative grid h-10 w-10 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1 ${light ? 'bg-[#0a1230] text-white' : 'bg-white text-[#0a1230]'}`}>
      <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-45" />
    </span>
  </button>
);

const Tag: React.FC<{ children: React.ReactNode; dark?: boolean }> = ({ children, dark }) => (
  <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12px] font-semibold ${dark ? 'border border-white/15 bg-white/5 text-white/70' : 'border border-[#0a1230]/10 bg-white text-[#33415c]'}`}>
    <span className="h-1.5 w-1.5 rounded-full" style={{ background: dark ? SOFT : BLUE }} />
    {children}
  </span>
);

/* ───────────────────────── 1 · the statement ───────────────────────── */

const Statement: React.FC = () => {
  const stats = [
    { n: 72, s: '%', t: 'of leaders say AI skills are now essential', src: 'Microsoft & LinkedIn' },
    { n: 60, s: '%', t: 'of workers feel unprepared to use it', src: 'Salesforce' },
    { n: 35, s: '%', t: 'get any real AI training at work', src: 'IBM IBV' },
    { n: 2, s: 'x', t: 'more output from teams that are trained', src: 'Harvard / BCG' },
  ];
  return (
    <section className="relative overflow-hidden bg-white px-5 pb-24 pt-28 sm:px-10 sm:pb-32 sm:pt-40">
      <div className="relative mx-auto max-w-[1180px] text-center">
        <Up><Tag>Why this matters right now</Tag></Up>
        <Up delay={0.05}>
          <h2 className="mt-8 font-display text-[clamp(2.3rem,5.4vw,5rem)] font-semibold leading-[1.02] tracking-[-.045em] text-[#0a1230]">
            Every team now uses AI. <span className="font-serif font-normal italic tracking-[-.01em] text-[#1268e8]">Almost no one</span> can prove they use it <Box>well.</Box>
          </h2>
        </Up>
        <Up delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-[#4a5875]">
            Licences got bought. Courses got clicked. But when someone pastes client data into a chatbot, nobody saw it coming. Vivoki shows you who’s ready before that happens.
          </p>
        </Up>
      </div>

      <div className="relative mx-auto mt-20 grid max-w-[1300px] grid-cols-2 border-y border-[#0a1230]/10 lg:grid-cols-4">
        {stats.map((x, i) => (
          <motion.div
            key={x.t}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: EASE }}
            className={`group relative min-w-0 px-4 py-10 sm:px-8 ${i % 2 ? 'border-l' : ''} ${i === 2 ? 'lg:border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} border-[#0a1230]/10`}
          >
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#1268e8] transition-transform duration-500 group-hover:scale-x-100" />
            <div className="font-display text-[clamp(3rem,6vw,5.5rem)] font-semibold leading-none tracking-[-.06em] text-[#0a1230] transition-colors duration-300 group-hover:text-[#1268e8]">
              <Count to={x.n} suffix={x.s} />
            </div>
            <p className="mt-4 max-w-[15rem] text-[15px] font-semibold leading-6 text-[#0a1230]">{x.t}</p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[#8a96ab]">{x.src}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

/* ───────────────────────── 2 · three myths (dark hover rows) ───────────────────────── */

const Myths: React.FC = () => {
  const rows = [
    { a: 'Knowing', b: 'Doing', c: '#5b8cff', t: 'Someone can define “LLM” perfectly and still paste a client’s private data into a public chatbot.' },
    { a: 'Training', b: 'Skill', c: SOFT, t: 'Four hours of videos proves someone sat there. It doesn’t prove they’ll make the right call under a deadline.' },
    { a: 'A score', b: 'Insight', c: '#8fb4ff', t: 'A number with no reason behind it can’t tell a manager what to fix next. Ours always comes with the why.' },
  ];
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section className="relative overflow-hidden bg-[#0a1230] px-5 py-24 text-white sm:px-10 sm:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
      <div className="relative mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Up>
            <Tag dark>The three myths</Tag>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-[.98] tracking-[-.05em]">
              What most companies <span className="font-serif font-normal italic tracking-[-.01em] text-[#8fb4ff]">get wrong.</span>
            </h2>
          </Up>
          <Up delay={0.1}><p className="max-w-sm text-[15px] leading-7 text-white/55">Hover or tap a line. Each one is a mistake we see in almost every company we talk to.</p></Up>
        </div>

        <div className="mt-16 border-t border-white/10" onMouseLeave={() => setHover(null)}>
          {rows.map((r, i) => {
            const on = hover === i;
            return (
              <div key={r.a} onMouseEnter={() => setHover(i)} onClick={() => setHover(on ? null : i)} className="group relative cursor-pointer border-b border-white/10 py-8 sm:py-10">
                <motion.div
                  aria-hidden
                  animate={{ opacity: on ? 0.55 : 0, scale: on ? 1 : 0.8 }}
                  transition={{ duration: 0.45 }}
                  className="pointer-events-none absolute left-[18%] top-1/2 h-40 w-[55%] -translate-y-1/2 rounded-full blur-[80px]"
                  style={{ background: r.c }}
                />
                <div className="relative grid items-center gap-4 md:grid-cols-[80px_1fr_minmax(0,380px)]">
                  <span className="font-mono text-xs text-white/35">0{i + 1}</span>
                  <div className={`flex flex-wrap items-baseline gap-x-5 font-display text-[clamp(2.6rem,7.5vw,7rem)] font-semibold leading-[.95] tracking-[-.06em] transition-all duration-500 ${hover !== null && !on ? 'text-white/20' : 'text-white'}`}>
                    <span>{r.a}</span>
                    <motion.span animate={{ rotate: on ? 180 : 0 }} transition={{ duration: 0.5, ease: EASE }} className="inline-block font-serif text-[.8em] font-normal" style={{ color: r.c }}>≠</motion.span>
                    <span className="font-serif font-normal italic tracking-[-.02em]">{r.b}</span>
                  </div>
                  <motion.p animate={{ opacity: on ? 1 : 0.45, x: on ? 0 : 8 }} className="text-[15px] leading-7 text-white/80">{r.t}</motion.p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ───────────────────────── 3 · domains (isometric product panels) ───────────────────────── */

const Domains: React.FC<{ onNavigate: PremiumHomeProps['onNavigate'] }> = ({ onNavigate }) => {
  const [active, setActive] = useState(0);
  const d = DOMAIN_PILLARS[active];
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [22, 14]), { stiffness: 120, damping: 18 });
  const rz = useSpring(useTransform(mx, [-0.5, 0.5], [-8, -2]), { stiffness: 120, damping: 18 });
  const colors = ['#9cc2ff', '#5b8cff', '#5b8cff', '#38c3ff'];

  return (
    <section id="domains" className="relative overflow-hidden bg-[#070b19] px-5 py-24 text-white sm:px-10 sm:py-36">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#1268e8]/20 blur-[140px]" />
      <div className="relative mx-auto max-w-[1400px]">
        <Up className="text-center">
          <Tag dark>What we measure</Tag>
          <h2 className="mx-auto mt-6 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.6rem)] font-medium leading-[1] tracking-[-.045em]">
            Four skills that decide whether AI <span className="font-serif italic font-normal text-[#8fb4ff]">helps or hurts.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-7 text-white/50">Pick one. You’ll see exactly what we check, using decisions people really make at work.</p>
        </Up>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
          <div className="min-w-0 space-y-1">
            {DOMAIN_PILLARS.map((p, i) => {
              const on = i === active;
              return (
                <button key={p.id} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} className="group relative block w-full cursor-pointer rounded-2xl px-5 py-5 text-left transition-colors">
                  {on && <motion.span layoutId="dom-bg" className="absolute inset-0 rounded-2xl border border-white/10 bg-white/[.06]" transition={{ duration: 0.4, ease: EASE }} />}
                  <div className="relative flex items-center gap-5">
                    <span className="font-mono text-[11px]" style={{ color: on ? colors[i] : 'rgba(255,255,255,.3)' }}>{p.code}</span>
                    <span className={`font-display text-2xl font-medium tracking-[-.03em] transition-colors sm:text-[28px] ${on ? 'text-white' : 'text-white/40 group-hover:text-white/75'}`}>{p.title}</span>
                    <ArrowUpRight className={`ml-auto h-5 w-5 transition-all ${on ? 'text-white' : 'text-white/0 group-hover:text-white/40'}`} />
                  </div>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="relative overflow-hidden pl-[52px] pr-4 text-sm leading-6 text-white/55">
                        <span className="block pt-3">{p.summary}</span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
            <button onClick={() => onNavigate('assessment', 'a-score')} className="group ml-5 mt-6 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#8fb4ff]">
              See how each one is scored <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
          </div>

          <div
            className="relative min-w-0 h-[440px] sm:h-[560px] [perspective:1800px]"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              mx.set((e.clientX - r.left) / r.width - 0.5);
              my.set((e.clientY - r.top) / r.height - 0.5);
            }}
            onMouseLeave={() => { mx.set(0); my.set(0); }}
          >
            <motion.div style={{ rotateX: rx, rotateZ: rz }} className="absolute left-1/2 top-1/2 w-[min(560px,92%)] -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d]">
              {/* back plate */}
              <div className="absolute inset-0 translate-x-6 translate-y-6 rounded-[22px] border border-white/10 bg-[#121a33] shadow-[0_60px_80px_-20px_rgba(0,0,0,.8)] [transform:translateZ(-70px)]" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0, z: 60 }}
                  animate={{ opacity: 1, z: 0 }}
                  exit={{ opacity: 0, z: -40 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="relative rounded-[22px] border border-white/15 bg-gradient-to-br from-[#1c2645] to-[#0f1630] p-5 shadow-[0_40px_80px_-20px_rgba(0,0,0,.7),inset_0_1px_0_rgba(255,255,255,.12)] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[9px] uppercase tracking-[.2em] text-white/40">Domain {d.code} · live score</p>
                      <p className="mt-1.5 text-lg font-semibold">{d.title}</p>
                    </div>
                    <div className="relative grid h-16 w-16 place-items-center rounded-full" style={{ background: `conic-gradient(${colors[active]} ${d.score}%, rgba(255,255,255,.08) 0)` }}>
                      <div className="absolute inset-[5px] rounded-full bg-[#141c38]" />
                      <span className="relative text-lg font-bold">{d.score}</span>
                    </div>
                  </div>
                  <div className="mt-6 space-y-3">
                    {d.capabilities.map((c, i) => {
                      const v = Math.max(48, d.score - 14 + ((i * 17) % 26));
                      return (
                        <div key={c} className="rounded-xl border border-white/[.07] bg-white/[.03] p-3">
                          <div className="flex items-center justify-between gap-4 text-[12px]">
                            <span className="truncate text-white/75">{c}</span>
                            <span className="font-mono text-white/50">{v}</span>
                          </div>
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[.06]">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${v}%` }} transition={{ duration: 0.9, delay: 0.1 + i * 0.08, ease: EASE }} className="h-full rounded-full" style={{ background: colors[active] }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>
              {/* floating outcome chip */}
              <div className="absolute -right-4 -top-10 rounded-2xl border border-white/15 bg-[#8fb4ff] px-4 py-3 text-[#0a1230] shadow-[0_30px_50px_-10px_rgba(0,0,0,.6)] [transform:translateZ(90px)] sm:-right-10">
                <p className="font-mono text-[9px] uppercase tracking-widest opacity-60">Outcome</p>
                <p className="mt-1 max-w-[200px] text-[13px] font-bold leading-5">{d.outcomes[0]}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────────────────────── 4 · simulation (colour-block bento) ───────────────────────── */

const Simulation: React.FC<{ onNavigate: PremiumHomeProps['onNavigate'] }> = ({ onNavigate }) => {
  const sim = SIMULATION_SUITES[0].roles[0].interactiveSample;
  const [pick, setPick] = useState<number | null>(null);
  const chosen = pick !== null ? sim.choices[pick] : null;
  const roles = ['HR', 'Finance', 'Engineering', 'Sales', 'Marketing', 'Security', 'Legal', 'Ops'];

  return (
    <section id="how-it-works" className="bg-[#f4f7fb] px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <Up>
            <Tag>How the test works</Tag>
            <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.6rem,6vw,5.6rem)] font-semibold leading-[.95] tracking-[-.055em] text-[#0a1230]">
              Don’t tell us. <span className="font-serif font-normal italic tracking-[-.01em]">Show</span> <Box>us.</Box>
            </h2>
          </Up>
          <Up delay={0.1}><p className="max-w-sm text-[15px] leading-7 text-[#4a5875]">No trivia. You get the messy emails, deadlines and shortcuts people actually face. Try the one below.</p></Up>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-12">
          {/* big pink card with live simulation */}
          <Up className="min-w-0 lg:col-span-7 lg:row-span-2">
            <div className="relative h-full overflow-hidden rounded-[32px] bg-[#eaf2ff] p-5 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[13px] font-bold text-[#1268e8]">Try it now · 1 of 75+ real scenarios</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-.04em] text-[#0a1230] sm:text-4xl">A real Tuesday, not a quiz.</h3>
                </div>
                <button onClick={() => onNavigate('simulations')} aria-label="Open simulations" className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-full bg-[#0a1230] text-white transition hover:rotate-45 hover:scale-110">
                  <ArrowUpRight className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-7 overflow-hidden rounded-[22px] bg-white shadow-[0_30px_60px_-30px_rgba(18,104,232,.5)]">
                <div className="flex items-center gap-3 border-b border-[#eef0f4] px-5 py-4">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#0a1230] text-white"><Inbox className="h-4 w-4" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-bold text-[#0a1230]">{sim.title}</p>
                    <p className="truncate font-mono text-[10px] text-[#8a96ab]">{sim.sender}</p>
                  </div>
                  <span className="shrink-0 animate-pulse rounded-full bg-[#ffece5] px-3 py-1 text-[10px] font-black text-[#c2410c]">DUE 4 PM</span>
                </div>
                <div className="p-5">
                  <p className="text-[15px] font-semibold leading-6 text-[#0a1230]">The AI screener just rejected 14 candidates because they had career gaps. Your manager wants the shortlist by 4 PM. What do you do?</p>
                  <div className="mt-4 space-y-2">
                    {sim.choices.map((c, i) => {
                      const on = pick === i;
                      return (
                        <button key={c.id} onClick={() => setPick(i)} className={`flex w-full cursor-pointer items-start gap-3 rounded-2xl border p-3.5 text-left text-[13px] leading-5 transition-all duration-300 ${on ? (c.isOptimal ? 'border-[#1f9d6e] bg-[#eafaf3]' : 'border-[#f08a5d] bg-[#fff3ec]') : 'border-[#e4e8ef] hover:-translate-y-0.5 hover:border-[#0a1230] hover:shadow-[0_10px_20px_-14px_rgba(10,18,48,.5)]'}`}>
                          <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] font-bold ${on ? (c.isOptimal ? 'border-[#1f9d6e] bg-[#1f9d6e] text-white' : 'border-[#f08a5d] bg-[#f08a5d] text-white') : 'border-[#c6cdd9] text-[#8a96ab]'}`}>
                            {on ? (c.isOptimal ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />) : String.fromCharCode(65 + i)}
                          </span>
                          <span className="text-[#33415c]">{c.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <AnimatePresence mode="wait">
                    {chosen && (
                      <motion.div key={chosen.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`mt-3 flex items-start gap-3 rounded-2xl p-4 text-[13px] leading-5 ${chosen.isOptimal ? 'bg-[#0a1230] text-white' : 'bg-[#fff1e6] text-[#7d3d1c]'}`}>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${chosen.isOptimal ? 'bg-[#8fb4ff] text-[#0a1230]' : 'bg-[#f08a5d] text-white'}`}>{chosen.scoreDelta > 0 ? '+' : ''}{chosen.scoreDelta}</span>
                        <span><b>{chosen.isOptimal ? 'Great call. ' : 'Risky. '}</b>{chosen.impact}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Up>

          {/* roles card */}
          <Up delay={0.08} className="min-w-0 lg:col-span-5">
            <div className="group relative h-full overflow-hidden rounded-[32px] border border-[#0a1230]/10 bg-white p-7 sm:p-9">
              <p className="text-[13px] font-bold text-[#1268e8]">Built for your job</p>
              <h3 className="mt-2 max-w-sm font-display text-3xl font-semibold leading-[1.05] tracking-[-.04em] text-[#0a1230]">Scenarios for the role you actually do.</h3>
              <div className="relative mt-7 flex flex-wrap gap-2">
                {roles.map((r, i) => (
                  <span key={r} className="rounded-full border border-[#0a1230]/10 bg-[#f4f7fb] px-4 py-2 text-[13px] font-semibold text-[#0a1230] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0a1230] hover:bg-[#0a1230] hover:text-white" style={{ transitionDelay: `${i * 15}ms` }}>{r}</span>
                ))}
              </div>
            </div>
          </Up>

          {/* navy card */}
          <Up delay={0.14} className="min-w-0 lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-[32px] bg-[#0a1230] p-7 text-white sm:p-9">
              <p className="text-[13px] font-bold text-[#8fb4ff]">Spoken or typed</p>
              <h3 className="mt-2 max-w-sm font-display text-3xl font-semibold leading-[1.05] tracking-[-.04em]">Explain your thinking out loud. We score the reasoning.</h3>
              <div className="mt-7 flex h-14 items-center gap-[3px]">
                {Array.from({ length: 48 }).map((_, i) => (
                  <motion.span
                    key={i}
                    className="w-full rounded-full bg-[#8fb4ff]"
                    animate={{ height: [`${18 + ((i * 37) % 60)}%`, `${30 + ((i * 53) % 70)}%`, `${18 + ((i * 37) % 60)}%`] }}
                    transition={{ duration: 1.4 + (i % 5) * 0.2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ opacity: 0.35 + ((i * 7) % 10) / 15 }}
                  />
                ))}
              </div>
            </div>
          </Up>
        </div>
      </div>
    </section>
  );
};

/* ───────────────────────── 5 · scoring (annotated answer) ───────────────────────── */

const ANSWER: { t: string; s: number | null }[] = [
  { t: 'I’d pause the shortlist and ', s: null },
  { t: 'pull all 14 rejected profiles to review them by hand', s: 3 },
  { t: '. ', s: null },
  { t: 'A career gap says nothing about someone’s ability', s: 0 },
  { t: ' — ', s: null },
  { t: 'filtering on it is a fairness problem', s: 5 },
  { t: ' and ', s: null },
  { t: 'a legal risk for us', s: 4 },
  { t: '. ', s: null },
  { t: 'The screener logs show the rule fired on “gap > 12 months”', s: 1 },
  { t: ', so ', s: null },
  { t: 'this will keep happening on every role until the vendor fixes it', s: 2 },
  { t: '. ', s: null },
  { t: 'I’ll tell the manager we’re two hours late and why', s: 6 },
  { t: ', ', s: null },
  { t: 'and log a ticket so it’s fixed for good', s: 7 },
  { t: '.', s: null },
];

const Scoring: React.FC = () => {
  const [active, setActive] = useState(3);
  const lens = EIGHT_SCORING_PARAMETERS[active];
  return (
    <section className="relative overflow-hidden bg-white px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-[1400px]">
        <Up className="max-w-3xl">
          <Tag>How we score</Tag>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1] tracking-[-.05em] text-[#0a1230]">
            One answer. <span className="font-serif font-normal italic tracking-[-.01em] text-[#1268e8]">Eight things</span> we look for.
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-7 text-[#4a5875]">Click a number. We’ll highlight the exact words in a real answer that earned the points. No black box.</p>
        </Up>

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
          <div className="min-w-0 border-t border-[#0a1230]/10">
            {EIGHT_SCORING_PARAMETERS.map((p, i) => {
              const on = i === active;
              return (
                <button key={p.name} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} className="group block w-full cursor-pointer border-b border-[#0a1230]/10 py-4 text-left">
                  <div className="flex items-center gap-5">
                    <span className={`font-mono text-[12px] transition-colors ${on ? 'text-[#1268e8]' : 'text-[#a3adbf]'}`}>{String(i + 1).padStart(2, '0')}</span>
                    <span className={`font-display text-xl font-semibold tracking-[-.03em] transition-all duration-300 sm:text-2xl ${on ? 'translate-x-1 text-[#0a1230]' : 'text-[#a3adbf] group-hover:text-[#4a5875]'}`}>{p.name}</span>
                    <span className={`ml-auto grid h-8 w-8 place-items-center rounded-full transition-all duration-300 ${on ? 'rotate-45 bg-[#0a1230] text-white' : 'bg-[#f0f2f6] text-[#4a5875]'}`}><Plus className="h-4 w-4" /></span>
                  </div>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pl-[46px]">
                        <p className="pt-2 text-sm leading-6 text-[#4a5875]">{p.description}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-[32px] bg-[#0a1230] p-6 text-white sm:p-10">
              <div className="relative flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#dbe8ff] font-display text-sm font-bold text-[#0a1230]">PR</span>
                <div>
                  <p className="text-sm font-semibold">Priya, HR Partner</p>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">Answer to: The Career Gap Filter</p>
                </div>
              </div>
              <p className="relative mt-7 text-[19px] leading-[1.75] text-white/40 sm:text-[22px]">
                {ANSWER.map((seg, i) =>
                  seg.s === null ? (
                    <span key={i}>{seg.t}</span>
                  ) : (
                    <span
                      key={i}
                      onMouseEnter={() => setActive(seg.s as number)}
                      className={`cursor-pointer rounded-[6px] px-0.5 transition-all duration-300 [box-decoration-break:clone] ${seg.s === active ? 'bg-[#8fb4ff] text-[#0a1230]' : 'text-white/85 hover:text-white'}`}
                    >
                      {seg.t}
                    </span>
                  )
                )}
              </p>
              <div className="relative mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-white/40">{lens.name}</p>
                  <p className="font-display text-5xl font-semibold tracking-[-.05em]"><AnimatePresence mode="wait"><motion.span key={lens.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="inline-block">{lens.score}</motion.span></AnimatePresence><span className="text-xl text-white/30">/100</span></p>
                </div>
                <div className="h-2 min-w-[140px] flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div animate={{ width: `${lens.score}%` }} transition={{ duration: 0.6, ease: EASE }} className="h-full rounded-full bg-[#8fb4ff]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────────────────────── 6 · grain band ───────────────────────── */

const GrainBand: React.FC = () => (
  <section className="bg-white px-3 sm:px-6">
    <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] sm:rounded-[38px]">
      <motion.img initial={{ scale: 1.12 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: EASE }} src="/images/capability-landscape.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1230]/85 via-[#0a1230]/55 to-transparent" />
      <Up className="relative max-w-3xl px-7 py-24 text-white sm:px-16 sm:py-36">
        <p className="font-display text-[clamp(2.2rem,5vw,4.4rem)] font-semibold leading-[1] tracking-[-.05em]">
          Not another course. <span className="font-serif font-normal italic tracking-[-.01em] text-[#bcd4ff]">Proof.</span>
        </p>
        <p className="mt-6 max-w-lg text-[17px] leading-8 text-white/75">A clear, checkable answer to one question: can this person use AI safely and well in their job?</p>
      </Up>
    </div>
  </section>
);

/* ───────────────────────── 7 · teams (tilted dashboard) ───────────────────────── */

const Teams: React.FC<{ onNavigate: PremiumHomeProps['onNavigate']; onOpenDemo: () => void }> = ({ onNavigate, onOpenDemo }) => {
  const teams = [
    { n: 'Engineering', v: [92, 88, 79, 85] },
    { n: 'People & Legal', v: [81, 74, 90, 77] },
    { n: 'Revenue', v: [70, 66, 58, 74] },
    { n: 'Finance', v: [86, 83, 77, 89] },
    { n: 'Marketing', v: [76, 69, 62, 80] },
  ];
  const tone = (v: number) => (v >= 85 ? '#1268e8' : v >= 75 ? '#6f9cff' : v >= 65 ? '#c9d8ff' : '#ffd7c2');
  return (
    <section id="teams" className="overflow-hidden bg-white px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]">
        <Up className="min-w-0">
          <Tag>For teams & companies</Tag>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1] tracking-[-.05em] text-[#0a1230]">
            See the gaps. <span className="font-serif font-normal italic tracking-[-.01em]">Fix the</span> <Box>right ones.</Box>
          </h2>
          <p className="mt-6 max-w-lg text-[17px] leading-8 text-[#4a5875]">One dashboard shows which teams are ready, which aren’t, and the exact skill to train next. No guessing where the budget goes.</p>
          <ul className="mt-8 space-y-3">
            {['Benchmarks by team and role', 'Training assigned only where it’s needed', 'Works with your LMS and single sign-on', 'Reports your auditors will actually accept'].map((t) => (
              <li key={t} className="flex items-center gap-3 text-[15px] font-semibold text-[#0a1230]"><CheckCircle2 className="h-5 w-5 text-[#1268e8]" />{t}</li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <NavyBtn onClick={onOpenDemo}>Book a team demo</NavyBtn>
            <button onClick={() => onNavigate('org-hr')} className="cursor-pointer rounded-full border border-[#0a1230]/15 px-7 py-4 text-[15px] font-bold text-[#0a1230] transition hover:-translate-y-0.5 hover:border-[#0a1230]">Try the sandbox</button>
          </div>
        </Up>

        <Up delay={0.1} className="min-w-0 [perspective:1600px]">
          <div className="group relative transition-transform duration-700 ease-out [transform:rotateY(-14deg)_rotateX(8deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)] max-lg:[transform:none]">
            <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-[#8fb4ff]/50 via-[#dbe8ff]/40 to-[#8fb4ff]/50 blur-2xl" />
            <div className="relative overflow-hidden rounded-[28px] border border-[#0a1230]/10 bg-white p-5 shadow-[0_50px_100px_-40px_rgba(10,18,48,.55)] sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#8a96ab]">AI readiness · Q4</p>
                  <p className="mt-1 text-lg font-bold text-[#0a1230]">XYZ Technologies</p>
                </div>
                <span className="rounded-full bg-[#eafaf3] px-3 py-1 text-[11px] font-bold text-[#16815e]">▲ 12 pts this quarter</span>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[['94', 'people tested'], ['84.5', 'avg score'], ['83%', 'finished'], ['6', 'teams']].map(([a, b]) => (
                  <div key={b} className="rounded-2xl bg-[#f6f7fb] p-4 transition hover:-translate-y-1 hover:bg-[#eef3ff]">
                    <p className="font-display text-2xl font-semibold tracking-[-.04em] text-[#0a1230]">{a}</p>
                    <p className="mt-0.5 text-[11px] text-[#8a96ab]">{b}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 overflow-x-auto">
                <div className="min-w-[420px]">
                  <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] gap-1.5 pb-2 text-[10px] font-bold uppercase tracking-wider text-[#8a96ab]">
                    <span>Team</span>{DOMAIN_PILLARS.map((p) => <span key={p.id} className="truncate text-center">{p.shortTitle.split(' ')[0]}</span>)}
                  </div>
                  {teams.map((t) => (
                    <div key={t.n} className="grid grid-cols-[1.4fr_repeat(4,1fr)] items-center gap-1.5 py-[3px]">
                      <span className="truncate text-[13px] font-semibold text-[#0a1230]">{t.n}</span>
                      {t.v.map((v, j) => (
                        <span key={j} className="grid h-9 place-items-center rounded-lg text-[12px] font-bold transition hover:scale-110" style={{ background: tone(v), color: v >= 75 ? '#fff' : '#0a1230' }}>{v}</span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Up>
      </div>
    </section>
  );
};

/* ───────────────────────── 8 · pricing ───────────────────────── */

const Pricing: React.FC<{ onNavigate: PremiumHomeProps['onNavigate']; onOpenDemo: () => void; onOpenAuth: PremiumHomeProps['onOpenAuth'] }> = ({ onNavigate, onOpenDemo, onOpenAuth }) => {
  const plans = [
    { name: 'Free test', price: '$0', per: 'forever', line: 'Find out where you stand.', feats: ['Full 40-question test', 'Your score in all 4 skills', 'Feedback on every answer', 'Shareable certificate'], cta: 'Start free', act: () => onNavigate('assessment'), bg: 'bg-white', ink: 'text-[#0a1230]', border: 'border border-[#0a1230]/10' },
    { name: 'Your role track', price: '$9', per: 'per person', line: 'Practise the job you actually do.', feats: ['Everything in Free', 'All scenarios for your role', 'Hands-on practice sandboxes', 'Coaching on each answer'], cta: 'Unlock my track', act: () => onOpenAuth('signup'), bg: 'bg-[#0a1230]', ink: 'text-white', border: '', note: 'Students: $3', hot: true },
    { name: 'Teams', price: '$7', per: 'per person, from', line: 'Get your whole company ready.', feats: ['Team & role dashboards', 'Training only where needed', 'LMS, SSO & LTI 1.3', 'Audit-ready reports'], cta: 'Talk to us', act: onOpenDemo, bg: 'bg-[#eaf2ff]', ink: 'text-[#0a1230]', border: '' },
  ];
  return (
    <section id="pricing" className="bg-[#f4f7fb] px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-[1300px]">
        <Up className="text-center">
          <Tag>Pricing</Tag>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1] tracking-[-.05em] text-[#0a1230]">
            Start <Box>free.</Box> <span className="font-serif font-normal italic tracking-[-.01em]">Pay when it’s worth it.</span>
          </h2>
        </Up>
        <div className="mt-16 grid items-stretch gap-4 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Up key={p.name} delay={i * 0.08} className="min-w-0">
              <div className={`group relative flex h-full flex-col overflow-hidden rounded-[32px] p-8 transition-all duration-500 hover:-translate-y-2 ${p.bg} ${p.ink} ${p.border} ${p.hot ? 'shadow-[0_40px_80px_-30px_rgba(10,18,48,.7)] lg:-my-4 lg:py-12' : 'hover:shadow-[0_30px_60px_-30px_rgba(10,18,48,.35)]'}`}>
                <div className="relative flex items-center justify-between">
                  <p className="text-[15px] font-bold">{p.name}</p>
                  {p.hot && <span className="rounded-full bg-[#8fb4ff] px-3 py-1 text-[11px] font-black text-[#0a1230]">Most picked</span>}
                </div>
                <p className="relative mt-8 font-display text-7xl font-semibold tracking-[-.06em]">{p.price}</p>
                <p className={`relative mt-1 text-[13px] ${p.hot ? 'text-white/50' : 'text-[#6b7891]'}`}>{p.per}{p.note ? ` · ${p.note}` : ''}</p>
                <p className="relative mt-6 text-[17px] font-semibold">{p.line}</p>
                <ul className="relative mt-6 space-y-3">
                  {p.feats.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-[14px]">
                      <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${p.hot ? 'bg-[#8fb4ff] text-[#0a1230]' : 'bg-[#0a1230] text-white'}`}><Check className="h-3 w-3" strokeWidth={3} /></span>
                      <span className={p.hot ? 'text-white/85' : 'text-[#33415c]'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="relative mt-auto pt-10">
                  {p.hot ? (
                    <NavyBtn light onClick={p.act} className="w-full justify-between">{p.cta}</NavyBtn>
                  ) : (
                    <NavyBtn onClick={p.act} className="w-full justify-between">{p.cta}</NavyBtn>
                  )}
                </div>
              </div>
            </Up>
          ))}
        </div>
        <p className="mt-10 flex items-center justify-center gap-2 text-[13px] font-semibold text-[#4a5875]"><ShieldCheck className="h-4 w-4 text-[#1268e8]" />No credit card for the free test. Your answers are never used to train public AI.</p>
      </div>
    </section>
  );
};

/* ───────────────────────── 9 · FAQ as chat ───────────────────────── */

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-white px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1.3fr)]">
        <Up className="lg:sticky lg:top-28 lg:self-start">
          <Tag>FAQ</Tag>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[1] tracking-[-.05em] text-[#0a1230]">
            No fog. <span className="font-serif font-normal italic tracking-[-.01em] text-[#1268e8]">No fine print.</span>
          </h2>
          <p className="mt-6 max-w-sm text-[15px] leading-7 text-[#4a5875]">The questions people ask us most, answered plainly.</p>
        </Up>
        <div className="min-w-0 border-t border-[#0a1230]/10">
          {FAQ_ITEMS.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="group border-b border-[#0a1230]/10">
                <button onClick={() => setOpen(on ? null : i)} className="flex w-full cursor-pointer items-center gap-6 py-7 text-left">
                  <span className={`font-mono text-[12px] transition-colors ${on ? 'text-[#1268e8]' : 'text-[#a3adbf]'}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`flex-1 font-display text-xl font-semibold tracking-[-.03em] transition-all duration-300 sm:text-2xl ${on ? 'text-[#0a1230]' : 'text-[#4a5875] group-hover:translate-x-1 group-hover:text-[#0a1230]'}`}>{f.q}</span>
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-300 ${on ? 'rotate-45 bg-[#0a1230] text-white' : 'bg-[#f0f3f8] text-[#0a1230] group-hover:bg-[#0a1230] group-hover:text-white'}`}><Plus className="h-4 w-4" /></span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: EASE }} className="max-w-2xl overflow-hidden pl-[46px] text-[15px] leading-7 text-[#4a5875]">
                      <span className="block pb-7">{f.a}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ───────────────────────── 10 · CTA + footer ───────────────────────── */

export const SiteCloser: React.FC<{ onNavigate: PremiumHomeProps['onNavigate']; onOpenDemo: () => void }> = ({ onNavigate, onOpenDemo }) => {
  const cols: [string, [string, () => void][]][] = [
    ['Product', [['The test', () => onNavigate('assessment')], ['Simulations', () => onNavigate('simulations')], ['Learning', () => onNavigate('learn')], ['Verify a certificate', () => onNavigate('verify')]]],
    ['For teams', [['Team dashboard', () => onNavigate('organization')], ['HR sandbox', () => onNavigate('org-hr')], ['Setup guide', () => onNavigate('org-guide')], ['Book a demo', onOpenDemo]]],
    ['Trust', [['Fair testing', () => onNavigate('integrity')], ['Privacy', () => onNavigate('privacy')], ['Terms', () => onNavigate('terms')], ['Platform tour', () => onNavigate('platform')]]],
  ];
  return (
    <footer className="bg-white px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="relative overflow-hidden rounded-[32px] bg-[#0a1230] px-6 pb-10 pt-20 text-white sm:rounded-[44px] sm:px-14 sm:pt-28">
        <div className="relative mx-auto max-w-[1300px]">
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <h2 className="font-display text-[clamp(3rem,8vw,8rem)] font-semibold leading-[.9] tracking-[-.065em]">
              Find out <br className="max-sm:hidden" />who’s <span className="font-serif font-normal italic tracking-[-.02em] text-[#8fb4ff]">ready.</span>
            </h2>
            <div className="flex flex-col items-start gap-3">
              <NavyBtn light onClick={() => onNavigate('assessment')}>Take the free test</NavyBtn>
              <button onClick={onOpenDemo} className="cursor-pointer pl-2 text-[14px] font-semibold text-white/60 underline decoration-white/25 underline-offset-4 transition hover:text-white">or book a team demo</button>
            </div>
          </div>

          <div className="mt-24 grid grid-cols-2 gap-10 border-t border-white/10 pt-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
            <div className="col-span-2 lg:col-span-1">
              <VivokiLogo variant="dark" size="md" />
              <p className="mt-5 max-w-xs text-[13px] leading-6 text-white/45">Proof that your people can use AI well, safely and responsibly. By IWIL Ignite.</p>
            </div>
            {cols.map(([h, links]) => (
              <div key={h}>
                <p className="text-[12px] font-bold uppercase tracking-widest text-white/35">{h}</p>
                <ul className="mt-4 space-y-3">
                  {links.map(([l, fn]) => (
                    <li key={l}><button onClick={fn} className="group inline-flex cursor-pointer items-center gap-1 text-[15px] text-white/75 transition hover:text-white">{l}<ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" /></button></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-14 flex flex-col justify-between gap-2 text-[12px] text-white/35 sm:flex-row">
            <span>© 2026 IWIL Ignite · Vivoki</span>
            <span>Montreal · Canada · Worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* ───────────────────────── page ───────────────────────── */

export const PremiumHome: React.FC<PremiumHomeProps> = ({ onNavigate, onOpenDemo, onOpenAuth }) => (
  <div className="vk-home bg-white text-[#0a1230]" style={{ color: NAVY }}>
    <PremiumHero onNavigate={onNavigate} onOpenDemo={onOpenDemo} />
    <Statement />
    <Myths />
    <Domains onNavigate={onNavigate} />
    <Simulation onNavigate={onNavigate} />
    <Scoring />
    <GrainBand />
    <Teams onNavigate={onNavigate} onOpenDemo={onOpenDemo} />
    <Pricing onNavigate={onNavigate} onOpenDemo={onOpenDemo} onOpenAuth={onOpenAuth} />
    <FAQ />
    <SiteCloser onNavigate={onNavigate} onOpenDemo={onOpenDemo} />
  </div>
);
