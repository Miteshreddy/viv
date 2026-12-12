import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Mic, Play, ShieldCheck, X } from 'lucide-react';
import type { ActiveRoute } from './HeaderNav';
import { VivokiLogo } from './VivokiBrand';
import {
  DIAGNOSTIC_QUESTIONS,
  DOMAIN_PILLARS,
  EIGHT_SCORING_PARAMETERS,
  FAQ_ITEMS,
  NEED_CARDS,
  WORKPLACE_STATS,
} from '../data/vivokiData';

interface Props {
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onOpenDemo: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

const blue = '#1268e8';

const DOMAIN_ROWS = [
  ['AI Foundations', 'How AI works & its limits', 82],
  ['Functional AI', 'Daily workplace tasks & prompts', 76],
  ['Compliance & Ethics', 'Copyright, bias & fair use rules', 74],
  ['Security & Risk', 'Protecting company data & privacy', 80],
] as const;

const PILLAR_TAGS = ['Verified · Grounded', 'Automated Synthesis', 'Fair Use Parity · Ethical Equilibrium', 'Perimeter Active'];

const Reveal: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className, delay = 0 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
  >
    {children}
  </motion.div>
);

const Kicker: React.FC<{ n?: string; children: React.ReactNode; dark?: boolean }> = ({ n, children, dark }) => (
  <div className={`flex items-center gap-4 font-mono text-[10px] uppercase tracking-[.22em] ${dark ? 'text-white/45' : 'text-black/45'}`}>
    {n && <span className={dark ? 'text-[#45c8ff]' : 'text-[#1268e8]'}>{n}</span>}
    <span className={`h-px w-10 ${dark ? 'bg-white/25' : 'bg-black/20'}`} />
    <span>{children}</span>
  </div>
);

const Bar: React.FC<{ value: number; dark?: boolean; delay?: number }> = ({ value, dark, delay = 0 }) => (
  <div className={`h-[3px] w-full overflow-hidden ${dark ? 'bg-white/10' : 'bg-black/[.07]'}`}>
    <motion.div
      className="h-full"
      style={{ background: dark ? '#45c8ff' : blue }}
      initial={{ width: 0 }}
      whileInView={{ width: `${value}%` }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, delay, ease: [0.2, 0.7, 0.2, 1] }}
    />
  </div>
);

export const PlatformPage: React.FC<Props> = ({ onNavigate, onOpenDemo, onOpenAuth }) => {
  const [step, setStep] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [plan, setPlan] = useState<'ind' | 'org'>('ind');
  const [faq, setFaq] = useState<number | null>(0);
  const [demoSent, setDemoSent] = useState(false);
  const [askSent, setAskSent] = useState(false);
  const [tourPlaying, setTourPlaying] = useState(false);

  const q = DIAGNOSTIC_QUESTIONS[qIdx];
  const chosen = picked[q.id];

  return (
    <div className="platform-page bg-[#f4f1ea] text-[#0a1230] antialiased">
      {/* ───────── HERO ───────── */}
      <section className="relative overflow-hidden border-b border-black/10 px-5 pb-20 pt-32 sm:px-10 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 opacity-[.35] [background-image:linear-gradient(rgba(10,18,48,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(10,18,48,.06)_1px,transparent_1px)] [background-size:88px_88px]" />
        <div className="relative mx-auto max-w-[1400px]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/15 pb-5 font-mono text-[10px] uppercase tracking-[.22em] text-black/50">
            <span>Vivoki · by IWIL Ignite</span>
            <span className="hidden sm:inline">AI Skill Intelligence Platform</span>
            <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#16a36a]" />Framework v2.4</span>
          </div>

          <div className="grid gap-14 pt-14 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
                className="text-[clamp(3.2rem,8.4vw,8.6rem)] font-semibold leading-[.84] tracking-[-.075em]"
              >
                Understand your<br />AI readiness.<br />
                <span className="font-serif font-normal italic tracking-[-.03em] text-[#1268e8]">Build real capability.</span>
              </motion.h1>
              <p className="mt-10 max-w-xl text-lg leading-8 text-black/60">
                Assess your practical AI judgment across real-world workplace scenarios and get a personalized learning path.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <button onClick={() => onNavigate('assessment')} className="group flex items-center gap-6 bg-[#0a1230] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#1268e8] cursor-pointer">
                  Take the Assessment <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>
                <button onClick={onOpenDemo} className="border border-black/25 px-7 py-4 text-sm font-bold transition hover:border-black cursor-pointer">Request a Demo</button>
              </div>
              <div className="mt-12 grid max-w-xl grid-cols-4 border-t border-black/15 pt-5 text-xs">
                {[['40', 'questions'], ['~45', 'minutes'], ['$0', 'to start'], ['✓', 'verified cert']].map(([a, b]) => (
                  <div key={b}><div className="text-2xl font-semibold tracking-tight">{a}</div><div className="mt-1 text-black/45">{b}</div></div>
                ))}
              </div>
            </div>

            {/* Readiness workspace */}
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
              className="relative self-end bg-[#0a1230] p-6 text-white shadow-[24px_24px_0_#1268e8] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[9px] uppercase tracking-[.2em] text-white/40">
                <span>AI Readiness Workspace</span><span className="text-[#45c8ff]">● Verified</span>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center bg-[#45c8ff] font-bold text-[#0a1230]">S</span>
                <div><p className="text-sm font-semibold">Good evening, Sarah!</p><p className="text-[11px] text-white/45">Practical skill & readiness dashboard</p></div>
              </div>
              <div className="mt-8 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[.2em] text-white/40">Readiness Index</p>
                  <p className="mt-2 text-[5.5rem] font-semibold leading-none tracking-[-.07em]">78<span className="text-2xl text-white/35">/100</span></p>
                </div>
                <div className="pb-3 text-right text-xs">
                  <p className="font-bold text-[#45c8ff]">Proficient</p><p className="text-white/45">Top 22% of cohort</p>
                </div>
              </div>
              <div className="mt-8 space-y-4">
                {DOMAIN_ROWS.map(([name, , v], i) => (
                  <div key={name}>
                    <div className="mb-1.5 flex justify-between text-xs"><span className="text-white/70">{name}</span><span className="font-mono">{v}%</span></div>
                    <Bar value={v} dark delay={0.5 + i * 0.12} />
                  </div>
                ))}
              </div>
              <div className="mt-8 border-t border-white/10 pt-5">
                <p className="font-mono text-[9px] uppercase tracking-[.2em] text-white/40">Next best action</p>
                <p className="mt-2 text-sm font-semibold">Compliance & Ethical AI Implementation</p>
                <p className="mt-1 text-[11px] leading-5 text-white/45">Targeting your lowest-scoring domain (74%) to close practical skill gaps.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ───────── THE NEED ───────── */}
      <section className="border-b border-black/10 bg-white px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1400px]">
          <Reveal><Kicker n="01">The Need</Kicker></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-8 max-w-5xl text-[clamp(2.6rem,6vw,5.8rem)] font-semibold leading-[.9] tracking-[-.065em]">
              AI is everywhere. Real capability is <span className="font-serif font-normal italic text-black/40">still unclear.</span>
            </h2>
          </Reveal>
          <p className="mt-8 max-w-2xl text-base leading-7 text-black/55">People are using AI tools more than ever, but usage alone doesn’t show whether they truly understand, can apply them effectively, and use them responsibly.</p>
          <div className="mt-20 grid border-t border-black md:grid-cols-3">
            {NEED_CARDS.map((c, i) => {
              const [left, right] = c.title.split('≠');
              const tag = ['Understanding is the first step. Application is what matters.', 'Completion shows effort. Assessment shows capability.', 'A number tells you where you are. Insight shows where to go.'][i];
              return (
                <Reveal key={c.index} delay={i * 0.08} className={`group py-10 md:px-8 ${i ? 'border-t border-black/15 md:border-l md:border-t-0' : 'md:pl-0'}`}>
                  <span className="font-mono text-[10px] text-[#1268e8]">{c.index}</span>
                  <h3 className="mt-14 text-3xl font-semibold leading-[1] tracking-[-.04em]">
                    {left.trim()}<br /><span className="text-black/25 transition group-hover:text-[#1268e8]">≠</span> {right.trim()}
                  </h3>
                  <p className="mt-6 text-sm leading-6 text-black/55">{c.description}</p>
                  <p className="mt-6 border-l-2 border-[#1268e8] pl-3 text-xs font-semibold leading-5">{tag}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───────── WORKPLACE REALITY ───────── */}
      <section className="bg-[#0a1230] px-5 py-24 text-white sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <Reveal><Kicker n="02" dark>The Workplace Reality</Kicker></Reveal>
              <Reveal delay={0.05}><h2 className="mt-8 text-[clamp(2.6rem,6vw,5.8rem)] font-semibold leading-[.88] tracking-[-.065em]">The workplace<br />AI gap.</h2></Reveal>
            </div>
            <p className="max-w-lg text-base leading-7 text-white/55">Almost every company wants to use AI today, but very few workers have been taught how to use it safely and effectively. Here is what is happening right now.</p>
          </div>
          <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4">
            {WORKPLACE_STATS.map((s, i) => (
              <Reveal key={s.stat} delay={i * 0.08} className={`flex min-h-[340px] flex-col border-t border-white/20 py-8 sm:pr-8 ${i ? 'lg:border-l lg:pl-8' : ''}`}>
                <span className="text-[clamp(3.5rem,6vw,5.5rem)] font-semibold leading-none tracking-[-.07em] text-[#45c8ff]">{s.stat}</span>
                <span className="mt-2 font-mono text-[10px] uppercase tracking-[.2em] text-white/40">{s.label}</span>
                <h3 className="mt-10 text-lg font-semibold">{s.headline}</h3>
                <p className="mt-3 text-sm leading-6 text-white/50">{s.detail}</p>
                <p className="mt-auto pt-8 font-mono text-[9px] uppercase tracking-[.15em] text-white/30">Source — {s.source}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── HOW IT WORKS (4 steps) ───────── */}
      <section id="platform-how" className="border-b border-black/10 px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1400px]">
          <Reveal><Kicker n="03">How Vivoki Works</Kicker></Reveal>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <Reveal delay={0.05}><h2 className="text-[clamp(2.6rem,6vw,5.8rem)] font-semibold leading-[.88] tracking-[-.065em]">Everything you need to master AI at work.</h2></Reveal>
            <p className="text-base leading-7 text-black/55">Four progressive steps: benchmark your skills, understand your score, learn through practical office stories, and earn a verified certificate you can share with employers.</p>
          </div>

          <div className="mt-16 grid grid-cols-2 border-y border-black lg:grid-cols-4">
            {['Skill Test', 'Score & Report', 'Story Lessons', 'AI Tutor & Certificate'].map((label, i) => (
              <button key={label} onClick={() => setStep(i)}
                className={`relative px-4 py-6 text-left transition cursor-pointer ${i % 2 ? 'border-l border-black/15' : ''} ${i > 1 ? 'border-t border-black/15 lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} ${step === i ? 'bg-[#0a1230] text-white' : 'hover:bg-black/[.04]'}`}>
                <span className={`font-mono text-[10px] ${step === i ? 'text-[#45c8ff]' : 'text-[#1268e8]'}`}>STEP 0{i + 1}</span>
                <span className="mt-3 block text-lg font-semibold tracking-tight">{label}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
              className="grid gap-12 border-b border-black/15 py-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
              {step === 0 && (<>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.2em] text-black/40">Step 1 of 4 — The Test</p>
                  <h3 className="mt-5 text-4xl font-semibold leading-[1] tracking-[-.05em]">Real work situations. Speak or type your answers.</h3>
                  <p className="mt-6 text-sm leading-7 text-black/55">Answer 40 questions based on situations you could face at work. You can speak your answer or type it. The test blocks copy and paste and flags unusual activity, to help keep scores fair.</p>
                </div>
                <div className="bg-white p-6 shadow-[0_1px_0_rgba(0,0,0,.08)] sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-4 font-mono text-[10px] uppercase tracking-[.15em] text-black/45">
                    <span>Q14 · 14 of 40 · Everyday Office Situation</span><span className="text-[#16a36a]">● Fair Test Active</span>
                  </div>
                  <p className="mt-5 text-xs font-bold text-[#1268e8]">Using AI for Work: Summarizing Long Documents</p>
                  <p className="mt-3 text-lg font-semibold leading-7">“Your team lead asks you to summarize a 50-page company report using an AI assistant. How do you make sure the AI does not produce inaccurate numbers or leak confidential data?”</p>
                  <div className="mt-6 bg-[#f4f1ea] p-5">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[.15em] text-black/45">
                      <span className="flex items-center gap-2"><Mic className="h-3.5 w-3.5 text-[#1268e8]" />Spoken answer · speech-to-text</span><span>Clean transcript</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-black/70">“First, I tell the AI: ‘Only use facts from this document. If you cannot find the answer, say you do not know.’ Second, I delete all customer names, emails, and phone numbers before uploading. Third, I check the summary numbers myself against the original document before sending it to my boss.”</p>
                  </div>
                  <p className="mt-4 font-mono text-[10px] text-black/40">Auto-saved · 0 tab switches · No copy-pasting · ‘um’ & ‘uh’ removed</p>
                </div>
              </>)}
              {step === 1 && (<>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.2em] text-black/40">Step 2 of 4 — Your Score</p>
                  <h3 className="mt-5 text-4xl font-semibold leading-[1] tracking-[-.05em]">A clear score across 4 areas, and what to work on first.</h3>
                  <p className="mt-6 text-sm leading-7 text-black/55">Multiple-choice answers are checked against an answer key reviewed by a professional. Written and spoken answers are scored by an AI against an answer guide, using 8 parameters. You get a score out of 100 and see which area to improve first.</p>
                  <div className="mt-8 grid grid-cols-2 gap-px bg-black/10">
                    <div className="bg-[#f4f1ea] p-4"><p className="text-xs font-bold">1. Locked Answer Key</p><p className="mt-2 text-xs leading-5 text-black/50">MCQs scored automatically against an official key, eliminating grading errors.</p></div>
                    <div className="bg-[#f4f1ea] p-4"><p className="text-xs font-bold">2. 8 Scoring Parameters</p><p className="mt-2 text-xs leading-5 text-black/50">Spoken & written answers checked against 8 clear standards.</p></div>
                  </div>
                </div>
                <div className="bg-white p-6 sm:p-8">
                  <div className="flex items-end justify-between border-b border-black/10 pb-6">
                    <div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-black/40">Your Score Report</p><p className="mt-2 text-6xl font-semibold tracking-[-.06em]">78<span className="text-xl text-black/30">/100</span></p></div>
                    <p className="text-right text-xs"><b>Proficient</b><br /><span className="text-black/45">Ready for work</span></p>
                  </div>
                  <div className="mt-6 space-y-5">
                    {DOMAIN_ROWS.map(([n, d, v], i) => (
                      <div key={n}><div className="mb-2 flex justify-between text-sm"><span><b>{n}</b> <span className="text-black/40">— {d}</span></span><span className="font-mono">{v}%</span></div><Bar value={v} delay={i * 0.1} /></div>
                    ))}
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 border-t border-black/10 pt-5 sm:grid-cols-4">
                    {EIGHT_SCORING_PARAMETERS.map((p) => <span key={p.name} className="font-mono text-[10px] uppercase tracking-wider text-black/50">{p.name}</span>)}
                  </div>
                </div>
              </>)}
              {step === 2 && (<>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.2em] text-black/40">Step 3 of 4 — Learn From Stories</p>
                  <h3 className="mt-5 text-4xl font-semibold leading-[1] tracking-[-.05em]">Learn from real stories, not textbooks.</h3>
                  <p className="mt-6 text-sm leading-7 text-black/55">Follow coworkers Maya and Alex as they deal with everyday AI problems at work. See what works, what goes wrong, and pick up simple rules you can use the next day.</p>
                </div>
                <div className="bg-white p-6 sm:p-8">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[.15em] text-black/45"><span>Course Library</span><span>10-minute read</span></div>
                  <h4 className="mt-4 text-2xl font-semibold tracking-tight">When to Trust AI (and When Not To)</h4>
                  <div className="mt-6 flex items-center gap-3 border-t border-black/10 pt-5">
                    <span className="grid h-10 w-10 place-items-center bg-[#1268e8] font-bold text-white">M</span>
                    <div><p className="text-sm font-bold">Maya’s Office Challenge</p><p className="text-xs text-black/45">Finance & Reporting Lead</p></div>
                  </div>
                  <p className="mt-5 font-serif text-xl italic leading-8 text-black/75">“Maya’s manager asks her to use an AI assistant to explain why quarterly profits dropped. Maya knows AI is great at drafting text and summarizing notes, but can make subtle numerical errors…”</p>
                  <div className="mt-6 bg-[#0a1230] p-5 text-white">
                    <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[#45c8ff]">Quick rule of thumb</p>
                    <p className="mt-2 text-lg font-semibold">AI is a writer, not a calculator.</p>
                    <p className="mt-1 text-xs text-white/55">Always double-check math, dates, and budget totals yourself.</p>
                    <div className="mt-4 grid grid-cols-2 gap-4 text-xs"><p><span className="text-[#5be3a8]">Good for</span><br />Summarizing notes, drafting emails</p><p><span className="text-[#ff9b7a]">Bad for</span><br />Adding up financial accounts without review</p></div>
                  </div>
                </div>
              </>)}
              {step === 3 && (<>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[.2em] text-black/40">Step 4 of 4 — Practice & Proof</p>
                  <h3 className="mt-5 text-4xl font-semibold leading-[1] tracking-[-.05em]">Practice with a voice AI tutor. Get a certificate you can share.</h3>
                  <p className="mt-6 text-sm leading-7 text-black/55">Talk out loud with the AI tutor to practice what you learned. Answer 1 quick question a day to build a streak. Earn a certificate with a link anyone can use to check it is real.</p>
                  <div className="mt-8 flex gap-1.5">{Array.from({ length: 7 }).map((_, i) => <span key={i} className="grid h-9 flex-1 place-items-center bg-[#0a1230] font-mono text-[10px] text-white">D{i + 1}</span>)}</div>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-black/45">7-day quiz streak</p>
                </div>
                <div className="grid gap-4">
                  <div className="relative border-[6px] border-double border-[#0a1230] bg-white p-7">
                    <div className="flex items-start justify-between"><VivokiLogo size="sm" /><span className="font-mono text-[10px] text-black/45">ID: VVK-2026-CERT-9041</span></div>
                    <p className="mt-8 font-mono text-[10px] uppercase tracking-[.2em] text-black/40">Official AI Readiness Certificate</p>
                    <p className="mt-2 font-serif text-4xl italic">Sarah Jenkins</p>
                    <p className="mt-2 text-sm text-black/55">Level: Proficient (78/100)</p>
                    <button onClick={() => onNavigate('verify')} className="mt-6 flex items-center gap-2 text-xs font-bold text-[#1268e8] cursor-pointer"><ShieldCheck className="h-4 w-4" />Anyone can verify online <ArrowUpRight className="h-3.5 w-3.5" /></button>
                  </div>
                  <div className="bg-[#0a1230] p-6 text-white">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[.2em]"><span className="text-[#45c8ff]">● Voice tutor live</span><span className="text-white/40">Speaks out loud</span></div>
                    <p className="mt-4 text-sm leading-6 text-white/80">“Hi Alex! If your team wants to summarize customer feedback using AI, what is the first thing you should do to protect customer privacy?”</p>
                    <div className="mt-4 flex h-6 items-end gap-[3px]">{Array.from({ length: 40 }).map((_, i) => <motion.span key={i} className="w-[3px] bg-[#45c8ff]" animate={{ height: [4, 6 + ((i * 7) % 18), 4] }} transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.04 }} />)}</div>
                  </div>
                </div>
              </>)}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ───────── INTERACTIVE DIAGNOSTIC PREVIEW ───────── */}
      <section className="bg-white px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[.75fr_1.25fr] lg:gap-20">
          <div>
            <Reveal><Kicker n="04">Interactive Diagnostic Preview</Kicker></Reveal>
            <Reveal delay={0.05}><h2 className="mt-8 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[.9] tracking-[-.06em]">Try real questions before you sign in.</h2></Reveal>
            <p className="mt-6 text-sm leading-7 text-black/55">Experience both multiple-choice scenarios and spoken voice responses — tested across all 4 readiness domains.</p>
            <div className="mt-10 border-t border-black/15">
              {DIAGNOSTIC_QUESTIONS.map((item, i) => (
                <button key={item.id} onClick={() => setQIdx(i)} className={`flex w-full items-center justify-between gap-4 border-b border-black/15 py-4 text-left transition cursor-pointer ${qIdx === i ? 'pl-3 text-[#0a1230]' : 'text-black/40 hover:text-black'}`}>
                  <span className="flex items-center gap-4"><span className="font-mono text-[10px]">0{i + 1}</span><span className="text-sm font-semibold">{item.title}</span></span>
                  <span className="shrink-0 font-mono text-[9px] uppercase">{item.mode === 'MCQ' ? 'MCQ' : 'Voice'}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={q.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.35 }} className="bg-[#f4f1ea] p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[.15em] text-black/45">
                <span>Question {qIdx + 1} of {DIAGNOSTIC_QUESTIONS.length} · {q.domain}</span>
                <span className="bg-[#0a1230] px-2 py-1 text-white">{q.mode}</span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{q.title}</h3>
              <p className="mt-4 text-base leading-7 text-black/70">{q.scenario}</p>
              {q.options ? (
                <div className="mt-8 space-y-2">
                  {q.options.map((o) => {
                    const isPicked = chosen === o.id;
                    const reveal = !!chosen;
                    return (
                      <button key={o.id} disabled={reveal} onClick={() => setPicked({ ...picked, [q.id]: o.id })}
                        className={`flex w-full items-start gap-4 border p-4 text-left text-sm leading-6 transition ${!reveal ? 'border-black/15 bg-white hover:border-black cursor-pointer' : o.isCorrect ? 'border-[#16a36a] bg-[#ecf8f1]' : isPicked ? 'border-[#d2552f] bg-[#fdefe9]' : 'border-black/10 bg-white/60 opacity-50'}`}>
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center border border-current font-mono text-[10px] uppercase">
                          {reveal && o.isCorrect ? <Check className="h-3.5 w-3.5" /> : reveal && isPicked ? <X className="h-3.5 w-3.5" /> : o.id}
                        </span>
                        <span>{o.text}{reveal && (isPicked || o.isCorrect) && <span className="mt-2 block text-xs text-black/55">{o.feedback}</span>}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-8 bg-white p-5">
                  <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.15em] text-black/45"><Mic className="h-3.5 w-3.5 text-[#1268e8]" />Spoken response · clean transcript</p>
                  <p className="mt-3 text-sm leading-7 text-black/70">“{q.cleanedTranscript ?? q.demoTranscript}”</p>
                </div>
              )}
              <div className="mt-8 grid gap-6 border-t border-black/15 pt-6 sm:grid-cols-2">
                <div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-black/40">Rubric highlights</p><ul className="mt-3 space-y-2">{q.rubricHighlights.map((r) => <li key={r} className="flex gap-2 text-xs leading-5"><span className="text-[#1268e8]">—</span>{r}</li>)}</ul></div>
                <div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-black/40">Recommended action</p><p className="mt-3 text-xs leading-5">{q.recommendedAction}</p></div>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-black/50">40 calibrated questions (MCQ + Spoken Voice) · 100% Free</p>
                <button onClick={() => onNavigate('assessment')} className="flex items-center gap-3 bg-[#1268e8] px-5 py-3 text-xs font-bold text-white cursor-pointer">Take Full Assessment <ArrowRight className="h-3.5 w-3.5" /></button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ───────── PILLARS ───────── */}
      <section className="border-y border-black/10 px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1400px]">
          <Reveal><Kicker n="05">Strategic Capability Pillars</Kicker></Reveal>
          <Reveal delay={0.05}><h2 className="mt-8 max-w-4xl text-[clamp(2.6rem,6vw,5.8rem)] font-semibold leading-[.88] tracking-[-.065em]">Build real AI capability across your team.</h2></Reveal>
          <div className="mt-20 grid gap-px bg-black/15 md:grid-cols-2">
            {DOMAIN_PILLARS.map((p, i) => (
              <Reveal key={p.id} delay={(i % 2) * 0.08} className="group relative overflow-hidden bg-[#f4f1ea] p-8 transition-colors duration-500 hover:bg-[#0a1230] hover:text-white sm:p-12">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[.2em] text-[#1268e8] group-hover:text-[#45c8ff]">{PILLAR_TAGS[i]}</span>
                  <span className="text-[7rem] font-semibold leading-[.7] tracking-[-.08em] text-black/[.06] group-hover:text-white/10">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-4xl font-semibold tracking-[-.05em]">{p.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-6 opacity-60">{p.summary}</p>
                <ul className="mt-8 grid gap-2 sm:grid-cols-2">{p.capabilities.slice(0, 4).map((c) => <li key={c} className="border-t border-current/15 pt-2 text-xs leading-5 opacity-75" style={{ borderColor: 'currentColor' }}>{c}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── DEMO TOUR ───────── */}
      <section className="bg-[#0a1230] px-5 py-24 text-white sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div><Reveal><Kicker n="06" dark>Interactive Demo & Platform Tour</Kicker></Reveal><Reveal delay={0.05}><h2 className="mt-8 text-[clamp(2.6rem,6vw,5.8rem)] font-semibold leading-[.88] tracking-[-.065em]">See Vivoki in action.</h2></Reveal></div>
            <p className="max-w-md text-base leading-7 text-white/55">A 2-minute tour of our diagnostic testing engine, workplace inbox simulations, and organizational cohort reporting dashboards.</p>
          </div>
          <div className="relative mt-16 aspect-[16/8] overflow-hidden border border-white/15">
            <img src="/images/simulations-suite.jpg" alt="Vivoki simulation suite" className={`h-full w-full object-cover transition duration-[1.6s] ${tourPlaying ? 'scale-105 opacity-80' : 'opacity-50'}`} />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1230] via-transparent" />
            <button onClick={() => setTourPlaying(!tourPlaying)} className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[#0a1230] transition hover:scale-105 cursor-pointer" aria-label="Play tour">
              <Play className="ml-1 h-7 w-7 fill-current" />
            </button>
            <div className="absolute inset-x-0 bottom-0 flex items-center gap-4 p-5 font-mono text-[10px]">
              <span>{tourPlaying ? '0:14' : '0:00'} / 00:52</span>
              <div className="h-px flex-1 bg-white/20"><motion.div className="h-px bg-[#45c8ff]" animate={{ width: tourPlaying ? '100%' : '0%' }} transition={{ duration: tourPlaying ? 52 : 0.3, ease: 'linear' }} /></div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={onOpenDemo} className="bg-white px-6 py-3.5 text-sm font-bold text-[#0a1230] cursor-pointer">Request 1-on-1 Demo</button>
            <button onClick={() => onNavigate('simulations')} className="flex items-center gap-2 border border-white/25 px-6 py-3.5 text-sm font-bold hover:border-white cursor-pointer">Explore 75+ Simulation Scenarios <ArrowUpRight className="h-4 w-4" /></button>
          </div>
        </div>
      </section>

      {/* ───────── TEAMS & ORGANIZATIONS ───────── */}
      <section className="bg-white px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[1.1fr_.9fr] lg:gap-24">
          <div>
            <Reveal><Kicker n="07">For Teams & Organizations</Kicker></Reveal>
            <Reveal delay={0.05}><h2 className="mt-8 text-[clamp(2.4rem,5vw,4.8rem)] font-semibold leading-[.9] tracking-[-.06em]">Turn uncertain AI adoption into verified workforce capability.</h2></Reveal>
            <p className="mt-6 max-w-xl text-sm leading-7 text-black/55">Move beyond guesswork and subjective surveys. Vivoki benchmarks practical workplace AI judgment across calibrated scenarios, revealing exact departmental skill gaps and delivering targeted, role-based upskilling.</p>
            <div className="mt-12 border-t border-black">
              {[
                ['Cohort Capability', 'Benchmark whole teams with 4-domain diagnostic scoring. Identify cross-functional strengths and high-risk blind spots at a glance.'],
                ['Precision Learning & Micro-Simulations', 'Role-tailored practice modules that target identified gaps directly — accelerating real adoption without generic training fatigue.'],
                ['Enterprise Governance & Guardrails', 'Train teams to catch confidential data exposure, hallucinated metrics, and compliance pitfalls before output ever reaches clients.'],
                ['Turnkey LMS & SSO Deployment', 'Seamless LTI 1.3 and gradebook passback across Canvas, Moodle, Google Classroom, and enterprise identity providers.'],
              ].map(([t, d], i) => (
                <div key={t} className="grid gap-2 border-b border-black/15 py-6 sm:grid-cols-[3rem_1fr]">
                  <span className="font-mono text-[10px] text-[#1268e8]">0{i + 1}</span>
                  <div><h3 className="text-lg font-semibold tracking-tight">{t}</h3><p className="mt-1.5 text-sm leading-6 text-black/55">{d}</p></div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 font-mono text-[10px] uppercase tracking-[.2em] text-black/45">Supported: <span className="text-black">Moodle</span><span className="text-black">Google Classroom</span><span className="text-black">Canvas</span></div>
          </div>

          <div className="self-start bg-[#f4f1ea] p-7 sm:p-10 lg:sticky lg:top-28">
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-black/45">Request a live team demo</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight">See how Vivoki benchmarks your workforce.</h3>
            {demoSent ? (
              <div className="mt-8 border-l-2 border-[#16a36a] pl-4"><p className="font-semibold">Request received.</p><p className="mt-1 text-sm text-black/55">We’ll provision an admin cohort sandbox and be in touch shortly.</p></div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setDemoSent(true); }} className="mt-8 space-y-5">
                {['Full Name', 'Work Email', 'Organization'].map((f) => (
                  <label key={f} className="block"><span className="font-mono text-[10px] uppercase tracking-[.15em] text-black/50">{f} *</span>
                    <input required type={f === 'Work Email' ? 'email' : 'text'} className="mt-1 w-full border-b border-black/30 bg-transparent py-2 text-sm outline-none focus:border-[#1268e8]" /></label>
                ))}
                <label className="block"><span className="font-mono text-[10px] uppercase tracking-[.15em] text-black/50">Team Size</span>
                  <select className="mt-1 w-full border-b border-black/30 bg-transparent py-2 text-sm outline-none">
                    <option>10 – 50 learners</option><option>50 – 250 learners</option><option>250 – 1,000 learners</option><option>1,000+ learners (Enterprise)</option>
                  </select></label>
                <label className="block"><span className="font-mono text-[10px] uppercase tracking-[.15em] text-black/50">Primary Objective *</span>
                  <input required className="mt-1 w-full border-b border-black/30 bg-transparent py-2 text-sm outline-none focus:border-[#1268e8]" /></label>
                <p className="text-[11px] leading-5 text-black/45">We only use your details to provision your team workspace and share onboarding benchmarks. No spam or data sharing.</p>
                <button className="flex w-full items-center justify-between bg-[#0a1230] px-5 py-4 text-sm font-bold text-white hover:bg-[#1268e8] cursor-pointer">Request Team Demo <ArrowRight className="h-4 w-4" /></button>
                <p className="text-center font-mono text-[9px] uppercase tracking-wider text-black/40">No credit card · NDA compliant · Fast team setup</p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ───────── PRICING ───────── */}
      <section className="border-t border-black/10 px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div><Reveal><Kicker n="08">Simple, Transparent Pricing</Kicker></Reveal><Reveal delay={0.05}><h2 className="mt-8 text-[clamp(2.6rem,6vw,5.8rem)] font-semibold leading-[.88] tracking-[-.065em]">Plans for individuals<br />and organizations.</h2></Reveal></div>
            <div className="flex border border-black">
              {(['ind', 'org'] as const).map((k) => <button key={k} onClick={() => setPlan(k)} className={`px-6 py-3 text-sm font-bold transition cursor-pointer ${plan === k ? 'bg-[#0a1230] text-white' : ''}`}>{k === 'ind' ? 'Individuals' : 'Organizations'}</button>)}
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={plan} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-16 grid gap-px bg-black/15 md:grid-cols-2">
              {(plan === 'ind'
                ? [
                    { name: 'Free', tag: 'Baseline', price: '$0', unit: '/ month', desc: 'Try the diagnostic assessment and see your baseline score.', inc: ['Diagnostic workplace assessment', 'Overall AI readiness score'], exc: ['Feedback for each prior assessment question', 'Role scenarios & interactive sandboxes', 'Direct curriculum certificate downloads'], cta: 'Start Free', dark: false },
                    { name: 'Individual Track', tag: 'Scenarios + Sandboxes', price: '$9', unit: '/ candidate', note: 'Students & Universities: $3', desc: 'Complete access for your chosen track (SDE, Finance, HR, Sales, Marketing, or Cybersecurity).', inc: ['Proper feedback for each question from your prior assessment', 'Full access to workplace scenarios & interactive sandboxes for your track', 'Direct certificate downloads for your respective curriculum'], exc: [], cta: 'Unlock Track — $9', dark: true },
                  ]
                : [
                    { name: 'Team Pack', tag: 'Corporate', price: '$7', unit: '/ candidate', desc: 'Deploy corporate packs across departments with cohort analytics and role benchmarking.', inc: ['4-domain cohort benchmarking', 'Role-based upskilling tracks', 'Admin dashboard & magic-link invites'], exc: [], cta: 'Request Team Demo', dark: true },
                    { name: 'Enterprise & LMS', tag: 'Custom', price: 'Custom', unit: '', desc: 'For institutions, universities, and enterprise teams requiring LMS integration.', inc: ['LTI 1.3 + gradebook passback', 'SSO & identity providers', 'Governance reporting & NDA'], exc: [], cta: 'Talk to Sales', dark: false },
                  ]
              ).map((p) => (
                <div key={p.name} className={`flex flex-col p-8 sm:p-12 ${p.dark ? 'bg-[#0a1230] text-white' : 'bg-[#f4f1ea]'}`}>
                  <div className="flex items-center justify-between"><h3 className="text-xl font-semibold">{p.name}</h3><span className={`font-mono text-[10px] uppercase tracking-[.2em] ${p.dark ? 'text-[#45c8ff]' : 'text-[#1268e8]'}`}>{p.tag}</span></div>
                  <p className="mt-10 text-[5rem] font-semibold leading-none tracking-[-.07em]">{p.price}<span className="ml-2 text-base font-normal tracking-normal opacity-50">{p.unit}</span></p>
                  {'note' in p && p.note && <p className="mt-2 text-xs text-[#45c8ff]">{p.note}</p>}
                  <p className="mt-6 max-w-sm text-sm leading-6 opacity-60">{p.desc}</p>
                  <ul className="mt-8 space-y-3 border-t border-current/20 pt-6" style={{ borderColor: p.dark ? 'rgba(255,255,255,.15)' : 'rgba(0,0,0,.15)' }}>
                    {p.inc.map((x) => <li key={x} className="flex gap-3 text-sm"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#16a36a]" />{x}</li>)}
                    {p.exc.map((x) => <li key={x} className="flex gap-3 text-sm opacity-35 line-through"><X className="mt-0.5 h-4 w-4 shrink-0" />{x}</li>)}
                  </ul>
                  <button onClick={() => (plan === 'org' ? onOpenDemo() : onOpenAuth('signup'))} className={`mt-auto flex items-center justify-between px-5 py-4 text-sm font-bold cursor-pointer ${p.dark ? 'mt-10 bg-white text-[#0a1230]' : 'mt-10 bg-[#0a1230] text-white'}`}>{p.cta}<ArrowRight className="h-4 w-4" /></button>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="bg-white px-5 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
          <div>
            <Reveal><Kicker n="09">Common Questions</Kicker></Reveal>
            <Reveal delay={0.05}><h2 className="mt-8 text-[clamp(2.4rem,5vw,4.6rem)] font-semibold leading-[.9] tracking-[-.06em]">Frequently asked questions.</h2></Reveal>
            <p className="mt-6 text-sm leading-7 text-black/55">Everything about the test, evaluation standards, scoring integrity, and credentials.</p>
            <div className="mt-10 bg-[#f4f1ea] p-6">
              <p className="text-sm font-semibold">Have another question?</p>
              {askSent ? <p className="mt-3 text-sm text-black/55">Thanks — our team will get back to you with guidance.</p> : (
                <form onSubmit={(e) => { e.preventDefault(); setAskSent(true); }} className="mt-4 space-y-3">
                  <textarea required rows={3} placeholder="Type your question" className="w-full resize-none border-b border-black/30 bg-transparent py-2 text-sm outline-none focus:border-[#1268e8]" />
                  <input required type="email" placeholder="Your email address" className="w-full border-b border-black/30 bg-transparent py-2 text-sm outline-none focus:border-[#1268e8]" />
                  <button className="mt-2 bg-[#0a1230] px-5 py-3 text-xs font-bold text-white cursor-pointer">Submit Question</button>
                </form>
              )}
            </div>
          </div>
          <div className="border-t border-black">
            {FAQ_ITEMS.map((item, i) => (
              <div key={item.q} className="border-b border-black/15">
                <button onClick={() => setFaq(faq === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-7 text-left cursor-pointer">
                  <span className="flex items-baseline gap-5"><span className="font-mono text-[10px] text-[#1268e8]">0{i + 1}</span><span className="text-xl font-semibold tracking-tight">{item.q}</span></span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition ${faq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>{faq === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-7 pl-9 text-sm leading-7 text-black/55">{item.a}</motion.p>}</AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="relative overflow-hidden bg-[#1268e8] px-5 py-24 text-white sm:px-10 sm:py-36">
        <div className="mx-auto max-w-[1400px]">
          <Kicker dark>Diagnostic Assessment</Kicker>
          <h2 className="mt-8 text-[clamp(3.2rem,9vw,9.5rem)] font-semibold leading-[.82] tracking-[-.08em]">Ready to understand<br />your AI readiness?</h2>
          <div className="mt-14 flex flex-col justify-between gap-8 border-t border-white/30 pt-8 lg:flex-row lg:items-center">
            <p className="max-w-xl text-base leading-7 text-white/75">Evaluate your real workplace capability, receive tailored learning recommendations, and earn a verified certificate. 40 questions · ~45 min · 100% Free.</p>
            <button onClick={() => onNavigate('assessment')} className="group flex items-center gap-8 bg-white px-8 py-5 text-sm font-bold text-[#0a1230] cursor-pointer">Start Free Assessment <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></button>
          </div>
        </div>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer className="bg-[#0a1230] px-5 pb-10 pt-20 text-white sm:px-10">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-14 border-b border-white/10 pb-14 lg:grid-cols-[1.2fr_2fr]">
            <div>
              <VivokiLogo variant="dark" size="md" />
              <p className="mt-6 max-w-sm text-sm leading-6 text-white/45">The objective diagnostic framework evaluating and building verified workforce capability across the four essential domains of enterprise AI readiness.</p>
              <p className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.2em] text-white/40"><span className="h-1.5 w-1.5 rounded-full bg-[#5be3a8]" />Diagnostic Engine Active · v2.4</p>
            </div>
            <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-4">
              {[
                ['Platform', [['AI Diagnostic', () => onNavigate('assessment')], ['4 Strategic Pillars', () => onNavigate('home', 'domains')], ['Simulations', () => onNavigate('simulations')]]],
                ['Who It’s For', [['Workforce Curriculum', () => onNavigate('learn')], ['Verify Credential', () => onNavigate('verify')], ['Organizations', () => onNavigate('organization')]]],
                ['Standards', [['Diagnostic Integrity', () => onNavigate('integrity')], ['LMS Guide', () => onNavigate('org-guide')], ['Enterprise Demo', onOpenDemo]]],
                ['Governance', [['Privacy Policy', () => onNavigate('privacy')], ['Terms of Service', () => onNavigate('terms')], ['Learner Portal', () => onOpenAuth('signin')]]],
              ].map(([title, links]) => (
                <div key={title as string}>
                  <p className="font-mono text-[10px] uppercase tracking-[.2em] text-white/35">{title as string}</p>
                  <ul className="mt-5 space-y-3">{(links as [string, () => void][]).map(([l, fn]) => <li key={l}><button onClick={fn} className="text-white/65 transition hover:text-white cursor-pointer">{l}</button></li>)}</ul>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-8 font-mono text-[9px] uppercase tracking-[.2em] text-white/30 sm:flex-row">
            <span>© 2026 Vivoki by IWIL Ignite. Built for verified workforce AI capability.</span>
            <span>AI Foundations · Functional AI · Compliance & Ethics · Security & Risk</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PlatformPage;
