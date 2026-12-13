import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy, Mic, Search, Send, ShieldCheck, X } from 'lucide-react';
import type { ActiveRoute } from './HeaderNav';
import { VivokiLogo } from './VivokiBrand';
import {
  DIAGNOSTIC_QUESTIONS,
  EIGHT_SCORING_PARAMETERS,
  FAQ_ITEMS,
  LTI_ENDPOINTS,
  ORG_SANDBOX_DATA,
  SAMPLE_CERTIFICATE,
  SIMULATION_SUITES,
} from '../data/vivokiData';

type Nav = (route: ActiveRoute, anchor?: string) => void;
interface Props {
  route: ActiveRoute;
  onNavigate: Nav;
  onOpenDemo: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

/* ───────────────────────── section index ───────────────────────── */

interface SectionMeta {
  id: ActiveRoute;
  name: string;
  line: string; // one plain sentence
  color: string; // glow + tile colour
}

export const SECTIONS: SectionMeta[] = [
  { id: 'assessment', name: 'The Test', line: '40 real work questions. Speak or type. About 45 minutes.', color: '#1f5eff' },
  { id: 'simulations', name: 'Simulations', line: 'Practise on realistic work emails for your own job.', color: '#0f8a5f' },
  { id: 'learn', name: 'Learning', line: 'Short stories, a voice tutor and one quick question a day.', color: '#ff5a1f' },
  { id: 'verify', name: 'Certificates', line: 'Check that any Vivoki certificate is real in seconds.', color: '#c9a227' },
  { id: 'integrity', name: 'Fair Testing', line: 'How we keep scores honest — and your data private.', color: '#8b8b8b' },
  { id: 'organization', name: 'For Teams', line: 'See where your whole team stands, department by department.', color: '#7b4dff' },
  { id: 'org-employee', name: 'Learner View', line: 'What an employee sees after the test.', color: '#00a3d9' },
  { id: 'org-guide', name: 'LMS Setup', line: 'Connect Vivoki to Moodle, Canvas or Google Classroom.', color: '#e0457b' },
];

const metaFor = (r: ActiveRoute) =>
  SECTIONS.find((s) => s.id === r || (s.id === 'organization' && r === 'org-hr'));

/* ───────────────────────── primitives ───────────────────────── */

const EASE = [0.22, 0.7, 0.2, 1] as const;

const Label: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.08em] ${className}`}>
    <span className="inline-block h-2 w-2 border-r-2 border-t-2 border-[#ff5a1f]" />
    {children}
  </span>
);

/** text that gets a soft coloured blur behind it on hover */
const Glow: React.FC<{ color: string; active?: boolean; children: React.ReactNode }> = ({ color, active, children }) => (
  <span className="group/glow relative inline-block">
    <span
      aria-hidden
      className={`pointer-events-none absolute -inset-x-6 -inset-y-3 rounded-full blur-2xl transition-opacity duration-500 ${active ? 'opacity-60' : 'opacity-0 group-hover:opacity-50 group-hover/glow:opacity-50'}`}
      style={{ background: color }}
    />
    <span className="relative">{children}</span>
  </span>
);

const Reveal: React.FC<{ children: React.ReactNode; className?: string; d?: number }> = ({ children, className, d = 0 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.8, delay: d, ease: EASE }}
  >
    {children}
  </motion.div>
);

const Btn: React.FC<{ onClick?: () => void; dark?: boolean; children: React.ReactNode; type?: 'submit' }> = ({ onClick, dark = true, children, type }) => (
  <button
    type={type ?? 'button'}
    onClick={onClick}
    className={`group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-semibold transition cursor-pointer ${
      dark ? 'bg-[#111] text-white hover:bg-[#1f5eff]' : 'border border-black/15 bg-white text-[#111] hover:border-black'
    }`}
  >
    {children}
    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
  </button>
);

/* ───────────────────────── tile previews (no stock art) ───────────────────────── */

const Preview: React.FC<{ id: ActiveRoute; big?: boolean }> = ({ id, big }) => {
  const s = metaFor(id)!;
  const pad = big ? 'p-8 sm:p-10' : 'p-6';
  const card = 'rounded-xl bg-white text-[#111] shadow-[0_20px_50px_-20px_rgba(0,0,0,.45)]';
  return (
    <div className={`relative h-full w-full overflow-hidden ${pad}`} style={{ background: s.color }}>
      {id === 'assessment' && (
        <>
          <span className="absolute -bottom-10 -right-4 text-[11rem] font-semibold leading-none tracking-[-.08em] text-white/15">40</span>
          <div className={`${card} relative max-w-[300px] p-5`}>
            <p className="text-[11px] text-black/45">Question 14 of 40</p>
            <p className="mt-2 text-sm font-semibold leading-5">How do you stop AI from inventing numbers in a summary?</p>
            <div className="mt-4 flex items-center gap-2 text-xs text-black/50">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#ff5a1f] text-white"><Mic className="h-3.5 w-3.5" /></span>
              Speak or type your answer
            </div>
          </div>
        </>
      )}
      {id === 'simulations' && (
        <div className={`${card} relative max-w-[320px] p-5`}>
          <div className="flex items-center justify-between text-[11px]"><span className="text-black/45">Inbox · HR</span><span className="rounded-full bg-[#ff5a1f] px-2 py-0.5 font-semibold text-white">Urgent</span></div>
          <p className="mt-2 text-sm font-semibold leading-5">AI screener rejected 14 candidates with career gaps.</p>
          <p className="mt-2 text-xs text-black/50">Shortlist due by 4 PM. What do you do?</p>
        </div>
      )}
      {id === 'learn' && (
        <div className="relative max-w-[320px] text-white">
          <p className="text-[11px] uppercase tracking-wider text-white/70">Rule of thumb</p>
          <p className={`mt-3 font-serif italic leading-[1.05] ${big ? 'text-5xl' : 'text-4xl'}`}>AI is a writer, not a calculator.</p>
        </div>
      )}
      {id === 'verify' && (
        <div className={`${card} relative max-w-[320px] border-4 border-double border-[#111] p-5`}>
          <p className="text-[10px] uppercase tracking-wider text-black/45">AI Readiness Certificate</p>
          <p className="mt-2 font-serif text-3xl italic">Sarah Jenkins</p>
          <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#0f8a5f]"><ShieldCheck className="h-3.5 w-3.5" />Verified · VVK-2026-CERT-9041</p>
        </div>
      )}
      {id === 'integrity' && (
        <div className="relative space-y-2" style={{ maxWidth: 280 }}>
          {[['Copy & paste', 'Blocked'], ['Tab switches', '0'], ['Your answers', 'Encrypted']].map(([a, b]) => (
            <div key={a} className="flex items-center justify-between rounded-lg bg-black/80 px-4 py-3 text-sm text-white"><span className="text-white/60">{a}</span><span className="font-semibold">{b}</span></div>
          ))}
        </div>
      )}
      {(id === 'organization' || id === 'org-hr') && (
        <div className="relative flex h-full max-h-[220px] items-end gap-2">
          {[86, 72, 58, 64, 81, 69].map((v, i) => (
            <div key={i} className="flex-1 rounded-t-md" style={{ height: `${v}%`, background: v < 65 ? '#ffb199' : 'rgba(255,255,255,.85)' }} />
          ))}
        </div>
      )}
      {id === 'org-employee' && (
        <div className={`${card} relative max-w-[300px] p-5`}>
          <p className="text-[11px] text-black/45">Alex Chen · Product Lead</p>
          <p className="mt-1 text-4xl font-semibold tracking-tight">86<span className="text-base text-black/40">/100</span></p>
          <div className="mt-3 flex gap-1">{[1, 1, 1, 0, 0, 0, 0].map((d, i) => <span key={i} className="h-2 flex-1 rounded-full" style={{ background: d ? '#ff5a1f' : '#eee' }} />)}</div>
          <p className="mt-2 text-[11px] text-black/45">3-day streak</p>
        </div>
      )}
      {id === 'org-guide' && (
        <div className="relative space-y-2 text-white">
          {['Moodle', 'Canvas', 'Google Classroom'].map((n) => (
            <div key={n} className="flex items-center justify-between rounded-lg border border-white/40 px-4 py-3 text-sm font-semibold" style={{ maxWidth: 280 }}>{n}<Check className="h-4 w-4" /></div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ───────────────────────── the hover list (maayasthra-style) ───────────────────────── */

const HoverList: React.FC<{ onNavigate: Nav; exclude?: ActiveRoute; title?: string }> = ({ onNavigate, exclude, title = 'Sections' }) => {
  const items = SECTIONS.filter((s) => s.id !== exclude);
  const [i, setI] = useState(0);
  const cur = items[i];
  return (
    <section className="bg-[#0c0c0d] px-5 py-20 text-white sm:px-10 sm:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex justify-end"><Label className="text-white">{title}</Label></div>
        <div className="mt-14 grid gap-10 lg:grid-cols-[.55fr_1fr] lg:gap-12">
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="aspect-[4/3] overflow-hidden rounded-md">
                <AnimatePresence mode="wait">
                  <motion.div key={cur.id} className="h-full" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
                    <Preview id={cur.id} big />
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="mt-5 text-sm text-white/50">{cur.name}</p>
              <p className="mt-1 text-lg">{cur.line}</p>
            </div>
          </div>
          <div onMouseLeave={() => undefined}>
            {items.map((s, k) => (
              <button
                key={s.id}
                onMouseEnter={() => setI(k)}
                onFocus={() => setI(k)}
                onClick={() => onNavigate(s.id)}
                className="group flex w-full items-center justify-between border-b border-white/15 py-5 text-left cursor-pointer sm:py-6"
              >
                <span className={`text-[clamp(2.4rem,5.6vw,5rem)] font-medium leading-[1] tracking-[-.05em] transition-all duration-500 ${i === k ? 'translate-x-4 text-white' : 'text-white/20'}`}>
                  <Glow color={s.color} active={i === k}>{s.name}</Glow>
                </span>
                <ArrowUpRight className={`h-8 w-8 shrink-0 transition ${i === k ? 'opacity-100' : 'opacity-0'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────────────────────── page frame ───────────────────────── */

interface Part { id: string; title: string }

const SectionHead: React.FC<{ route: ActiveRoute; title: string; intro: string; parts: Part[]; children?: React.ReactNode }> = ({ route, title, intro, parts, children }) => {
  const m = metaFor(route);
  const n = m ? SECTIONS.indexOf(m) + 1 : 0;
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return (
    <>
      <div className="mt-16 bg-[#0c0c0d] px-5 py-4 text-white sm:mt-[70px] sm:px-10">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between text-[11px] font-semibold uppercase tracking-[.08em]">
          <span className="text-white/60">{m ? m.name : title}</span>
          <span className="flex items-center gap-2"><span className="inline-block h-2 w-2 border-r-2 border-t-2 border-[#ff5a1f]" />{n ? `Section ${String(n).padStart(2, '0')} of ${String(SECTIONS.length).padStart(2, '0')}` : 'Vivoki'}</span>
        </div>
      </div>
      <header className="border-b border-black/10 px-5 sm:px-10">
        <div className="mx-auto grid max-w-[1400px] lg:grid-cols-[1.5fr_1fr]">
          <div className="py-14 sm:py-20 lg:border-r lg:border-black/10 lg:pr-16">
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }}
              className="max-w-[15ch] text-[clamp(2.8rem,6vw,5.6rem)] font-medium leading-[.95] tracking-[-.055em] text-[#111]">{title}</motion.h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-black/55">{intro}</p>
            {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
          </div>
          <nav className="pb-12 lg:py-20 lg:pl-14">
            <p className="text-[11px] font-semibold uppercase tracking-[.08em] text-black/35">On this page</p>
            <ul className="mt-5">
              {parts.map((p, k) => (
                <li key={p.id}>
                  <button onClick={() => jump(p.id)} className="group flex w-full items-center gap-4 border-b border-black/10 py-3 text-left text-[15px] font-medium text-black/50 transition hover:text-black cursor-pointer">
                    <span className="w-6 text-[11px] text-black/30">{String(k + 1).padStart(2, '0')}</span>
                    <Glow color={m?.color ?? '#1f5eff'}>{p.title}</Glow>
                    <ArrowDown className="ml-auto h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
};

/** one numbered block — short title, plain sentence, then content */
const Block: React.FC<{ id: string; n: number; title: string; text: string; tint?: boolean; children: React.ReactNode }> = ({ id, n, title, text, tint, children }) => (
  <section id={id} className={`scroll-mt-28 border-b border-black/10 px-5 py-20 sm:px-10 sm:py-28 ${tint ? 'bg-[#f6f6f4]' : 'bg-white'}`}>
    <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[.8fr_1.6fr] lg:gap-16">
      <Reveal>
        <span className="text-[11px] font-semibold text-black/35">{String(n).padStart(2, '0')}</span>
        <h2 className="mt-3 text-[clamp(1.9rem,3vw,2.8rem)] font-medium leading-[1.05] tracking-[-.045em] text-[#111]">{title}</h2>
        <p className="mt-4 max-w-sm text-base leading-7 text-black/55">{text}</p>
      </Reveal>
      <Reveal d={0.08} className="min-w-0">{children}</Reveal>
    </div>
  </section>
);

const Footer: React.FC<{ onNavigate: Nav; onOpenAuth: Props['onOpenAuth'] }> = ({ onNavigate, onOpenAuth }) => (
  <footer className="bg-[#f6f6f4] px-5 pb-10 pt-16 sm:px-10">
    <div className="mx-auto max-w-[1400px]">
      <div className="grid gap-12 border-b border-black/10 pb-12 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <VivokiLogo size="md" />
          <p className="mt-5 max-w-sm text-lg leading-7 text-[#111]">We show people and teams how ready they really are to use AI at work.</p>
          <div className="mt-6"><Btn onClick={() => onNavigate('assessment')}>Take the free test</Btn></div>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {[
            ['Explore', SECTIONS.slice(0, 4)],
            ['Organizations', SECTIONS.slice(4)],
          ].map(([h, list]) => (
            <div key={h as string}>
              <p className="text-sm font-semibold text-[#111]">{h as string}</p>
              <ul className="mt-4 space-y-2.5">{(list as SectionMeta[]).map((s) => <li key={s.id}><button onClick={() => onNavigate(s.id)} className="group text-sm text-black/55 hover:text-black cursor-pointer"><Glow color={s.color}>{s.name}</Glow></button></li>)}</ul>
            </div>
          ))}
          <div>
            <p className="text-sm font-semibold text-[#111]">Company</p>
            <ul className="mt-4 space-y-2.5 text-sm text-black/55">
              <li><button onClick={() => onNavigate('platform')} className="hover:text-black cursor-pointer">All sections</button></li>
              <li><button onClick={() => onOpenAuth('signin')} className="hover:text-black cursor-pointer">Sign in</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-black cursor-pointer">Privacy</button></li>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-black cursor-pointer">Terms</button></li>
            </ul>
          </div>
        </div>
      </div>
      <p className="pt-6 text-xs text-black/40">© 2026 Vivoki by IWIL Ignite. All rights reserved.</p>
    </div>
  </footer>
);

/* ═════════════════════════ PAGES ═════════════════════════ */

/* ── hub: every section in one place ── */
const Hub: React.FC<Props> = ({ onNavigate, onOpenDemo }) => (
  <>
    <SectionHead route="platform" title="Everything inside Vivoki." intro="Eight sections, each one simple. Pick where you want to go — the test, practice, learning, certificates, or tools for your team."
      parts={[{ id: 'hub-list', title: 'Browse sections' }, { id: 'hub-grid', title: 'See them all' }, { id: 'hub-faq', title: 'Quick answers' }]}>
      <Btn onClick={() => onNavigate('assessment')}>Take the free test</Btn>
      <Btn dark={false} onClick={onOpenDemo}>Book a team demo</Btn>
    </SectionHead>
    <div id="hub-list" className="scroll-mt-16"><HoverList onNavigate={onNavigate} /></div>
    <section id="hub-grid" className="scroll-mt-24 bg-white px-5 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-4 md:grid-cols-2">
          {SECTIONS.map((s, k) => (
            <Reveal key={s.id} d={(k % 2) * 0.06}>
              <button onClick={() => onNavigate(s.id)} className="group block w-full text-left cursor-pointer">
                <div className="aspect-[16/10] overflow-hidden rounded-md"><div className="h-full transition duration-700 group-hover:scale-[1.03]"><Preview id={s.id} big /></div></div>
                <div className="mt-2 flex items-center justify-between rounded-md bg-[#f6f6f4] px-5 py-4">
                  <div><p className="text-xl font-medium tracking-[-.03em] text-[#111]">{s.name}</p><p className="mt-0.5 text-sm text-black/50">{s.line}</p></div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-black/30 transition group-hover:text-black" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
    <Faq id="hub-faq" n={3} />
  </>
);

const Faq: React.FC<{ id: string; n: number }> = ({ id, n }) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Block id={id} n={n} title="Quick answers" text="The things people ask us most, answered simply." tint>
      <div className="border-t border-black/15">
        {FAQ_ITEMS.map((f, i) => (
          <div key={f.q} className="border-b border-black/15">
            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer">
              <span className="text-xl font-medium tracking-[-.02em] text-[#111]">{f.q}</span>
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-black/20 text-lg transition ${open === i ? 'rotate-45 bg-[#111] text-white' : ''}`}>+</span>
            </button>
            <AnimatePresence>{open === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-6 pr-12 text-base leading-7 text-black/60">{f.a}</motion.p>}</AnimatePresence>
          </div>
        ))}
      </div>
    </Block>
  );
};

/* ── 01 the test ── */
const AssessmentPage: React.FC<Props> = ({ onNavigate, onOpenAuth }) => {
  const [qi, setQi] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const mcq = DIAGNOSTIC_QUESTIONS.filter((q) => q.options);
  const q = mcq[qi];
  return (
    <>
      <SectionHead route="assessment" title="A test that feels like real work." intro="40 questions about everyday situations at work. Answer by speaking or typing. It takes about 45 minutes and it's free."
        parts={[{ id: 'a-how', title: 'How it works' }, { id: 'a-try', title: 'Try a question' }, { id: 'a-score', title: 'Your score' }, { id: 'a-get', title: 'What you get' }]}>
        <Btn onClick={() => onOpenAuth('signup')}>Start the test</Btn>
      </SectionHead>

      <Block id="a-how" n={1} title="How it works" text="No trick questions. Each one is a situation you could really face at work.">
        <div className="grid gap-px overflow-hidden rounded-md bg-black/10 sm:grid-cols-2">
          {[
            ['40', 'questions', 'Real situations: summarizing reports, handling customer data, checking AI answers.'],
            ['~45', 'minutes', 'Your progress saves on its own, so you can take a break.'],
            ['2', 'ways to answer', 'Pick an option, or speak your answer out loud. We turn speech into text.'],
            ['$0', 'to take it', 'The full test, your score and your certificate are free.'],
          ].map(([big, small, body]) => (
            <div key={small} className="bg-white p-7">
              <p className="text-5xl font-medium tracking-[-.05em] text-[#111]">{big}<span className="ml-2 text-base tracking-normal text-black/40">{small}</span></p>
              <p className="mt-3 text-sm leading-6 text-black/55">{body}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block id="a-try" n={2} title="Try a question" text="These are real questions from the test. Pick an answer to see why it's right or wrong." tint>
        <div className="rounded-md bg-white p-6 sm:p-9">
          <div className="flex items-center justify-between text-xs text-black/45">
            <span>Sample {qi + 1} of {mcq.length} · {q.title}</span>
            <div className="flex gap-1">{mcq.map((_, k) => <span key={k} className={`h-1.5 w-6 rounded-full ${k === qi ? 'bg-[#111]' : 'bg-black/10'}`} />)}</div>
          </div>
          <p className="mt-5 text-xl font-medium leading-8 text-[#111]">{q.scenario}</p>
          <div className="mt-6 space-y-2">
            {q.options!.map((o, n) => {
              const done = pick !== null;
              const mine = pick === o.id;
              return (
                <button key={o.id} disabled={done} onClick={() => setPick(o.id)}
                  className={`flex w-full gap-4 rounded-md border p-4 text-left text-[15px] leading-6 transition ${!done ? 'border-black/10 hover:border-black cursor-pointer' : o.isCorrect ? 'border-[#0f8a5f] bg-[#0f8a5f]/[.07]' : mine ? 'border-[#ff5a1f] bg-[#ff5a1f]/[.07]' : 'border-black/5 opacity-40'}`}>
                  <span className="mt-0.5 text-sm font-semibold text-black/35">{String.fromCharCode(65 + n)}</span>
                  <span className="flex-1">{o.text}{done && (mine || o.isCorrect) && <span className="mt-2 block text-sm text-black/55">{o.feedback}</span>}</span>
                  {done && o.isCorrect && <Check className="h-5 w-5 shrink-0 text-[#0f8a5f]" />}
                  {done && mine && !o.isCorrect && <X className="h-5 w-5 shrink-0 text-[#ff5a1f]" />}
                </button>
              );
            })}
          </div>
          {pick && (
            <div className="mt-6 flex justify-end">
              <Btn dark={false} onClick={() => { setPick(null); setQi((qi + 1) % mcq.length); }}>Next question</Btn>
            </div>
          )}
        </div>
      </Block>

      <Block id="a-score" n={3} title="Your score" text="You get one number out of 100, plus a score for each of four areas — so you know exactly what to work on.">
        <div className="rounded-md bg-[#0c0c0d] p-7 text-white sm:p-10">
          <div className="flex items-end justify-between border-b border-white/10 pb-6">
            <p className="text-7xl font-medium tracking-[-.06em]">78<span className="text-xl text-white/40">/100</span></p>
            <p className="text-right"><span className="text-lg">Proficient</span><br /><span className="text-sm text-white/45">Ready for work</span></p>
          </div>
          <div className="mt-7 space-y-5">
            {SAMPLE_CERTIFICATE.domains.map((d, k) => (
              <div key={d.label}>
                <div className="flex justify-between text-sm"><span>{d.label}</span><span className="text-white/60">{d.score}%</span></div>
                <div className="mt-2 h-1.5 rounded-full bg-white/10"><motion.div className="h-full rounded-full" style={{ background: d.score < 75 ? '#ff5a1f' : '#fff' }} initial={{ width: 0 }} whileInView={{ width: `${d.score}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: k * 0.1 }} /></div>
              </div>
            ))}
          </div>
          <p className="mt-7 text-sm text-white/55">Lowest area here is <span className="text-[#ff8a5f]">Compliance & Ethics</span> — so that's where your learning starts.</p>
        </div>
      </Block>

      <Block id="a-get" n={4} title="What you get" text="Everything below is yours when you finish — free." tint>
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['Your score report', 'One overall score and four area scores, with plain notes on each.', () => onNavigate('assessment', 'a-score')],
            ['A learning plan', 'Short lessons picked for your weakest area first.', () => onNavigate('learn')],
            ['A certificate', 'With a public link anyone can use to check it.', () => onNavigate('verify')],
          ].map(([t, b, fn]) => (
            <button key={t as string} onClick={fn as () => void} className="group rounded-md bg-white p-6 text-left cursor-pointer">
              <p className="text-lg font-medium text-[#111]"><Glow color="#1f5eff">{t as string}</Glow></p>
              <p className="mt-2 text-sm leading-6 text-black/55">{b as string}</p>
              <ArrowUpRight className="mt-6 h-5 w-5 text-black/30 transition group-hover:text-black" />
            </button>
          ))}
        </div>
      </Block>
    </>
  );
};

/* ── 02 simulations ── */
const SimulationsPage: React.FC<Props> = () => {
  const [si, setSi] = useState(0);
  const [ri, setRi] = useState(0);
  const [choice, setChoice] = useState<string | null>(null);
  const suite = SIMULATION_SUITES[si];
  const role = suite.roles[Math.min(ri, suite.roles.length - 1)];
  const sample = role.interactiveSample;
  const total = SIMULATION_SUITES.reduce((a, s) => a + s.scenarioCount, 0);
  return (
    <>
      <SectionHead route="simulations" title="Practise on real work emails." intro={`${total} realistic situations across ${SIMULATION_SUITES.length} job areas. Read the email, decide what to do, and see what happens next.`}
        parts={[{ id: 's-pick', title: 'Pick your job area' }, { id: 's-try', title: 'Try one now' }, { id: 's-why', title: 'Why it works' }]} />

      <section id="s-pick" className="scroll-mt-28 bg-[#0c0c0d] px-5 py-20 text-white sm:px-10 sm:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[.6fr_1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="text-[11px] font-semibold text-white/35">01</span>
            <h2 className="mt-3 text-[clamp(1.9rem,3vw,2.8rem)] font-medium leading-[1.05] tracking-[-.045em]">Pick your job area</h2>
            <AnimatePresence mode="wait">
              <motion.div key={suite.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <p className="mt-5 max-w-md text-base leading-7 text-white/60">{suite.description}</p>
                <p className="mt-6 text-sm text-white/40">{suite.roleCount} roles · {suite.scenarioCount} scenarios</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {suite.roles.map((r, k) => (
                    <button key={r.id} onClick={() => { setRi(k); setChoice(null); }} className={`rounded-full border px-4 py-2 text-sm transition cursor-pointer ${k === ri ? 'border-white bg-white text-black' : 'border-white/20 text-white/70 hover:border-white'}`}>{r.name}</button>
                  ))}
                </div>
                <ul className="mt-6 space-y-1.5 text-sm text-white/50">{role.featuredScenarios.map((f) => <li key={f}>— {f}</li>)}</ul>
              </motion.div>
            </AnimatePresence>
          </div>
          <div>
            {SIMULATION_SUITES.map((s, k) => (
              <button key={s.id} onMouseEnter={() => { setSi(k); setRi(0); setChoice(null); }} onClick={() => { setSi(k); setRi(0); setChoice(null); document.getElementById('s-try')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="flex w-full items-center justify-between border-b border-white/15 py-5 text-left cursor-pointer">
                <span className={`text-[clamp(2rem,4.4vw,4rem)] font-medium leading-[1] tracking-[-.05em] transition-all duration-500 ${si === k ? 'translate-x-3 text-white' : 'text-white/20'}`}>
                  <Glow color={s.accentColor} active={si === k}>{s.name.replace(' Workplace AI Suite', '').replace(' Suite', '')}</Glow>
                </span>
                <span className={`text-sm transition ${si === k ? 'text-white/60' : 'text-white/0'}`}>{s.scenarioCount} scenarios</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Block id="s-try" n={2} title="Try one now" text={`A real scenario for ${role.name}. Pick what you'd do — there's no penalty here.`} tint>
        <div className="overflow-hidden rounded-md bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 px-6 py-4 text-sm">
            <span className="text-black/50">From: {sample.sender}</span>
            <span className="rounded-full bg-[#ff5a1f] px-3 py-1 text-xs font-semibold text-white">{sample.urgency}</span>
          </div>
          <div className="p-6 sm:p-9">
            <p className="text-xl font-medium leading-8 text-[#111]">{sample.subject}</p>
            <p className="mt-4 text-[15px] leading-7 text-black/60">{sample.excerpt}</p>
            <p className="mt-6 rounded-md bg-[#f6f6f4] p-4 text-[15px] font-medium leading-7">{sample.dilemma}</p>
            <div className="mt-6 space-y-2">
              {sample.choices.map((c) => {
                const done = choice !== null;
                const mine = choice === c.id;
                return (
                  <button key={c.id} disabled={done} onClick={() => setChoice(c.id)}
                    className={`block w-full rounded-md border p-4 text-left text-[15px] leading-6 transition ${!done ? 'border-black/10 hover:border-black cursor-pointer' : c.isOptimal ? 'border-[#0f8a5f] bg-[#0f8a5f]/[.07]' : mine ? 'border-[#ff5a1f] bg-[#ff5a1f]/[.07]' : 'border-black/5 opacity-40'}`}>
                    {c.label}
                    {done && (mine || c.isOptimal) && <span className="mt-2 block text-sm text-black/55">{c.isOptimal ? 'Best choice. ' : 'What happens: '}{c.impact}</span>}
                  </button>
                );
              })}
            </div>
            {choice && <button onClick={() => setChoice(null)} className="mt-5 text-sm font-semibold text-[#1f5eff] cursor-pointer">Try again</button>}
          </div>
        </div>
      </Block>

      <Block id="s-why" n={3} title="Why it works" text="Reading about AI is easy. Making the right call under a deadline is the real skill.">
        <div className="grid gap-px overflow-hidden rounded-md bg-black/10 sm:grid-cols-3">
          {[['Real pressure', 'Deadlines and urgent emails, just like a normal workday.'], ['Your actual job', 'Scenarios written for HR, finance, sales, engineering and more.'], ['Instant feedback', 'See the result of each choice right away, and why.']].map(([t, b]) => (
            <div key={t} className="bg-white p-7"><p className="text-lg font-medium text-[#111]">{t}</p><p className="mt-2 text-sm leading-6 text-black/55">{b}</p></div>
          ))}
        </div>
      </Block>
    </>
  );
};

/* ── 03 learning ── */
const LearnPage: React.FC<Props> = ({ onOpenAuth }) => {
  const [msgs, setMsgs] = useState([{ me: false, t: 'Hi! I’m your AI tutor. Ask me anything about using AI safely at work.' }]);
  const [inp, setInp] = useState('');
  const send = () => {
    if (!inp.trim()) return;
    setMsgs((m) => [...m, { me: true, t: inp }, { me: false, t: 'Good question. Simple rule: never paste names, emails or numbers about real people into a public AI tool. Remove them first, or use your company’s approved AI.' }]);
    setInp('');
  };
  return (
    <>
      <SectionHead route="learn" title="Learn through stories, not slides." intro="Short lessons that follow two coworkers, Maya and Alex, through everyday AI problems. Then practise out loud with a voice tutor."
        parts={[{ id: 'l-story', title: 'A lesson, start to finish' }, { id: 'l-path', title: 'Your learning plan' }, { id: 'l-tutor', title: 'Talk to the tutor' }]}>
        <Btn onClick={() => onOpenAuth('signup')}>Start learning</Btn>
      </SectionHead>

      <Block id="l-story" n={1} title="A lesson, start to finish" text="Each one is a 10-minute read with one clear rule you can use the next day.">
        <div className="overflow-hidden rounded-md border border-black/10">
          <div className="bg-[#ff5a1f] p-7 text-white sm:p-10">
            <p className="text-sm text-white/80">Lesson · When to trust AI (and when not to)</p>
            <p className="mt-5 max-w-2xl font-serif text-[clamp(1.5rem,2.6vw,2.2rem)] italic leading-snug">“Maya’s manager asks her to use AI to explain why quarterly profits dropped. AI is great at writing — but it can quietly get numbers wrong. So Maya checks every figure before it goes to the executives.”</p>
            <p className="mt-6 text-sm text-white/80">— Maya, Finance & Reporting Lead</p>
          </div>
          <div className="grid sm:grid-cols-3">
            <div className="bg-[#111] p-6 text-white"><p className="text-xs text-white/50">The rule</p><p className="mt-2 text-lg font-medium">AI is a writer, not a calculator.</p></div>
            <div className="border-b border-black/10 p-6 sm:border-b-0 sm:border-r"><p className="text-xs text-[#0f8a5f]">Good for</p><p className="mt-2 text-sm">Summarizing notes and drafting emails.</p></div>
            <div className="p-6"><p className="text-xs text-[#ff5a1f]">Not good for</p><p className="mt-2 text-sm">Adding up money or dates without a human check.</p></div>
          </div>
        </div>
      </Block>

      <Block id="l-path" n={2} title="Your learning plan" text="Lessons are picked from your test results. Weakest area first." tint>
        <div className="rounded-md bg-white">
          {ORG_SANDBOX_DATA.learnerDemo.modules.map((m) => (
            <div key={m.code} className="grid items-center gap-3 border-b border-black/10 p-5 last:border-0 sm:grid-cols-[1fr_200px_120px] sm:p-6">
              <p className="font-medium text-[#111]">{m.title.split(':')[1]?.trim() ?? m.title}<span className="block text-sm font-normal text-black/45">{m.title.split(':')[0]}</span></p>
              <div className="h-1.5 rounded-full bg-black/10"><div className="h-full rounded-full bg-[#111]" style={{ width: `${m.progress}%` }} /></div>
              <p className={`text-sm sm:text-right ${m.status === 'Recommended Next' ? 'font-semibold text-[#ff5a1f]' : 'text-black/50'}`}>{m.status === 'Recommended Next' ? 'Up next' : m.status}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block id="l-tutor" n={3} title="Talk to the tutor" text="Ask a question by typing — in the app you can also speak. Answer one question a day to keep a streak.">
        <div className="overflow-hidden rounded-md bg-[#0c0c0d] text-white">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 text-sm"><span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-[#00d68f]" />AI tutor</span><span className="text-white/40">7-day streak</span></div>
          <div className="max-h-[320px] space-y-3 overflow-y-auto p-6">
            {msgs.map((m, k) => <p key={k} className={`max-w-[80%] rounded-2xl px-4 py-3 text-[15px] leading-6 ${m.me ? 'ml-auto bg-white text-black' : 'bg-white/10'}`}>{m.t}</p>)}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex gap-2 border-t border-white/10 p-4">
            <input value={inp} onChange={(e) => setInp(e.target.value)} placeholder="e.g. Can I paste a client email into ChatGPT?" className="flex-1 rounded-full bg-white/10 px-5 py-3 text-sm outline-none placeholder:text-white/35" />
            <button className="grid h-11 w-11 place-items-center rounded-full bg-white text-black cursor-pointer" aria-label="Send"><Send className="h-4 w-4" /></button>
          </form>
        </div>
      </Block>
    </>
  );
};

/* ── 04 certificates ── */
const VerifyPage: React.FC<Props> = () => {
  const [q, setQ] = useState(SAMPLE_CERTIFICATE.id);
  const [state, setState] = useState<'ok' | 'none' | null>('ok');
  const [copied, setCopied] = useState(false);
  const c = SAMPLE_CERTIFICATE;
  return (
    <>
      <SectionHead route="verify" title="Is this certificate real?" intro="Type the certificate ID printed on any Vivoki certificate. You'll see who earned it, their score, and that the test was taken fairly."
        parts={[{ id: 'v-check', title: 'Check a certificate' }, { id: 'v-what', title: 'What the check shows' }]} />

      <Block id="v-check" n={1} title="Check a certificate" text="Try the sample ID that's already filled in, or type a different one.">
        <form onSubmit={(e) => { e.preventDefault(); setState(q.trim().toUpperCase() === c.id ? 'ok' : 'none'); }} className="flex gap-2 rounded-full border border-black/15 p-1.5">
          <Search className="ml-4 h-5 w-5 self-center text-black/35" />
          <input value={q} onChange={(e) => setQ(e.target.value)} className="min-w-0 flex-1 bg-transparent px-2 text-base outline-none" placeholder="VVK-2026-CERT-0000" />
          <button className="rounded-full bg-[#111] px-6 py-3 text-sm font-semibold text-white cursor-pointer">Check</button>
        </form>
        <AnimatePresence mode="wait">
          {state === 'ok' && (
            <motion.div key="ok" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 rounded-md border-4 border-double border-[#111] p-7 sm:p-10">
              <p className="flex items-center gap-2 text-sm font-semibold text-[#0f8a5f]"><ShieldCheck className="h-4 w-4" />Real certificate · {c.integrityStatus}</p>
              <p className="mt-6 font-serif text-[clamp(2.4rem,5vw,4rem)] italic leading-none">{c.recipient}</p>
              <p className="mt-3 text-black/55">{c.track}</p>
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-black/10 pt-6 sm:grid-cols-4">
                {[['Score', `${c.overallScore}/100`], ['Level', c.band], ['Ranking', c.percentile], ['Issued', c.issuedDate]].map(([k, v]) => <div key={k}><p className="text-xs text-black/45">{k}</p><p className="mt-1 font-medium">{v}</p></div>)}
              </div>
              <button type="button" onClick={() => { navigator.clipboard?.writeText(`https://vivoki.ai/verify/${c.id}`); setCopied(true); setTimeout(() => setCopied(false), 1500); }} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#1f5eff] cursor-pointer">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{copied ? 'Link copied' : 'Copy share link'}
              </button>
            </motion.div>
          )}
          {state === 'none' && (
            <motion.div key="none" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 rounded-md bg-[#ff5a1f]/[.08] p-6">
              <p className="font-medium text-[#c23d0f]">We couldn't find that ID.</p>
              <p className="mt-1 text-sm text-black/60">Check for typos. IDs look like VVK-2026-CERT-9041.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </Block>

      <Block id="v-what" n={2} title="What the check shows" text="Employers see the same thing you do — nothing more." tint>
        <div className="grid gap-4 sm:grid-cols-2">
          {c.domains.map((d) => (
            <div key={d.label} className="rounded-md bg-white p-6">
              <div className="flex items-baseline justify-between"><p className="font-medium">{d.label}</p><p className="text-3xl font-medium tracking-tight">{d.score}</p></div>
              <div className="mt-4 h-1.5 rounded-full bg-black/10"><div className="h-full rounded-full bg-[#111]" style={{ width: `${d.score}%` }} /></div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-black/50">Signed by {c.signedBy}, {c.signerTitle}.</p>
      </Block>
    </>
  );
};

/* ── 05 fair testing ── */
const IntegrityPage: React.FC<Props> = () => (
  <>
    <SectionHead route="integrity" title="Fair scores. Private answers." intro="A certificate only matters if nobody can fake it. Here's exactly what we watch during the test, how we score, and what we never do with your data."
      parts={[{ id: 'i-watch', title: 'What we watch' }, { id: 'i-score', title: 'How we score' }, { id: 'i-data', title: 'Your data' }]} />
    <Block id="i-watch" n={1} title="What we watch" text="Only what's needed to keep the test fair. No camera, no screen recording.">
      <div className="grid gap-px overflow-hidden rounded-md bg-black/10 sm:grid-cols-2">
        {[['Tab switches', 'We count when you leave the test window.'], ['Copy & paste', 'Turned off inside the test.'], ['Pasted AI text', 'We spot text that was pasted in from somewhere else.'], ['On your certificate', 'Every certificate shows whether the test was clean.']].map(([t, b]) => (
          <div key={t} className="bg-white p-7"><p className="text-lg font-medium">{t}</p><p className="mt-2 text-sm leading-6 text-black/55">{b}</p></div>
        ))}
      </div>
    </Block>
    <Block id="i-score" n={2} title="How we score" text="Three simple layers. The same answer always gets the same score." tint>
      <ol className="space-y-3">
        {[['Multiple-choice answers', 'Checked against an answer key reviewed by a professional.'], ['Spoken & written answers', 'Scored by AI against a clear guide, on the 8 points below.'], ['Your final level', 'Fixed rules turn the scores into a level: Foundation, Developing or Proficient.']].map(([t, b], k) => (
          <li key={t} className="flex gap-5 rounded-md bg-white p-6"><span className="text-3xl font-medium text-black/20">{k + 1}</span><div><p className="text-lg font-medium">{t}</p><p className="mt-1 text-sm leading-6 text-black/55">{b}</p></div></li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap gap-2">{EIGHT_SCORING_PARAMETERS.map((p) => <span key={p.name} title={p.description} className="rounded-full border border-black/15 bg-white px-4 py-2 text-sm">{p.name}</span>)}</div>
    </Block>
    <Block id="i-data" n={3} title="Your data" text="Plain promises.">
      <ul className="border-t border-black/15">
        {['Your answers are encrypted, stored and sent securely.', 'We never sell your data.', 'We never use your answers to train public AI models.', 'We follow GDPR, Canada’s PIPEDA and Quebec Law 25.'].map((t) => (
          <li key={t} className="flex items-center gap-4 border-b border-black/15 py-5 text-lg"><Check className="h-5 w-5 shrink-0 text-[#0f8a5f]" />{t}</li>
        ))}
      </ul>
    </Block>
  </>
);

/* ── 06 for teams ── */
const TeamsPage: React.FC<Props> = ({ onOpenDemo }) => {
  const d = ORG_SANDBOX_DATA;
  const [email, setEmail] = useState('');
  const [invited, setInvited] = useState<string[]>(['maya.patel@xyztech.io']);
  return (
    <>
      <SectionHead route="organization" title="See where your whole team stands." intro="Everyone takes the same test. You get one clear dashboard: who's ready, which teams need help, and what to train next."
        parts={[{ id: 't-dash', title: 'The dashboard' }, { id: 't-groups', title: 'Teams & groups' }, { id: 't-invite', title: 'Invite people' }, { id: 't-price', title: 'Pricing' }]}>
        <Btn onClick={onOpenDemo}>Book a team demo</Btn>
      </SectionHead>

      <Block id="t-dash" n={1} title="The dashboard" text={`A sample company, ${d.companyName}, with ${d.licensedSeats} seats.`}>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md bg-black/10 lg:grid-cols-4">
          {[['Average score', d.avgReadinessScore], ['Tests finished', d.assessmentsCompleted], ['Finish rate', `${d.completionRate}%`], ['Seats used', `${d.assignedSeats}/${d.licensedSeats}`]].map(([k, v]) => (
            <div key={k as string} className="bg-white p-6"><p className="text-sm text-black/50">{k}</p><p className="mt-2 text-4xl font-medium tracking-[-.04em]">{v}</p></div>
          ))}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-md bg-[#f6f6f4] p-6">
            <p className="text-sm font-medium">Score by area</p>
            <div className="mt-5 space-y-4">{d.domainBreakdown.map((x) => <div key={x.name}><div className="flex justify-between text-sm"><span className="text-black/60">{x.name}</span><span>{x.score}</span></div><div className="mt-1.5 h-1.5 rounded-full bg-black/10"><div className="h-full rounded-full bg-[#111]" style={{ width: `${x.score}%` }} /></div></div>)}</div>
          </div>
          <div className="rounded-md bg-[#f6f6f4] p-6">
            <p className="text-sm font-medium">How ready people are</p>
            <div className="mt-5 flex h-4 overflow-hidden rounded-full">{d.readinessDistribution.map((r, k) => <div key={r.band} style={{ width: `${r.pct}%`, background: ['#111', '#7b4dff', '#ff5a1f'][k] }} />)}</div>
            <ul className="mt-5 space-y-2.5">{d.readinessDistribution.map((r, k) => <li key={r.band} className="flex items-center justify-between text-sm"><span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: ['#111', '#7b4dff', '#ff5a1f'][k] }} />{r.band}</span><span className="text-black/50">{r.count} people · {r.pct}%</span></li>)}</ul>
          </div>
        </div>
      </Block>

      <Block id="t-groups" n={2} title="Teams & groups" text="Group people however you like — by department, by intake, by region." tint>
        <div className="rounded-md bg-white">
          {d.cohorts.map((c) => (
            <div key={c.name} className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-black/10 p-5 last:border-0 sm:grid-cols-[1fr_120px_120px_110px] sm:p-6">
              <p className="font-medium">{c.name}</p>
              <p className="hidden text-sm text-black/50 sm:block">{c.members} people</p>
              <p className="hidden text-sm sm:block">Avg {c.avgScore}</p>
              <span className={`justify-self-end rounded-full px-3 py-1 text-xs font-semibold ${c.status === 'Active' ? 'bg-[#0f8a5f]/10 text-[#0f8a5f]' : 'bg-[#ff5a1f]/10 text-[#c23d0f]'}`}>{c.status}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block id="t-invite" n={3} title="Invite people" text="Send a sign-in link by email. No passwords to set up.">
        <form onSubmit={(e) => { e.preventDefault(); if (email.includes('@')) { setInvited([email, ...invited]); setEmail(''); } }} className="flex gap-2 rounded-full border border-black/15 p-1.5">
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="name@company.com" className="min-w-0 flex-1 bg-transparent px-5 text-base outline-none" />
          <button className="rounded-full bg-[#111] px-6 py-3 text-sm font-semibold text-white cursor-pointer">Send invite</button>
        </form>
        <ul className="mt-5">{invited.map((e) => <li key={e} className="flex items-center justify-between border-b border-black/10 py-3 text-sm"><span>{e}</span><span className="text-[#0f8a5f]">Invite sent</span></li>)}</ul>
      </Block>

      <Block id="t-price" n={4} title="Pricing" text="Simple and per person." tint>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-md bg-white p-7"><p className="text-sm text-black/50">Individuals</p><p className="mt-3 text-6xl font-medium tracking-[-.05em]">$9</p><p className="mt-2 text-sm text-black/55">per person for a full job track. Students & universities $3. The basic test is free.</p></div>
          <div className="rounded-md bg-[#111] p-7 text-white"><p className="text-sm text-white/50">Organizations</p><p className="mt-3 text-6xl font-medium tracking-[-.05em]">$7</p><p className="mt-2 text-sm text-white/60">per person in team packs, with the dashboard included.</p><div className="mt-6"><button onClick={onOpenDemo} className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black cursor-pointer">Book a demo <ArrowRight className="h-4 w-4" /></button></div></div>
        </div>
      </Block>
    </>
  );
};

/* ── 07 learner view ── */
const LearnerPage: React.FC<Props> = ({ onNavigate }) => {
  const l = ORG_SANDBOX_DATA.learnerDemo;
  return (
    <>
      <SectionHead route="org-employee" title="What a learner sees." intro={`After the test, each person gets their own simple dashboard. Here's ${l.name}'s.`}
        parts={[{ id: 'e-today', title: 'At a glance' }, { id: 'e-plan', title: 'Their lessons' }]}>
        <Btn dark={false} onClick={() => onNavigate('organization')}>See the team view</Btn>
      </SectionHead>
      <Block id="e-today" n={1} title="At a glance" text="Score, streak and points — nothing else to figure out.">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-md bg-[#00a3d9] p-7 text-white"><p className="text-sm text-white/75">Readiness</p><p className="mt-2 text-6xl font-medium tracking-[-.05em]">{l.readiness}</p></div>
          <div className="rounded-md bg-[#f6f6f4] p-7"><p className="text-sm text-black/50">Daily streak</p><p className="mt-2 text-6xl font-medium tracking-[-.05em]">{l.streakDays}<span className="text-lg text-black/40"> days</span></p></div>
          <div className="rounded-md bg-[#f6f6f4] p-7"><p className="text-sm text-black/50">Points</p><p className="mt-2 text-6xl font-medium tracking-[-.05em]">{l.xp.toLocaleString()}</p></div>
        </div>
        <p className="mt-5 text-sm text-black/50">{l.name} · {l.role}</p>
      </Block>
      <Block id="e-plan" n={2} title="Their lessons" text="Done, in progress, and what's next." tint>
        <div className="space-y-2">
          {l.modules.map((m) => (
            <div key={m.code} className="flex items-center gap-5 rounded-md bg-white p-5">
              <div className="relative h-12 w-12 shrink-0">
                <svg viewBox="0 0 36 36" className="h-12 w-12 -rotate-90"><circle cx="18" cy="18" r="15" fill="none" stroke="#eee" strokeWidth="4" /><circle cx="18" cy="18" r="15" fill="none" stroke={m.progress === 100 ? '#0f8a5f' : '#111'} strokeWidth="4" strokeDasharray={`${(m.progress / 100) * 94.2} 94.2`} /></svg>
                <span className="absolute inset-0 grid place-items-center text-[10px] font-semibold">{m.progress}</span>
              </div>
              <p className="flex-1 font-medium">{m.title}</p>
              <span className="hidden text-sm text-black/45 sm:block">{m.status}</span>
            </div>
          ))}
        </div>
      </Block>
    </>
  );
};

/* ── 08 LMS setup ── */
const GuidePage: React.FC<Props> = () => {
  const [tab, setTab] = useState<'Moodle' | 'Canvas' | 'Google Classroom'>('Moodle');
  const [copied, setCopied] = useState<string | null>(null);
  const steps: Record<string, string[]> = {
    Moodle: ['Go to Site administration → Plugins → External tool → Manage tools.', 'Choose “Configure a tool manually” and pick LTI 1.3.', 'Paste the Vivoki links from below.', 'Turn on grade sync so scores appear in your gradebook.'],
    Canvas: ['Go to Admin → Developer Keys → add an LTI key.', 'Paste the Vivoki links from below.', 'Turn on grade and roster sync.', 'Add the Client ID under Settings → Apps in any course.'],
    'Google Classroom': ['Turn on Google sign-in in your Vivoki organization settings.', 'Import your Classroom roster with one click.', 'Post the test and lessons straight to your class stream.'],
  };
  return (
    <>
      <SectionHead route="org-guide" title="Connect Vivoki to your LMS." intro="Scores and lessons show up inside the tools your school or company already uses. Setup takes about 10 minutes."
        parts={[{ id: 'g-steps', title: 'Step by step' }, { id: 'g-links', title: 'Links to paste' }]} />
      <Block id="g-steps" n={1} title="Step by step" text="Pick your system.">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(steps) as (keyof typeof steps)[]).map((k) => (
            <button key={k} onClick={() => setTab(k as typeof tab)} className={`rounded-full border px-5 py-2.5 text-sm font-medium transition cursor-pointer ${tab === k ? 'border-[#111] bg-[#111] text-white' : 'border-black/15 hover:border-black'}`}>{k}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.ol key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 border-t border-black/15">
            {steps[tab].map((s, k) => <li key={s} className="flex gap-6 border-b border-black/15 py-5"><span className="text-2xl font-medium text-black/20">{k + 1}</span><span className="pt-1 text-lg">{s}</span></li>)}
          </motion.ol>
        </AnimatePresence>
      </Block>
      <Block id="g-links" n={2} title="Links to paste" text="Click any link to copy it." tint>
        <div className="space-y-2">
          {LTI_ENDPOINTS.map((e) => (
            <button key={e.label} onClick={() => { navigator.clipboard?.writeText(e.value); setCopied(e.label); setTimeout(() => setCopied(null), 1400); }} className="flex w-full items-center justify-between gap-4 rounded-md bg-white p-5 text-left cursor-pointer">
              <span className="min-w-0"><span className="block text-sm text-black/50">{e.label}</span><span className="block truncate font-mono text-sm">{e.value}</span></span>
              {copied === e.label ? <Check className="h-5 w-5 shrink-0 text-[#0f8a5f]" /> : <Copy className="h-5 w-5 shrink-0 text-black/30" />}
            </button>
          ))}
        </div>
      </Block>
    </>
  );
};

/* ── privacy / terms ── */
const LegalPage: React.FC<Props> = ({ route }) => {
  const privacy = route === 'privacy';
  const items = privacy
    ? [['What we collect', 'Your name, email, test answers, and basic test activity like tab switches.'], ['Why', 'To score your test fairly, build your learning plan, and issue your certificate.'], ['What we never do', 'Sell your data, or use your answers to train public AI models.'], ['How it’s protected', 'Encrypted while stored and while sent. Private, isolated AI servers.'], ['The laws we follow', 'GDPR, Canada’s PIPEDA, Quebec Law 25, CASL and FERPA.'], ['Questions', 'Email support@vivoki.ai.']]
    : [['Who we are', 'Vivoki is run by Vivoki Inc., part of IWIL Ignite.'], ['Using Vivoki', 'Take the test yourself and don’t share or copy questions.'], ['Certificates', 'We can mark a certificate invalid if a test wasn’t taken fairly.'], ['Paid plans', 'Prices are per person. Team packs are billed to your organization.'], ['Governing law', 'These terms follow Delaware law.'], ['Questions', 'Email support@vivoki.ai.']];
  return (
    <>
      <SectionHead route={route} title={privacy ? 'Privacy, in plain words.' : 'Terms, in plain words.'} intro="Effective November 9, 2026. The short version is below — no legal maze." parts={[{ id: 'legal', title: 'The essentials' }]} />
      <Block id="legal" n={1} title="The essentials" text={privacy ? 'How we handle your information.' : 'The rules for using Vivoki.'}>
        <dl className="border-t border-black/15">{items.map(([k, v]) => <div key={k} className="grid gap-2 border-b border-black/15 py-6 sm:grid-cols-[220px_1fr]"><dt className="font-medium">{k}</dt><dd className="text-black/60">{v}</dd></div>)}</dl>
      </Block>
    </>
  );
};

/* ═════════════════════════ router ═════════════════════════ */

export const SectionPages: React.FC<Props> = (props) => {
  const { route } = props;
  const page = (() => {
    switch (route) {
      case 'assessment': return <AssessmentPage {...props} />;
      case 'simulations': return <SimulationsPage {...props} />;
      case 'learn': return <LearnPage {...props} />;
      case 'verify': return <VerifyPage {...props} />;
      case 'integrity': return <IntegrityPage {...props} />;
      case 'organization':
      case 'org-hr': return <TeamsPage {...props} />;
      case 'org-employee': return <LearnerPage {...props} />;
      case 'org-guide': return <GuidePage {...props} />;
      case 'privacy':
      case 'terms': return <LegalPage {...props} />;
      default: return <Hub {...props} />;
    }
  })();
  const here = metaFor(route)?.id;
  return (
    <div className="section-pages bg-white text-[#111] antialiased">
      {page}
      {route !== 'platform' && <HoverList onNavigate={props.onNavigate} exclude={here} title="Keep exploring" />}
      <Footer onNavigate={props.onNavigate} onOpenAuth={props.onOpenAuth} />
    </div>
  );
};

export default SectionPages;
