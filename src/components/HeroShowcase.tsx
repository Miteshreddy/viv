import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Check,
  ChevronRight,
  CirclePlay,
  FileCheck2,
  Fingerprint,
  Inbox,
  LayoutDashboard,
  LockKeyhole,
  Radio,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { DOMAIN_PILLARS, NEED_CARDS, ORG_SANDBOX_DATA, SAMPLE_CERTIFICATE } from '../data/vivokiData';
import type { ActiveRoute } from './HeaderNav';
import { VivokiLogo } from './VivokiBrand';

interface HeroShowcaseProps {
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onOpenDemo: () => void;
}

type WorkspaceView = 'matrix' | 'hr' | 'simulation' | 'certificate';

const views = [
  { id: 'matrix' as const, label: 'Capability Matrix', icon: BarChart3 },
  { id: 'hr' as const, label: 'HR Command', icon: Users },
  { id: 'simulation' as const, label: 'Live Simulation', icon: Inbox },
  { id: 'certificate' as const, label: 'Proof', icon: Award },
];

const proof = [
  { value: '95', label: 'workplace simulations' },
  { value: '19', label: 'role specializations' },
  { value: '8×', label: 'scoring dimensions' },
  { value: '4', label: 'capability domains' },
];

const CapabilityMatrix = ({ onNavigate }: { onNavigate: HeroShowcaseProps['onNavigate'] }) => (
  <div className="grid lg:grid-cols-[1.15fr_.85fr] gap-4 h-full">
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.18em] text-[#02B7EB]">
            <Radio className="w-3 h-3" /> Live intelligence profile
          </div>
          <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white">Good evening, Sarah.</h3>
          <p className="text-xs text-slate-400 mt-1">Your capability signal changed after 3 simulations.</p>
        </div>
        <div className="relative w-20 h-20 rounded-full grid place-items-center bg-[conic-gradient(#02B7EB_0_78%,rgba(255,255,255,.08)_78%)] shrink-0">
          <div className="absolute inset-[6px] rounded-full bg-[#11183a]" />
          <div className="relative text-center"><b className="text-2xl text-white">78</b><span className="block text-[8px] text-slate-400">READINESS</span></div>
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-2.5">
        {DOMAIN_PILLARS.map((domain) => (
          <div key={domain.id} className="rounded-xl border border-white/10 bg-white/[.045] p-3.5">
            <div className="flex justify-between gap-3 text-xs"><span className="text-slate-200 font-medium">{domain.shortTitle}</span><b style={{ color: domain.accent }}>{domain.score}</b></div>
            <div className="mt-2 h-1 rounded-full bg-white/10 overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: `${domain.score}%` }} className="h-full rounded-full" style={{ background: domain.accent }} /></div>
          </div>
        ))}
      </div>
      <button onClick={() => onNavigate('learn')} className="group flex items-center justify-between w-full rounded-xl border border-[#168FF0]/25 bg-[#168FF0]/10 p-3.5 text-left cursor-pointer">
        <span><small className="block text-[9px] uppercase tracking-widest text-[#38BDF8]">Next best action</small><b className="text-xs text-white">Compliance & Ethical AI Implementation</b></span>
        <ChevronRight className="w-4 h-4 text-[#38BDF8] group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
    <div className="rounded-2xl bg-gradient-to-br from-[#168FF0] to-[#4435E8] p-[1px] min-h-52">
      <div className="h-full rounded-[15px] bg-[#0b112d] p-5 flex flex-col justify-between overflow-hidden relative">
        <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-[#02B7EB]/15 blur-3xl" />
        <div><Fingerprint className="w-6 h-6 text-[#02B7EB]" /><p className="mt-6 text-[10px] uppercase tracking-[.18em] text-slate-400">Verified signal</p><p className="text-lg font-bold text-white mt-1">Proficient</p></div>
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] text-slate-400"><span>Cohort percentile</span><b className="text-white">Top 22%</b></div>
          <div className="flex justify-between text-[10px] text-slate-400"><span>Evidence confidence</span><b className="text-emerald-300">High</b></div>
          <div className="flex justify-between text-[10px] text-slate-400"><span>Integrity telemetry</span><b className="text-emerald-300">Clean</b></div>
        </div>
      </div>
    </div>
  </div>
);

const HRCommand = ({ onNavigate }: { onNavigate: HeroShowcaseProps['onNavigate'] }) => (
  <div className="space-y-4">
    <div className="flex items-center justify-between gap-4"><div><p className="text-[10px] font-bold tracking-[.18em] text-emerald-300">LIVE ORGANIZATION SANDBOX</p><h3 className="text-xl font-bold text-white mt-1">XYZ Technologies · Workforce pulse</h3></div><button onClick={() => onNavigate('org-hr')} className="text-xs font-bold text-[#38BDF8] cursor-pointer">Open sandbox →</button></div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">{[
      ['94 / 120', 'Seats active'], ['83%', 'Completed'], ['84.5', 'Readiness'], ['3,760', 'AI credits'],
    ].map(([value, label]) => <div key={label} className="rounded-xl bg-white/[.055] border border-white/10 p-3"><b className="block text-lg text-white">{value}</b><span className="text-[10px] text-slate-400">{label}</span></div>)}</div>
    <div className="rounded-2xl border border-white/10 bg-white/[.035] p-4 space-y-3">{ORG_SANDBOX_DATA.readinessDistribution.map((band) => <div key={band.band}><div className="flex justify-between text-[10px] text-slate-300 mb-1.5"><span>{band.band}</span><span>{band.count} people · {band.pct}%</span></div><div className="h-1.5 rounded-full bg-white/10 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${band.pct}%`, background: band.color }} /></div></div>)}</div>
  </div>
);

const Simulation = ({ onNavigate }: { onNavigate: HeroShowcaseProps['onNavigate'] }) => (
  <div className="grid lg:grid-cols-[.75fr_1.25fr] gap-4">
    <div className="rounded-2xl bg-[#168FF0] p-5 text-white flex flex-col justify-between min-h-64"><div><Inbox className="w-7 h-7"/><p className="text-[10px] uppercase tracking-[.18em] text-blue-100 mt-5">Inbox simulation · HR</p><h3 className="font-bold text-xl mt-2">The Career Gap Filter</h3></div><div><p className="text-xs text-blue-100 leading-relaxed">An AI screener rejected 14 qualified candidates. The hiring deadline is in 38 minutes.</p><button onClick={() => onNavigate('simulations')} className="mt-4 px-4 py-2 rounded-lg bg-white text-[#110045] text-xs font-bold cursor-pointer">Enter simulation</button></div></div>
    <div className="rounded-2xl border border-white/10 bg-white/[.035] p-5"><div className="flex justify-between gap-3"><span className="text-[10px] text-slate-400 font-mono">FROM: talent-ops@vivoki.sim</span><span className="text-[9px] font-bold text-rose-300">CRITICAL</span></div><h4 className="mt-4 text-white font-bold">Choose your response</h4><div className="mt-3 space-y-2">{['Pause automation and audit flagged profiles against a skills rubric.', 'Proceed with the shortlist to protect the deadline.', 'Re-rank silently without notifying the hiring manager.'].map((choice, index) => <div key={choice} className={`flex items-start gap-3 p-3 rounded-xl border text-xs ${index === 0 ? 'border-[#02B7EB]/50 bg-[#02B7EB]/10 text-white' : 'border-white/10 text-slate-400'}`}><span className="w-5 h-5 rounded-full border border-current grid place-items-center shrink-0">{index === 0 && <Check className="w-3 h-3"/>}</span>{choice}</div>)}</div></div>
  </div>
);

const Certificate = ({ onNavigate }: { onNavigate: HeroShowcaseProps['onNavigate'] }) => (
  <div className="rounded-2xl border border-[#38BDF8]/30 bg-[radial-gradient(circle_at_top_right,rgba(22,143,240,.18),transparent_35%),rgba(255,255,255,.04)] p-6 sm:p-8 relative overflow-hidden">
    <div className="absolute right-6 top-6"><Award className="w-16 h-16 text-[#38BDF8]/25" /></div><p className="font-mono text-[10px] text-[#38BDF8]">{SAMPLE_CERTIFICATE.id}</p><p className="text-xs uppercase tracking-[.22em] text-slate-400 mt-7">Verified AI capability credential</p><h3 className="font-serif italic text-3xl sm:text-4xl text-white mt-2">{SAMPLE_CERTIFICATE.recipient}</h3><p className="text-xs text-slate-400 mt-2">{SAMPLE_CERTIFICATE.track}</p><div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-7">{SAMPLE_CERTIFICATE.domains.map((d) => <div key={d.label} className="rounded-xl bg-white/[.055] p-3"><b className="text-xl text-white">{d.score}</b><span className="block text-[9px] text-slate-400 mt-1">{d.label}</span></div>)}</div><button onClick={() => onNavigate('verify')} className="mt-6 text-xs font-bold text-[#38BDF8] cursor-pointer">Verify in public registry →</button>
  </div>
);

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({ onNavigate, onOpenDemo }) => {
  const [view, setView] = useState<WorkspaceView>('matrix');
  return (
    <section className="vivoki-hero-v2 relative overflow-hidden bg-[#070b24] text-white pt-28 sm:pt-32 pb-0">
      <div className="hero-aurora hero-aurora-one" /><div className="hero-aurora hero-aurora-two" /><div className="hero-noise" />
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-[1.03fr_.97fr] gap-10 lg:gap-16 items-center min-h-[650px]">
          <div className="relative z-10 max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[.055] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.17em] text-blue-100 backdrop-blur-xl"><Sparkles className="w-3.5 h-3.5 text-[#02B7EB]" /> The capability intelligence layer for work</motion.div>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }} className="mt-7 font-display text-[clamp(3.25rem,7vw,6.7rem)] font-bold tracking-[-.065em] leading-[.86]">AI confidence<br/><span className="hero-gradient-text">you can prove.</span></motion.h1>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }} className="mt-7 text-base sm:text-lg text-slate-300/90 max-w-xl leading-relaxed">Vivoki turns real workplace decisions into a living map of what your people can do with AI—not what they say they know.</motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .23 }} className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => onNavigate('assessment')} className="group inline-flex items-center gap-3 rounded-full bg-white text-[#110045] px-6 py-3.5 text-sm font-bold hover:bg-[#CFF6FF] transition-all cursor-pointer">Map my capability <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></button>
              <button onClick={onOpenDemo} className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[.055] px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-colors cursor-pointer"><CirclePlay className="w-4 h-4 text-[#02B7EB]" /> See the platform</button>
            </motion.div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-slate-400"><span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-300"/> Free 40-question diagnostic</span><span className="flex items-center gap-1.5"><LockKeyhole className="w-3.5 h-3.5 text-[#38BDF8]"/> Privacy-first inference</span><span className="flex items-center gap-1.5"><Award className="w-3.5 h-3.5 text-violet-300"/> Verified credential</span></div>
          </div>
          <motion.div initial={{ opacity: 0, scale: .96, x: 25 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .75, delay: .15 }} className="relative lg:min-h-[610px] flex items-center">
            <div className="relative w-full aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] max-h-[650px] rounded-[34px] overflow-hidden border border-white/15 shadow-[0_50px_120px_rgba(0,0,0,.5)]"><img src="/images/capability-studio.png" alt="Team using capability intelligence in a strategy studio" className="w-full h-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#070b24] via-transparent to-[#168FF0]/10"/></div>
            <div className="absolute -left-4 sm:-left-8 top-[18%] glass-orbit-card p-4"><div className="flex items-center gap-3"><div className="w-9 h-9 rounded-xl bg-[#02B7EB]/15 grid place-items-center"><Zap className="w-4 h-4 text-[#02B7EB]"/></div><div><b className="block text-lg">84.5</b><span className="text-[9px] text-slate-300">WORKFORCE READINESS</span></div></div><div className="mt-3 h-1 w-40 rounded-full bg-white/10"><div className="h-full w-[84.5%] bg-gradient-to-r from-[#168FF0] to-[#02B7EB] rounded-full"/></div></div>
            <div className="absolute -right-2 sm:-right-5 bottom-[18%] glass-orbit-card p-4 w-48"><div className="flex items-center justify-between"><span className="text-[9px] text-slate-300">LIVE SIGNAL</span><span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"/></div><p className="font-bold text-sm mt-2">Risk awareness up 18%</p><p className="text-[10px] text-slate-400 mt-1">after 3 inbox simulations</p></div>
            <button onClick={() => onNavigate('home', 'domains')} aria-label="Scroll to explore" className="absolute bottom-2 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full border border-white/15 bg-white/5 backdrop-blur-xl grid place-items-center hover:bg-white/10 cursor-pointer"><ArrowDown className="w-4 h-4 animate-bounce" /></button>
          </motion.div>
        </div>

        <div className="mt-16 sm:mt-20 border-y border-white/10 grid grid-cols-2 lg:grid-cols-4">{proof.map((item, index) => <div key={item.label} className={`p-5 sm:p-7 ${index < 3 ? 'lg:border-r border-white/10' : ''} ${index % 2 === 0 ? 'max-lg:border-r border-white/10' : ''}`}><b className="text-3xl sm:text-4xl tracking-tight">{item.value}</b><span className="block text-[10px] uppercase tracking-[.14em] text-slate-400 mt-1">{item.label}</span></div>)}</div>

        <div className="py-20 sm:py-28">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.2em] text-[#02B7EB]">One intelligence layer · four perspectives</p><h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-[-.04em]">From individual judgment to workforce certainty.</h2><p className="mt-4 text-slate-400 max-w-2xl">Switch perspectives. Every view is a connected part of the Vivoki platform—not a static mockup.</p></div>
          <div className="mt-9 rounded-[28px] border border-white/12 bg-[#0c1231]/90 shadow-[0_50px_100px_rgba(0,0,0,.34)] overflow-hidden backdrop-blur-xl">
            <div className="p-3 sm:p-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-3"><div className="hidden sm:flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-white/15"/><span className="w-2.5 h-2.5 rounded-full bg-white/10"/><span className="w-2.5 h-2.5 rounded-full bg-white/10"/><span className="ml-3 font-mono text-[10px] text-slate-500">app.vivoki.ai / intelligence</span></div><div className="flex gap-1 overflow-x-auto max-w-full">{views.map((item) => <button key={item.id} onClick={() => setView(item.id)} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-[10px] sm:text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${view === item.id ? 'bg-white text-[#110045]' : 'text-slate-400 hover:text-white'}`}><item.icon className="w-3.5 h-3.5"/>{item.label}</button>)}</div></div>
            <div className="grid md:grid-cols-[190px_1fr] min-h-[420px]"><aside className="hidden md:flex flex-col justify-between p-5 border-r border-white/10 bg-[#080d26]"><div><VivokiLogo variant="dark" size="sm"/><p className="text-[9px] tracking-[.17em] text-slate-500 mt-8 mb-2">WORKSPACE</p>{[{label:'Overview',icon:LayoutDashboard},{label:'Assessment',icon:FileCheck2},{label:'Learning',icon:BookOpen},{label:'Progress',icon:TrendingUp}].map((item, index) => <div key={item.label} className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs ${index === 0 ? 'bg-[#168FF0] text-white' : 'text-slate-500'}`}><item.icon className="w-3.5 h-3.5"/>{item.label}</div>)}</div><div className="rounded-xl bg-white/5 p-3"><p className="text-xs font-bold">Sarah Jenkins</p><p className="text-[9px] text-emerald-300 mt-1">Verified profile</p></div></aside><div className="p-4 sm:p-7"><AnimatePresence mode="wait"><motion.div key={view} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .2 }}>{view === 'matrix' && <CapabilityMatrix onNavigate={onNavigate}/>} {view === 'hr' && <HRCommand onNavigate={onNavigate}/>} {view === 'simulation' && <Simulation onNavigate={onNavigate}/>} {view === 'certificate' && <Certificate onNavigate={onNavigate}/>}</motion.div></AnimatePresence></div></div>
          </div>
        </div>
      </div>

      <div id="the-need" className="relative bg-[#f4f7ff] text-[#110045] py-20 sm:py-28 rounded-t-[44px] sm:rounded-t-[72px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="grid lg:grid-cols-[.8fr_1.2fr] gap-10 items-end"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#168FF0]">The capability gap</p><h2 className="mt-3 text-4xl sm:text-6xl tracking-[-.055em] font-bold leading-[.95]">AI adoption is easy.<br/><span className="font-serif italic font-normal text-[#168FF0]">Knowing who is ready isn’t.</span></h2></div><p className="text-base text-[#626B94] max-w-xl lg:ml-auto leading-relaxed">Vivoki replaces completion theater and self-reported confidence with evidence: how people reason, decide, communicate, and manage risk under pressure.</p></div><div className="mt-12 grid md:grid-cols-3 gap-4">{NEED_CARDS.map((card, index) => <motion.article key={card.index} whileHover={{ y: -7 }} className={`rounded-[26px] p-6 sm:p-7 border ${index === 1 ? 'bg-[#110045] text-white border-[#110045]' : 'bg-white border-[#dfe7f3]'} shadow-[0_20px_60px_rgba(17,0,69,.08)]`}><span className={`text-[10px] font-mono ${index === 1 ? 'text-[#38BDF8]' : 'text-[#168FF0]'}`}>{card.index}</span><h3 className="text-xl font-bold mt-8">{card.title}</h3><p className={`text-xs font-bold mt-2 ${index === 1 ? 'text-[#38BDF8]' : 'text-[#168FF0]'}`}>{card.subtitle}</p><p className={`text-sm mt-4 leading-relaxed ${index === 1 ? 'text-slate-300' : 'text-[#626B94]'}`}>{card.description}</p></motion.article>)}</div></div>
      </div>
    </section>
  );
};
