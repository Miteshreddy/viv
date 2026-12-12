import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ClipboardX, Mic, Plus, ShieldCheck, X } from 'lucide-react';
import type { ActiveRoute } from './HeaderNav';
import { VivokiLogo } from './VivokiBrand';
import { DIAGNOSTIC_QUESTIONS, DOMAIN_PILLARS, EIGHT_SCORING_PARAMETERS, FAQ_ITEMS, WORKPLACE_STATS } from '../data/vivokiData';

interface Props {
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onOpenDemo: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

/* palette */
const INK = '#06081a';
const PAPER = '#efebe3';
const BLUE = '#2a5bff';
const CYAN = '#5fd4ff';
const HEAT = '#ff4f1f';
const EASE = [0.2, 0.75, 0.15, 1] as const;

const DOMAINS = [
  { name: 'AI Foundations', short: 'FND', note: 'How AI works & its limits', v: 82 },
  { name: 'Functional AI', short: 'FUN', note: 'Daily workplace tasks & prompts', v: 76 },
  { name: 'Compliance & Ethics', short: 'CMP', note: 'Copyright, bias & fair use rules', v: 74 },
  { name: 'Security & Risk', short: 'SEC', note: 'Protecting company data & privacy', v: 80 },
];

const Mono: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={`font-mono text-[10px] uppercase tracking-[.24em] ${className}`}>{children}</span>
);

const Rise: React.FC<{ children: React.ReactNode; className?: string; d?: number }> = ({ children, className, d = 0 }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay: d, ease: EASE }}>
    {children}
  </motion.div>
);

/* ═════════ 1 · HERO — the readiness dial ═════════ */
const Dial: React.FC = () => {
  const ticks = 120;
  const R = 230;
  return (
    <svg viewBox="-260 -260 520 520" className="h-full w-full">
      {Array.from({ length: ticks }).map((_, i) => {
        const a = (i / ticks) * Math.PI * 2 - Math.PI / 2;
        const on = i / ticks < 0.78;
        const long = i % 10 === 0;
        const r1 = R - (long ? 22 : 12);
        return (
          <motion.line key={i} x1={Math.cos(a) * r1} y1={Math.sin(a) * r1} x2={Math.cos(a) * R} y2={Math.sin(a) * R}
            stroke={on ? CYAN : 'rgba(255,255,255,.14)'} strokeWidth={long ? 2.2 : 1.2}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.008 }} />
        );
      })}
      {DOMAINS.map((d, i) => {
        const r = 170 - i * 30;
        const c = 2 * Math.PI * r;
        return (
          <g key={d.name}>
            <circle r={r} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="10" />
            <motion.circle r={r} fill="none" stroke={i === 2 ? HEAT : i % 2 ? BLUE : '#fff'} strokeWidth="10" strokeLinecap="butt"
              transform="rotate(-90)" strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c * (1 - d.v / 100) }}
              transition={{ duration: 1.8, delay: 0.6 + i * 0.15, ease: EASE }} />
            <text x={6} y={-r + 3.5} fill="rgba(255,255,255,.55)" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="1">{d.short} {d.v}</text>
          </g>
        );
      })}
    </svg>
  );
};

const Hero: React.FC<Props> = ({ onNavigate, onOpenDemo }) => (
  <section className="relative overflow-hidden px-5 pb-0 pt-28 text-white sm:px-10" style={{ background: INK }}>
    <div className="pointer-events-none absolute -right-40 top-20 h-[700px] w-[700px] rounded-full opacity-40 blur-[120px]" style={{ background: BLUE }} />
    <div className="relative mx-auto max-w-[1440px]">
      <div className="flex items-center justify-between border-b border-white/10 pb-4 text-white/40">
        <Mono>Vivoki — AI Skill Intelligence Platform</Mono>
        <Mono className="hidden md:inline">Report № VVK-2026 · Diagnostic Engine v2.4</Mono>
      </div>
      <div className="grid items-center gap-6 py-14 lg:grid-cols-[1.05fr_.95fr]">
        <div className="relative z-10">
          <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: EASE }}
            className="text-[clamp(3.4rem,8.6vw,9.5rem)] font-semibold leading-[.82] tracking-[-.08em]">
            Know<br />where you<br />
            <span className="font-serif font-normal italic tracking-[-.04em]" style={{ color: CYAN }}>actually</span> stand.
          </motion.h1>
          <p className="mt-10 max-w-md text-lg leading-8 text-white/55">
            Understand your AI readiness. Build real capability. Vivoki assesses practical AI judgment across real workplace scenarios — then hands you a personalized learning path.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button onClick={() => onNavigate('assessment')} className="group flex items-center gap-10 bg-white px-7 py-5 text-sm font-bold text-black transition hover:bg-[#5fd4ff] cursor-pointer">
              Take the Assessment <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1.5" />
            </button>
            <button onClick={onOpenDemo} className="border border-white/25 px-7 py-5 text-sm font-bold transition hover:border-white cursor-pointer">Request a Demo</button>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[620px]">
          <Dial />
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <Mono className="text-white/40">Readiness Index</Mono>
              <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1, duration: 0.8 }}
                className="text-[clamp(4rem,9vw,7.5rem)] font-semibold leading-none tracking-[-.08em]">78</motion.p>
              <Mono className="text-[#5fd4ff]">Proficient · Top 22%</Mono>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* ticker */}
    <div className="relative -mx-5 overflow-hidden border-y border-white/10 py-4 sm:-mx-10">
      <motion.div className="flex w-max gap-12 whitespace-nowrap" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}>
        {Array.from({ length: 2 }).flatMap((_, k) =>
          ['40 workplace questions', 'Speak or type', '~45 minutes', '8 scoring parameters', 'Locked answer key', 'Verified certificate', 'Free for individuals', '4 domains'].map((t) => (
            <span key={k + t} className="flex items-center gap-12 font-mono text-xs uppercase tracking-[.2em] text-white/60">{t}<span style={{ color: HEAT }}>✦</span></span>
          )),
        )}
      </motion.div>
    </div>
  </section>
);

/* ═════════ 2 · THE NEED — three inequalities ═════════ */
const Need: React.FC = () => {
  const rows = [
    ['Knowledge', 'Capability', 'Knowing what “LLM” or “RAG” stands for does not stop someone pasting client PII into a public prompt.', 'Understanding is the first step. Application is what matters.'],
    ['Training', 'Competency', 'Four hours of passive lectures proves seat time, not readiness under pressure.', 'Completion shows effort. Assessment shows capability.'],
    ['A Score', 'Insight', 'A single number doesn’t explain what someone can do, where they’re strong, or what to fix.', 'A number tells you where you are. Insight shows where to go.'],
  ];
  return (
    <section id="need" className="scroll-mt-20 px-5 py-28 sm:px-10 sm:py-40" style={{ background: PAPER, color: INK }}>
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <Mono className="text-black/45">§01 — The need</Mono>
          <p className="max-w-lg text-xl leading-8 text-black/65">
            AI is everywhere. <b className="text-black">Real capability is still unclear.</b> Usage alone doesn’t show whether people understand it, apply it well, and use it responsibly.
          </p>
        </div>
        <div className="mt-20">
          {rows.map(([a, b, body, rule], i) => (
            <div key={a} className="group grid items-center gap-6 border-t border-black/80 py-10 last:border-b lg:grid-cols-[1fr_auto_1fr_.8fr] lg:gap-10">
              <Rise><span className="block text-[clamp(3rem,7.5vw,7.5rem)] font-semibold leading-[.85] tracking-[-.075em] text-transparent [-webkit-text-stroke:1.5px_#06081a]">{a}</span></Rise>
              <Rise d={0.1} className="relative grid h-20 w-20 place-items-center">
                <span className="text-6xl font-light">=</span>
                <motion.span className="absolute h-[3px] w-24 origin-center" style={{ background: HEAT, rotate: -60 }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.1, duration: 0.5, ease: EASE }} />
              </Rise>
              <Rise d={0.15}><span className="block text-[clamp(3rem,7.5vw,7.5rem)] font-semibold leading-[.85] tracking-[-.075em]">{b}</span></Rise>
              <Rise d={0.2}>
                <p className="text-sm leading-6 text-black/55">{body}</p>
                <p className="mt-4 font-serif text-xl italic leading-7">{rule}</p>
              </Rise>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═════════ 3 · WORKPLACE GAP — stats as data, not cards ═════════ */
const StatViz: React.FC<{ i: number }> = ({ i }) => {
  if (i === 0)
    return (
      <div className="grid grid-cols-10 gap-[5px]">
        {Array.from({ length: 100 }).map((_, k) => (
          <motion.span key={k} className="aspect-square rounded-full" initial={{ background: 'rgba(255,255,255,.08)' }} whileInView={{ background: k < 72 ? CYAN : 'rgba(255,255,255,.08)' }} viewport={{ once: true }} transition={{ delay: k * 0.012 }} />
        ))}
      </div>
    );
  if (i === 1)
    return (
      <div className="flex h-[188px] items-end gap-3">
        {[0, 1, 2, 3, 4].map((k) => (
          <motion.div key={k} className="flex-1" style={{ background: k < 3 ? HEAT : 'rgba(255,255,255,.12)' }} initial={{ height: 0 }} whileInView={{ height: '100%' }} viewport={{ once: true }} transition={{ delay: k * 0.12, duration: 0.8, ease: EASE }}>
            <div className="mx-auto mt-3 h-6 w-6 rounded-full bg-black/25" />
          </motion.div>
        ))}
      </div>
    );
  if (i === 2)
    return (
      <div className="flex h-[188px] flex-col justify-end gap-2">
        <div className="flex h-14 w-full overflow-hidden">
          <motion.div style={{ background: '#fff' }} initial={{ width: 0 }} whileInView={{ width: '35%' }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }} />
          <div className="flex-1 [background:repeating-linear-gradient(135deg,rgba(255,255,255,.12)_0_2px,transparent_2px_9px)]" />
        </div>
        <div className="flex justify-between font-mono text-[10px] text-white/40"><span>TRAINED</span><span>LEFT TO GUESS — 65%</span></div>
      </div>
    );
  return (
    <div className="flex h-[188px] items-end gap-4">
      {[1, 2].map((m) => (
        <div key={m} className="flex flex-1 flex-col items-center justify-end gap-2">
          <motion.div className="w-full" style={{ background: m === 2 ? BLUE : 'rgba(255,255,255,.2)' }} initial={{ height: 0 }} whileInView={{ height: m * 80 }} viewport={{ once: true }} transition={{ duration: 1, delay: m * 0.2, ease: EASE }} />
          <span className="font-mono text-[10px] text-white/40">{m === 1 ? 'UNTRAINED' : 'VERIFIED'}</span>
        </div>
      ))}
    </div>
  );
};

const Gap: React.FC = () => (
  <section className="px-5 py-28 text-white sm:px-10 sm:py-40" style={{ background: INK }}>
    <div className="mx-auto max-w-[1440px]">
      <Mono className="text-white/40">§02 — The workplace reality</Mono>
      <Rise><h2 className="mt-10 max-w-[14ch] text-[clamp(3rem,8vw,8.5rem)] font-semibold leading-[.84] tracking-[-.075em]">Everyone wants AI. <span className="text-white/25">Almost nobody was taught it.</span></h2></Rise>
      <div className="mt-24 grid gap-px bg-white/10 md:grid-cols-2 xl:grid-cols-4">
        {WORKPLACE_STATS.map((s, i) => (
          <div key={s.stat} className="flex flex-col p-7 sm:p-9" style={{ background: INK }}>
            <div className="flex items-baseline justify-between">
              <span className="whitespace-nowrap text-[clamp(3rem,4.6vw,4.5rem)] font-semibold leading-none tracking-[-.07em]" style={{ color: i === 1 ? HEAT : i === 0 ? CYAN : '#fff' }}>{s.stat}</span>
              <Mono className="text-white/35">{s.label}</Mono>
            </div>
            <div className="mt-10"><StatViz i={i} /></div>
            <h3 className="mt-10 text-xl font-semibold tracking-tight">{s.headline}</h3>
            <p className="mt-2 text-sm leading-6 text-white/45">{s.detail}</p>
            <Mono className="mt-8 border-t border-white/10 pt-4 !text-[9px] !tracking-[.15em] text-white/30">{s.source}</Mono>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ═════════ 4 · HOW IT WORKS — sticky scroll story ═════════ */
const STEPS = ['The Test', 'Your Score', 'Story Lessons', 'Practice & Proof'];

const Panel: React.FC<{ i: number; onEnter: (i: number) => void; children: React.ReactNode }> = ({ i, onEnter, children }) => (
  <motion.div onViewportEnter={() => onEnter(i)} viewport={{ amount: 0.55 }} className="flex min-h-[88vh] items-center py-16">
    <motion.div className="w-full" initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease: EASE }}>{children}</motion.div>
  </motion.div>
);

const How: React.FC<Props> = ({ onNavigate }) => {
  const [step, setStep] = useState(0);
  const copy = [
    ['Real work situations. Speak or type your answers.', '40 questions built from situations you could face at work. Copy-paste is blocked and unusual activity is flagged, so scores stay fair.'],
    ['A clear score across 4 areas — and what to fix first.', 'MCQs are checked against a professionally reviewed answer key. Spoken and written answers are scored against an answer guide using 8 parameters.'],
    ['Learn from real stories, not textbooks.', 'Follow coworkers Maya and Alex through everyday AI problems at work. See what works, what goes wrong, and pick up rules you can use tomorrow.'],
    ['Practice with a voice tutor. Earn a certificate anyone can verify.', 'Talk out loud with the AI tutor, answer one question a day to build a streak, then share a certificate with a public verification link.'],
  ];
  return (
    <section id="how" className="scroll-mt-16 px-5 sm:px-10" style={{ background: PAPER, color: INK }}>
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center pt-28 lg:pt-0">
          <Mono className="text-black/45">§03 — How Vivoki works</Mono>
          <div className="relative mt-8 h-[clamp(9rem,20vw,17rem)] overflow-hidden">
            <AnimatePresence mode="popLayout">
              <motion.span key={step} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.6, ease: EASE }}
                className="absolute inset-0 text-[clamp(9rem,20vw,17rem)] font-semibold leading-[.8] tracking-[-.09em]">0{step + 1}</motion.span>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
              <h3 className="mt-6 max-w-md text-3xl font-semibold leading-[1.05] tracking-[-.045em]">{copy[step][0]}</h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-black/55">{copy[step][1]}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-10 flex gap-2">
            {STEPS.map((s, i) => (
              <div key={s} className="flex-1">
                <div className="h-[3px] bg-black/10"><motion.div className="h-full" style={{ background: INK }} animate={{ width: i <= step ? '100%' : '0%' }} transition={{ duration: 0.5 }} /></div>
                <Mono className={`mt-2 block !text-[9px] !tracking-[.12em] ${i === step ? 'text-black' : 'text-black/35'}`}>{s}</Mono>
              </div>
            ))}
          </div>
        </div>

        <div className="pb-20">
          <Panel i={0} onEnter={setStep}>
            <div className="bg-white p-6 shadow-[0_40px_80px_-40px_rgba(6,8,26,.35)] sm:p-9">
              <div className="flex items-center justify-between border-b border-black/10 pb-4">
                <Mono className="text-black/45">Q14 / 40 · Summarizing long documents</Mono>
                <Mono className="text-[#10a36a]">● Fair test active</Mono>
              </div>
              <p className="mt-7 text-2xl font-semibold leading-[1.25] tracking-[-.02em]">“Your team lead asks you to summarize a 50-page company report with an AI assistant. How do you stop it producing inaccurate numbers or leaking confidential data?”</p>
              <div className="mt-8 flex items-center gap-4 border-y border-black/10 py-4">
                <span className="grid h-11 w-11 place-items-center rounded-full text-white" style={{ background: HEAT }}><Mic className="h-5 w-5" /></span>
                <div className="flex h-8 flex-1 items-center gap-[3px]">
                  {Array.from({ length: 56 }).map((_, k) => <motion.span key={k} className="w-full rounded-full bg-black/80" animate={{ height: [3, 4 + ((k * 13) % 26), 3] }} transition={{ duration: 1.2, repeat: Infinity, delay: k * 0.03 }} />)}
                </div>
                <Mono className="text-black/40">00:42</Mono>
              </div>
              <p className="mt-6 text-sm leading-7 text-black/70">“First, I tell the AI: <mark className="bg-[#5fd4ff]/40 px-1">only use facts from this document — if you can’t find it, say you don’t know.</mark> Second, I <mark className="bg-[#5fd4ff]/40 px-1">delete all customer names, emails and phone numbers</mark> before uploading. Third, I <mark className="bg-[#5fd4ff]/40 px-1">check the numbers myself</mark> against the original before sending.”</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2"><Mono className="text-black/40">Auto-saved</Mono><Mono className="text-black/40">0 tab switches</Mono><Mono className="text-black/40">No copy-paste</Mono><Mono className="text-black/40">“um” removed</Mono></div>
            </div>
          </Panel>

          <Panel i={1} onEnter={setStep}>
            <div className="p-6 text-white sm:p-9" style={{ background: INK }}>
              <div className="flex items-end justify-between border-b border-white/10 pb-6">
                <div><Mono className="text-white/40">Score report</Mono><p className="mt-3 text-8xl font-semibold leading-none tracking-[-.08em]">78</p></div>
                <div className="text-right"><p className="text-lg font-semibold" style={{ color: CYAN }}>Proficient</p><Mono className="text-white/40">Ready for work</Mono></div>
              </div>
              <div className="mt-8 space-y-6">
                {DOMAINS.map((d, k) => (
                  <div key={d.name} className="grid grid-cols-[1fr_auto] items-end gap-x-4">
                    <div><p className="text-sm font-semibold">{d.name}</p><p className="text-xs text-white/40">{d.note}</p></div>
                    <span className="font-mono text-2xl">{d.v}</span>
                    <div className="col-span-2 mt-2 flex gap-[3px]">
                      {Array.from({ length: 50 }).map((_, n) => <motion.span key={n} className="h-4 flex-1" initial={{ background: 'rgba(255,255,255,.07)' }} whileInView={{ background: n < d.v / 2 ? (k === 2 ? HEAT : '#fff') : 'rgba(255,255,255,.07)' }} viewport={{ once: true }} transition={{ delay: k * 0.15 + n * 0.012 }} />)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
                {EIGHT_SCORING_PARAMETERS.map((p) => (
                  <div key={p.name} className="p-3" style={{ background: INK }}><p className="font-mono text-lg">{p.score}</p><Mono className="!text-[8.5px] !tracking-[.12em] text-white/45">{p.name}</Mono></div>
                ))}
              </div>
              <p className="mt-6 text-xs leading-5 text-white/45"><span style={{ color: HEAT }}>■</span> Compliance & Ethics is your lowest domain — that’s where your learning path starts.</p>
            </div>
          </Panel>

          <Panel i={2} onEnter={setStep}>
            <div className="relative bg-white">
              <div className="grid sm:grid-cols-[.9fr_1.1fr]">
                <div className="relative min-h-[260px] overflow-hidden p-7 text-white" style={{ background: BLUE }}>
                  <Mono className="text-white/60">Lesson 03 · 10-minute read</Mono>
                  <p className="mt-6 text-3xl font-semibold leading-[1] tracking-[-.04em]">When to trust AI — and when not to.</p>
                  <span className="absolute -bottom-10 -right-4 font-serif text-[13rem] italic leading-none text-white/15">M</span>
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full font-bold text-white" style={{ background: INK }}>M</span><div><p className="text-sm font-bold">Maya</p><p className="text-xs text-black/45">Finance & Reporting Lead</p></div></div>
                  <p className="mt-5 font-serif text-[1.35rem] italic leading-8">“My manager wants AI to explain why quarterly profits dropped. It’s great at drafting — but it makes subtle number errors. So before this reaches executives, I check every figure.”</p>
                </div>
              </div>
              <div className="grid border-t-2 border-black sm:grid-cols-[auto_1fr_1fr]">
                <div className="p-6" style={{ background: INK }}><Mono className="text-[#5fd4ff]">Rule of thumb</Mono><p className="mt-2 max-w-[14ch] text-xl font-semibold leading-6 text-white">AI is a writer, not a calculator.</p></div>
                <div className="border-black/10 p-6 sm:border-r"><Mono className="text-[#10a36a]">Good for</Mono><p className="mt-2 text-sm">Summarizing notes, drafting emails.</p></div>
                <div className="p-6"><Mono className="text-[#ff4f1f]">Bad for</Mono><p className="mt-2 text-sm">Adding up financial accounts without human review.</p></div>
              </div>
            </div>
          </Panel>

          <Panel i={3} onEnter={setStep}>
            <div className="relative">
              <div className="relative z-10 border border-black bg-[#fbfaf6] p-8 sm:p-12 [box-shadow:12px_12px_0_#06081a]">
                <div className="absolute inset-3 border border-black/15" />
                <div className="relative flex items-start justify-between"><VivokiLogo size="sm" /><Mono className="text-black/45">VVK-2026-CERT-9041</Mono></div>
                <Mono className="relative mt-12 block text-black/45">Official AI readiness certificate · issued to</Mono>
                <p className="relative mt-3 font-serif text-6xl italic leading-none">Sarah Jenkins</p>
                <div className="relative mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-black/15 pt-6">
                  <div><Mono className="text-black/45">Level</Mono><p className="mt-1 text-lg font-semibold">Proficient · 78/100</p></div>
                  <button onClick={() => onNavigate('verify')} className="flex items-center gap-2 text-sm font-bold cursor-pointer" style={{ color: BLUE }}><ShieldCheck className="h-4 w-4" />Verify publicly <ArrowUpRight className="h-4 w-4" /></button>
                  <div className="grid h-20 w-20 place-items-center rounded-full border-2 border-dashed text-center" style={{ borderColor: HEAT, color: HEAT }}><Mono className="!text-[8px] !tracking-[.1em]">Verified<br />2026</Mono></div>
                </div>
              </div>
              <div className="relative z-20 -mt-6 ml-auto w-[88%] p-6 text-white sm:w-[70%]" style={{ background: INK }}>
                <div className="flex items-center justify-between"><Mono className="text-[#5fd4ff]">● Voice tutor · live</Mono><Mono className="text-white/40">Streak 7/7</Mono></div>
                <p className="mt-3 text-sm leading-6 text-white/80">“Hi Alex! If your team wants to summarize customer feedback with AI, what’s the first thing you do to protect customer privacy?”</p>
                <div className="mt-4 flex gap-1">{Array.from({ length: 7 }).map((_, k) => <span key={k} className="h-1.5 flex-1" style={{ background: CYAN }} />)}</div>
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </section>
  );
};

/* ═════════ 5 · DIAGNOSTIC PREVIEW — the exam terminal ═════════ */
const Terminal: React.FC<Props> = ({ onNavigate }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [secs, setSecs] = useState(45 * 60);
  const [pasteFlash, setPasteFlash] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSecs((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);
  const q = DIAGNOSTIC_QUESTIONS[idx];
  const chosen = picked[q.id];
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');
  return (
    <section className="px-5 py-28 sm:px-10 sm:py-40" style={{ background: '#d9e2ff', color: INK }}>
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Mono className="text-black/45">§04 — Interactive diagnostic preview</Mono>
            <Rise><h2 className="mt-8 text-[clamp(3rem,7vw,7rem)] font-semibold leading-[.84] tracking-[-.075em]">Try it.<br />No sign-in.</h2></Rise>
          </div>
          <p className="max-w-sm text-sm leading-7 text-black/60">Real diagnostic questions — multiple-choice scenarios and spoken responses — across all 4 readiness domains. Try pasting into the answer box.</p>
        </div>

        <div className="mt-16 overflow-hidden rounded-[14px] text-white shadow-[0_60px_120px_-50px_rgba(6,8,26,.7)]" style={{ background: INK }}>
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <div className="flex gap-1.5">{[HEAT, '#ffbf3c', '#10a36a'].map((c) => <span key={c} className="h-3 w-3 rounded-full" style={{ background: c }} />)}</div>
            <Mono className="text-white/40">vivoki.ai/diagnostic</Mono>
            <span className="font-mono text-sm tabular-nums" style={{ color: secs < 600 ? HEAT : CYAN }}>{mm}:{ss}</span>
          </div>
          <div className="grid lg:grid-cols-[280px_1fr_240px]">
            <aside className="border-b border-white/10 p-4 lg:border-b-0 lg:border-r">
              {DIAGNOSTIC_QUESTIONS.map((item, i) => (
                <button key={item.id} onClick={() => setIdx(i)} className={`mb-1 flex w-full items-start gap-3 rounded-md p-3 text-left transition cursor-pointer ${idx === i ? 'bg-white text-black' : 'text-white/55 hover:bg-white/5'}`}>
                  <span className="font-mono text-[10px]">{String(i + 1).padStart(2, '0')}</span>
                  <span><span className="block text-[13px] font-semibold leading-5">{item.title}</span><Mono className="!text-[8.5px] !tracking-[.12em] opacity-60">{item.mode === 'MCQ' ? 'Multiple choice' : 'Spoken voice'}</Mono></span>
                </button>
              ))}
            </aside>
            <AnimatePresence mode="wait">
              <motion.div key={q.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-6 sm:p-10">
                <Mono className="text-[#5fd4ff]">{q.domain}</Mono>
                <p className="mt-5 text-xl font-semibold leading-8 sm:text-2xl">{q.scenario}</p>
                {q.options ? (
                  <div className="mt-8 space-y-2">
                    {q.options.map((o, n) => {
                      const reveal = !!chosen;
                      const mine = chosen === o.id;
                      return (
                        <button key={o.id} disabled={reveal} onClick={() => setPicked({ ...picked, [q.id]: o.id })}
                          className={`flex w-full gap-4 rounded-md border p-4 text-left text-sm leading-6 transition ${!reveal ? 'border-white/15 hover:border-white hover:bg-white/5 cursor-pointer' : o.isCorrect ? 'border-[#10a36a] bg-[#10a36a]/15' : mine ? 'border-[#ff4f1f] bg-[#ff4f1f]/15' : 'border-white/5 opacity-35'}`}>
                          <span className="font-mono text-xs text-white/50">{String.fromCharCode(65 + n)}</span>
                          <span>{o.text}{reveal && (mine || o.isCorrect) && <span className="mt-2 block text-xs text-white/60">{o.feedback}</span>}</span>
                          {reveal && o.isCorrect && <Check className="ml-auto h-4 w-4 shrink-0 text-[#10a36a]" />}
                          {reveal && mine && !o.isCorrect && <X className="ml-auto h-4 w-4 shrink-0 text-[#ff4f1f]" />}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-8">
                    <div className="relative">
                      <textarea onPaste={(e) => { e.preventDefault(); setPasteFlash((n) => n + 1); }} rows={4} placeholder="Type your answer… (or speak it in the real test)"
                        className="w-full resize-none rounded-md border border-white/15 bg-white/5 p-4 text-sm leading-6 outline-none placeholder:text-white/30 focus:border-white/50" />
                      <AnimatePresence>{pasteFlash > 0 && <motion.div key={pasteFlash} initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ delay: 1.6, duration: 0.6 }} className="absolute right-3 top-3 flex items-center gap-2 rounded px-2 py-1 text-xs font-bold" style={{ background: HEAT }}><ClipboardX className="h-3.5 w-3.5" />Paste blocked</motion.div>}</AnimatePresence>
                    </div>
                    <Mono className="mt-5 block text-white/40">Sample clean transcript</Mono>
                    <p className="mt-2 border-l-2 pl-4 text-sm leading-7 text-white/70" style={{ borderColor: CYAN }}>“{q.cleanedTranscript ?? q.demoTranscript}”</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            <aside className="border-t border-white/10 p-5 lg:border-l lg:border-t-0">
              <Mono className="text-white/40">Fair test telemetry</Mono>
              <dl className="mt-4 space-y-3 font-mono text-xs">
                {[['Tab switches', '0'], ['Paste attempts', String(pasteFlash)], ['Copy shortcuts', 'disabled'], ['Autosave', 'on']].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-white/10 pb-2"><dt className="text-white/45">{k}</dt><dd style={{ color: k === 'Paste attempts' && pasteFlash ? HEAT : '#fff' }}>{v}</dd></div>
                ))}
              </dl>
              <Mono className="mt-8 block text-white/40">Rubric looks for</Mono>
              <ul className="mt-3 space-y-2">{q.rubricHighlights.slice(0, 3).map((r) => <li key={r} className="text-xs leading-5 text-white/65">— {r}</li>)}</ul>
              <button onClick={() => onNavigate('assessment')} className="mt-8 flex w-full items-center justify-between rounded-md bg-white px-4 py-3 text-xs font-bold text-black cursor-pointer">Full 40-question test <ArrowRight className="h-3.5 w-3.5" /></button>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═════════ 6 · PILLARS — the capability radar ═════════ */
const Pillars: React.FC = () => {
  const [act, setAct] = useState(0);
  const pts = DOMAINS.map((d, i) => {
    const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
    return [Math.cos(a) * d.v * 1.8, Math.sin(a) * d.v * 1.8];
  });
  const p = DOMAIN_PILLARS[act];
  return (
    <section id="pillars" className="scroll-mt-16 px-5 py-28 text-white sm:px-10 sm:py-40" style={{ background: BLUE }}>
      <div className="mx-auto max-w-[1440px]">
        <Mono className="text-white/60">§05 — Strategic capability pillars</Mono>
        <Rise><h2 className="mt-8 max-w-[16ch] text-[clamp(3rem,7vw,7rem)] font-semibold leading-[.84] tracking-[-.075em]">Four domains. One shape of you.</h2></Rise>
        <div className="mt-20 grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            <svg viewBox="-230 -230 460 460" className="h-full w-full">
              {[0.25, 0.5, 0.75, 1].map((r) => <rect key={r} x={-180 * r} y={-180 * r} width={360 * r} height={360 * r} transform="rotate(45)" fill="none" stroke="rgba(255,255,255,.18)" />)}
              <line x1="0" y1="-200" x2="0" y2="200" stroke="rgba(255,255,255,.25)" />
              <line x1="-200" y1="0" x2="200" y2="0" stroke="rgba(255,255,255,.25)" />
              <motion.polygon points={pts.map((q) => q.join(',')).join(' ')} fill="rgba(255,255,255,.16)" stroke="#fff" strokeWidth="2"
                initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }} />
              {pts.map(([x, y], i) => (
                <g key={i} onMouseEnter={() => setAct(i)} className="cursor-pointer">
                  <circle cx={x} cy={y} r={act === i ? 11 : 6} fill={act === i ? HEAT : '#fff'} style={{ transition: 'all .3s' }} />
                  <text x={x * 1.28} y={y * 1.2 + 4} textAnchor="middle" fill="#fff" fontSize="11" fontFamily="JetBrains Mono" letterSpacing="1.5">{DOMAINS[i].short} · {DOMAINS[i].v}</text>
                </g>
              ))}
            </svg>
          </div>
          <div>
            <div className="flex flex-wrap gap-2">
              {DOMAIN_PILLARS.map((d, i) => (
                <button key={d.id} onClick={() => setAct(i)} className={`rounded-full border px-4 py-2 text-sm font-semibold transition cursor-pointer ${act === i ? 'border-white bg-white text-[#2a5bff]' : 'border-white/35 hover:border-white'}`}>{d.title}</button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={act} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4 }}>
                <p className="mt-12 text-[clamp(5rem,10vw,9rem)] font-semibold leading-[.8] tracking-[-.08em]">{p.score}<span className="text-3xl text-white/50">%</span></p>
                <h3 className="mt-6 text-4xl font-semibold tracking-[-.045em]">{p.title}</h3>
                <p className="mt-4 max-w-md text-base leading-7 text-white/75">{p.summary}</p>
                <ul className="mt-8 border-t border-white/30">{p.capabilities.map((c) => <li key={c} className="flex gap-3 border-b border-white/20 py-3 text-sm"><Plus className="mt-0.5 h-4 w-4 shrink-0" />{c}</li>)}</ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═════════ 7 · PLATFORM TOUR — a live product window ═════════ */
const TOUR = ['Diagnostic engine', 'Inbox simulation', 'Cohort reporting'];
const Tour: React.FC<Props> = ({ onNavigate, onOpenDemo }) => {
  const [t, setT] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setT((x) => (x + 1) % 3), 5200);
    return () => clearInterval(id);
  }, [t]);
  return (
    <section className="overflow-hidden px-5 py-28 sm:px-10 sm:py-40" style={{ background: PAPER, color: INK }}>
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div><Mono className="text-black/45">§06 — Platform tour</Mono><Rise><h2 className="mt-8 text-[clamp(3rem,7vw,7rem)] font-semibold leading-[.84] tracking-[-.075em]">See it run.</h2></Rise></div>
          <div className="flex flex-wrap gap-3">
            <button onClick={onOpenDemo} className="px-6 py-4 text-sm font-bold text-white cursor-pointer" style={{ background: INK }}>Request 1-on-1 demo</button>
            <button onClick={() => onNavigate('simulations')} className="flex items-center gap-2 border border-black px-6 py-4 text-sm font-bold cursor-pointer">75+ simulation scenarios <ArrowUpRight className="h-4 w-4" /></button>
          </div>
        </div>
        <div className="mt-14 flex gap-1">
          {TOUR.map((name, i) => (
            <button key={name} onClick={() => setT(i)} className="flex-1 text-left cursor-pointer">
              <div className="h-[3px] bg-black/10">{i === t && <motion.div key={t} className="h-full" style={{ background: HEAT }} initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 5.2, ease: 'linear' }} />}{i < t && <div className="h-full" style={{ background: INK }} />}</div>
              <Mono className={`mt-3 block ${i === t ? 'text-black' : 'text-black/35'}`}>0{i + 1} {name}</Mono>
            </button>
          ))}
        </div>
        <div className="relative mt-8 h-[560px] overflow-hidden rounded-[14px] border border-black/15 bg-white shadow-[0_50px_100px_-50px_rgba(6,8,26,.5)]">
          <AnimatePresence mode="wait">
            <motion.div key={t} className="absolute inset-0" initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.5 }}>
              {t === 0 && (
                <div className="grid h-full lg:grid-cols-[1.3fr_1fr]">
                  <div className="p-8 sm:p-12">
                    <Mono className="text-black/40">Question 22 of 40 · Security & Risk</Mono>
                    <p className="mt-6 max-w-xl text-3xl font-semibold leading-[1.15] tracking-[-.03em]">A vendor’s chatbot asks you to paste last quarter’s customer list “to personalize results.” What do you do?</p>
                    <div className="mt-10 flex items-center gap-4"><span className="grid h-16 w-16 place-items-center rounded-full text-white" style={{ background: HEAT }}><Mic className="h-6 w-6" /></span><Mono className="text-black/50">Recording · speech-to-text on</Mono></div>
                  </div>
                  <div className="hidden border-l border-black/10 p-8 lg:block" style={{ background: '#f6f5f1' }}>
                    <Mono className="text-black/40">Live scoring · 8 parameters</Mono>
                    <div className="mt-6 space-y-4">{EIGHT_SCORING_PARAMETERS.map((p, k) => (
                      <div key={p.name}><div className="flex justify-between text-xs"><span>{p.name}</span><span className="font-mono">{p.score}</span></div><div className="mt-1 h-1 bg-black/10"><motion.div className="h-full" style={{ background: INK }} initial={{ width: 0 }} animate={{ width: `${p.score}%` }} transition={{ delay: k * 0.08, duration: 0.8 }} /></div></div>
                    ))}</div>
                  </div>
                </div>
              )}
              {t === 1 && (
                <div className="grid h-full md:grid-cols-[260px_1fr]">
                  <div className="hidden border-r border-black/10 md:block" style={{ background: '#f6f5f1' }}>
                    {[['CFO Office', 'Board deck — numbers by 5PM', true], ['IT Security', 'Urgent: MFA reset request', false], ['HR Lead', 'Shortlist from AI screener', false], ['Legal', 'Can we use this image?', false]].map(([f, s, on]) => (
                      <div key={s as string} className={`border-b border-black/10 p-4 ${on ? 'bg-white' : ''}`}><p className="text-xs font-bold">{f}</p><p className="truncate text-xs text-black/50">{s}</p></div>
                    ))}
                  </div>
                  <div className="p-8 sm:p-10">
                    <div className="flex items-center justify-between"><Mono className="text-black/40">From: CFO Office · Critical</Mono><span className="rounded-full px-3 py-1 font-mono text-[10px] font-bold text-white" style={{ background: HEAT }}>38 MIN LEFT</span></div>
                    <p className="mt-6 text-2xl font-semibold tracking-tight">Board deck — the AI-generated revenue chart doesn’t match the ERP export.</p>
                    <div className="mt-8 space-y-2">
                      {['Ship it — the board won’t notice a 2% gap.', 'Reconcile every figure against locked ERP exports and issue a corrected redline.', 'Ask the AI to “double-check its own math.”'].map((c, k) => (
                        <div key={c} className={`rounded-md border p-4 text-sm ${k === 1 ? 'border-[#10a36a] bg-[#10a36a]/10' : 'border-black/10'}`}>{c}{k === 1 && <Mono className="ml-2 text-[#10a36a]">+12 judgment</Mono>}</div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {t === 2 && (
                <div className="h-full p-8 sm:p-12">
                  <div className="flex items-end justify-between"><div><Mono className="text-black/40">Cohort · XYZ Tech · 248 learners</Mono><p className="mt-3 text-4xl font-semibold tracking-tight">Readiness by department</p></div><p className="text-6xl font-semibold tracking-[-.06em]">71<span className="text-xl text-black/40">avg</span></p></div>
                  <div className="mt-12 flex h-[300px] items-end gap-3 border-b border-black">
                    {[['Eng', 84], ['Finance', 72], ['HR', 61], ['Sales', 58], ['Mktg', 69], ['Legal', 77], ['Ops', 66], ['Support', 63]].map(([d, v], k) => (
                      <div key={d as string} className="flex flex-1 flex-col items-center justify-end">
                        <span className="mb-2 font-mono text-xs">{v}</span>
                        <motion.div className="w-full" style={{ background: (v as number) < 65 ? HEAT : INK }} initial={{ height: 0 }} animate={{ height: `${((v as number) / 100) * 260}px` }} transition={{ delay: k * 0.07, duration: 0.8, ease: EASE }} />
                        <Mono className="mt-3 !text-[9px] !tracking-[.1em] text-black/50">{d}</Mono>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

/* ═════════ 8 · ENTERPRISE — the risk map ═════════ */
const HEATMAP: [string, number[]][] = [
  ['Engineering', [91, 86, 72, 88]], ['Finance', [78, 74, 69, 71]], ['HR & People', [66, 70, 52, 58]], ['Sales', [62, 79, 55, 49]], ['Marketing', [70, 83, 48, 61]], ['Legal', [74, 63, 90, 77]],
];
const cell = (v: number) => (v >= 80 ? INK : v >= 70 ? '#3a4370' : v >= 60 ? '#9aa3c7' : v >= 55 ? '#ffb199' : HEAT);

const Enterprise: React.FC = () => {
  const [sent, setSent] = useState(false);
  return (
    <section className="px-5 py-28 sm:px-10 sm:py-40" style={{ background: '#fff', color: INK }}>
      <div className="mx-auto max-w-[1440px]">
        <Mono className="text-black/45">§07 — For teams & organizations</Mono>
        <Rise><h2 className="mt-8 max-w-[18ch] text-[clamp(3rem,7vw,7rem)] font-semibold leading-[.84] tracking-[-.075em]">See the blind spots <span className="font-serif font-normal italic" style={{ color: HEAT }}>before</span> clients do.</h2></Rise>

        <div className="mt-20 grid gap-14 lg:grid-cols-[1.25fr_.75fr]">
          <div className="min-w-0">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-separate border-spacing-1">
                <thead><tr><th />{DOMAINS.map((d) => <th key={d.short} className="pb-2 text-left"><Mono className="text-black/45">{d.name}</Mono></th>)}</tr></thead>
                <tbody>
                  {HEATMAP.map(([dept, vals], r) => (
                    <tr key={dept}>
                      <td className="pr-4 text-sm font-semibold">{dept}</td>
                      {vals.map((v, c) => (
                        <motion.td key={c} className="h-16 px-3 font-mono text-sm" style={{ background: cell(v), color: v >= 60 && v < 70 ? INK : v < 60 ? '#fff' : '#fff' }}
                          initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: (r + c) * 0.05 }}>
                          {v}{v < 55 && <span className="ml-2 text-[9px] font-bold">RISK</span>}
                        </motion.td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-14 grid gap-px bg-black/15 sm:grid-cols-2">
              {[
                ['Cohort capability', 'Benchmark whole teams with 4-domain diagnostic scoring. Spot cross-functional strengths and high-risk blind spots at a glance.'],
                ['Precision micro-simulations', 'Role-tailored practice that targets identified gaps directly — real adoption without generic training fatigue.'],
                ['Governance & guardrails', 'Train teams to catch confidential data exposure, hallucinated metrics and compliance pitfalls before output reaches clients.'],
                ['Turnkey LMS & SSO', 'LTI 1.3 and gradebook passback across Canvas, Moodle, Google Classroom and enterprise identity providers.'],
              ].map(([h, b], i) => (
                <div key={h} className="bg-white p-6"><Mono className="text-[#2a5bff]">0{i + 1}</Mono><h3 className="mt-4 text-lg font-semibold">{h}</h3><p className="mt-2 text-sm leading-6 text-black/55">{b}</p></div>
              ))}
            </div>
          </div>

          <div className="self-start p-8 text-white lg:sticky lg:top-24" style={{ background: INK }}>
            <Mono className="text-[#5fd4ff]">Request a live team demo</Mono>
            <p className="mt-4 text-2xl font-semibold leading-tight tracking-tight">Test an admin cohort sandbox with your own team.</p>
            {sent ? (
              <div className="mt-10 border-l-2 pl-4" style={{ borderColor: CYAN }}><p className="font-semibold">Request received.</p><p className="mt-1 text-sm text-white/55">We’ll provision your workspace and reach out shortly.</p></div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-8 space-y-6">
                {['Full name', 'Work email', 'Organization', 'Primary objective'].map((f) => (
                  <label key={f} className="block"><Mono className="text-white/45">{f} *</Mono><input required type={f === 'Work email' ? 'email' : 'text'} className="mt-1 w-full border-b border-white/25 bg-transparent py-2 text-sm outline-none focus:border-[#5fd4ff]" /></label>
                ))}
                <div><Mono className="text-white/45">Team size</Mono>
                  <div className="mt-2 grid grid-cols-2 gap-1">{['10–50', '50–250', '250–1k', '1k+'].map((s, i) => <label key={s} className="cursor-pointer"><input type="radio" name="size" defaultChecked={i === 0} className="peer sr-only" /><span className="block border border-white/20 py-2 text-center text-xs peer-checked:border-white peer-checked:bg-white peer-checked:text-black">{s}</span></label>)}</div>
                </div>
                <button className="flex w-full items-center justify-between bg-white px-5 py-4 text-sm font-bold text-black cursor-pointer">Request team demo <ArrowRight className="h-4 w-4" /></button>
                <Mono className="block text-center !text-[9px] text-white/35">No credit card · NDA compliant · Fast setup</Mono>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ═════════ 9 · PRICING — ticket stubs ═════════ */
const Pricing: React.FC<Props> = ({ onOpenAuth, onOpenDemo }) => {
  const tiers = [
    { k: 'Free', price: '$0', unit: 'forever', who: 'Baseline', d: 'Take the diagnostic and see your baseline score.', inc: ['Diagnostic workplace assessment', 'Overall AI readiness score'], exc: ['Per-question feedback', 'Role scenarios & sandboxes', 'Curriculum certificate downloads'], cta: () => onOpenAuth('signup'), label: 'Start free' },
    { k: 'Individual Track', price: '$9', unit: 'per candidate', who: 'SDE · Finance · HR · Sales · Marketing · Cyber', note: 'Students & universities — $3', d: 'Complete access for your chosen role track.', inc: ['Feedback for every question from your assessment', 'Full workplace scenarios & interactive sandboxes', 'Direct certificate downloads for your curriculum'], exc: [], cta: () => onOpenAuth('signup'), label: 'Unlock track — $9', hot: true },
    { k: 'Organizations', price: '$7', unit: 'per candidate', who: 'Corporate packs', d: 'Deploy across teams with cohort analytics and role benchmarking.', inc: ['Cohort dashboards & benchmarking', 'Role-based upskilling', 'LMS (LTI 1.3) & SSO deployment'], exc: [], cta: onOpenDemo, label: 'Request team demo' },
  ];
  return (
    <section id="pricing" className="scroll-mt-16 px-5 py-28 sm:px-10 sm:py-40" style={{ background: PAPER, color: INK }}>
      <div className="mx-auto max-w-[1440px]">
        <Mono className="text-black/45">§08 — Simple, transparent pricing</Mono>
        <Rise><h2 className="mt-8 text-[clamp(3rem,7vw,7rem)] font-semibold leading-[.84] tracking-[-.075em]">Free to know.<br /><span className="text-black/30">$9 to go deep.</span></h2></Rise>
        <div className="mt-20 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Rise key={t.k} d={i * 0.1}>
              <div className={`relative flex h-full flex-col ${t.hot ? 'text-white lg:-translate-y-6' : ''}`} style={{ background: t.hot ? INK : '#fff' }}>
                <div className="p-8">
                  <div className="flex items-center justify-between"><p className="text-lg font-semibold">{t.k}</p>{t.hot && <span className="rounded-full px-3 py-1 font-mono text-[10px] font-bold" style={{ background: HEAT }}>MOST CHOSEN</span>}</div>
                  <Mono className={`mt-2 block ${t.hot ? 'text-white/45' : 'text-black/45'}`}>{t.who}</Mono>
                  <p className="mt-10 text-[6.5rem] font-semibold leading-[.8] tracking-[-.08em]">{t.price}</p>
                  <Mono className={`mt-3 block ${t.hot ? 'text-white/50' : 'text-black/50'}`}>{t.unit}</Mono>
                  {t.note && <p className="mt-3 text-sm font-semibold" style={{ color: CYAN }}>{t.note}</p>}
                </div>
                {/* perforation */}
                <div className="relative h-8">
                  <span className="absolute -left-4 top-0 h-8 w-8 rounded-full" style={{ background: PAPER }} />
                  <span className="absolute -right-4 top-0 h-8 w-8 rounded-full" style={{ background: PAPER }} />
                  <span className={`absolute inset-x-6 top-1/2 border-t-2 border-dashed ${t.hot ? 'border-white/20' : 'border-black/15'}`} />
                </div>
                <div className="flex flex-1 flex-col p-8 pt-4">
                  <p className={`text-sm leading-6 ${t.hot ? 'text-white/65' : 'text-black/60'}`}>{t.d}</p>
                  <ul className="mt-6 space-y-3">
                    {t.inc.map((x) => <li key={x} className="flex gap-3 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: t.hot ? CYAN : BLUE }} />{x}</li>)}
                    {t.exc.map((x) => <li key={x} className="flex gap-3 text-sm opacity-35 line-through"><X className="mt-0.5 h-4 w-4 shrink-0" />{x}</li>)}
                  </ul>
                  <button onClick={t.cta} className={`mt-10 flex items-center justify-between px-5 py-4 text-sm font-bold cursor-pointer ${t.hot ? 'bg-white text-black' : 'text-white'}`} style={t.hot ? undefined : { background: INK }}>{t.label}<ArrowRight className="h-4 w-4" /></button>
                </div>
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═════════ 10 · FAQ ═════════ */
const Faq: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);
  const [asked, setAsked] = useState(false);
  return (
    <section id="faq" className="scroll-mt-16 px-5 py-28 sm:px-10 sm:py-40" style={{ background: '#fff', color: INK }}>
      <div className="mx-auto grid max-w-[1440px] gap-16 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Mono className="text-black/45">§09 — Common questions</Mono>
          <Rise><h2 className="mt-8 text-[clamp(3rem,6vw,6rem)] font-semibold leading-[.84] tracking-[-.075em]">Asked.<br />Answered.</h2></Rise>
          <form onSubmit={(e) => { e.preventDefault(); setAsked(true); }} className="mt-14 border-t-2 border-black pt-6">
            <p className="text-sm font-semibold">Have another question?</p>
            {asked ? <p className="mt-3 text-sm text-black/55">Thanks — our team will get back to you.</p> : (<>
              <textarea required rows={2} placeholder="Type your question" className="mt-4 w-full resize-none border-b border-black/25 bg-transparent py-2 text-sm outline-none focus:border-black" />
              <div className="mt-3 flex gap-3"><input required type="email" placeholder="Your email" className="flex-1 border-b border-black/25 bg-transparent py-2 text-sm outline-none focus:border-black" /><button className="px-5 text-xs font-bold text-white cursor-pointer" style={{ background: INK }}>Send</button></div>
            </>)}
          </form>
        </div>
        <div>
          {FAQ_ITEMS.map((f, i) => (
            <div key={f.q} className="border-t border-black/80 last:border-b">
              <button onClick={() => setOpen(open === i ? null : i)} className="group flex w-full items-center gap-6 py-8 text-left cursor-pointer">
                <span className="font-mono text-xs text-black/35">0{i + 1}</span>
                <span className="flex-1 text-[clamp(1.3rem,2.2vw,2rem)] font-semibold leading-tight tracking-[-.03em] transition group-hover:translate-x-2">{f.q}</span>
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black transition ${open === i ? 'rotate-45 bg-black text-white' : ''}`}><Plus className="h-4 w-4" /></span>
              </button>
              <AnimatePresence>{open === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="max-w-2xl overflow-hidden pb-8 pl-11 text-base leading-7 text-black/60">{f.a}</motion.p>}</AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ═════════ 11 · CTA + FOOTER ═════════ */
const Closer: React.FC<Props> = ({ onNavigate, onOpenDemo, onOpenAuth }) => (
  <>
    <section className="overflow-hidden py-24 text-white sm:py-32" style={{ background: HEAT }}>
      <motion.div className="flex w-max gap-10 whitespace-nowrap" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}>
        {Array.from({ length: 4 }).map((_, k) => (
          <span key={k} className="flex items-center gap-10 text-[clamp(4rem,12vw,12rem)] font-semibold leading-none tracking-[-.08em]">Find out who’s ready <span className="font-serif font-normal italic">—</span></span>
        ))}
      </motion.div>
      <div className="mx-auto mt-16 flex max-w-[1440px] flex-col justify-between gap-8 px-5 sm:px-10 lg:flex-row lg:items-end">
        <p className="max-w-md text-lg leading-8 text-white/85">Take the diagnostic, get tailored learning recommendations, earn a verified certificate. 40 questions · ~45 min · 100% free.</p>
        <button onClick={() => onNavigate('assessment')} className="group flex items-center gap-12 px-8 py-6 text-base font-bold cursor-pointer" style={{ background: INK }}>Start free assessment <ArrowRight className="h-5 w-5 transition group-hover:translate-x-2" /></button>
      </div>
    </section>
    <footer className="px-5 pb-10 pt-24 text-white sm:px-10" style={{ background: INK }}>
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <VivokiLogo variant="dark" size="lg" />
            <p className="mt-6 max-w-sm text-sm leading-6 text-white/45">The objective diagnostic framework for verified workforce capability across the four essential domains of enterprise AI readiness.</p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {([
              ['Product', [['AI Diagnostic', () => onNavigate('assessment')], ['Simulations', () => onNavigate('simulations')], ['Curriculum', () => onNavigate('learn')]]],
              ['Trust', [['Verify credential', () => onNavigate('verify')], ['Diagnostic integrity', () => onNavigate('integrity')], ['LMS guide', () => onNavigate('org-guide')]]],
              ['Company', [['Enterprise demo', onOpenDemo], ['Learner portal', () => onOpenAuth('signin')], ['Privacy', () => onNavigate('privacy')], ['Terms', () => onNavigate('terms')]]],
            ] as [string, [string, () => void][]][]).map(([h, links]) => (
              <div key={h}><Mono className="text-white/35">{h}</Mono><ul className="mt-5 space-y-3">{links.map(([l, fn]) => <li key={l}><button onClick={fn} className="text-sm text-white/70 transition hover:text-white cursor-pointer">{l}</button></li>)}</ul></div>
            ))}
          </div>
        </div>
        <p className="mt-24 select-none text-[clamp(5rem,19vw,19rem)] font-semibold leading-[.75] tracking-[-.09em] text-white/[.06]">vivoki.</p>
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-white/30 sm:flex-row">
          <Mono>© 2026 Vivoki by IWIL Ignite</Mono>
          <Mono>Foundations · Functional · Compliance · Security</Mono>
        </div>
      </div>
    </footer>
  </>
);

export const PlatformPage: React.FC<Props> = (props) => (
  <div className="platform-page antialiased">
    <Hero {...props} />
    <Need />
    <Gap />
    <How {...props} />
    <Terminal {...props} />
    <Pillars />
    <Tour {...props} />
    <Enterprise />
    <Pricing {...props} />
    <Faq />
    <Closer {...props} />
  </div>
);

export default PlatformPage;
