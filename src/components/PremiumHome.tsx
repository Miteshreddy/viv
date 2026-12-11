import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Gauge,
  Inbox,
} from 'lucide-react';
import type { ActiveRoute } from './HeaderNav';
import { DOMAIN_PILLARS, EIGHT_SCORING_PARAMETERS, SIMULATION_SUITES } from '../data/vivokiData';
import { VivokiLogo } from './VivokiBrand';
import { PremiumHero } from './PremiumHero';
import { PremiumPricing } from './PremiumPricing';

interface PremiumHomeProps {
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onOpenDemo: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

export const PremiumHome: React.FC<PremiumHomeProps> = ({ onNavigate, onOpenDemo, onOpenAuth }) => {
  const [activeDomain, setActiveDomain] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [faq, setFaq] = useState<number | null>(0);
  const domain = DOMAIN_PILLARS[activeDomain];
  const simulation = SIMULATION_SUITES[0].roles[0].interactiveSample;

  return (
    <div className="premium-home bg-[#f4f2ec] text-[#0a0b12]">
      <PremiumHero onNavigate={onNavigate} onOpenDemo={onOpenDemo} />

      <section id="ai-paradox" className="px-5 py-24 sm:px-10 sm:py-36">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-24"><div><p className="premium-kicker">THE PROBLEM, CLEARLY</p><p className="mt-6 max-w-xs text-sm leading-6 text-black/50">Organizations bought the tools. They still cannot see who can use them safely, effectively, or responsibly.</p></div><div><h2 className="premium-display">Course completion<br/>isn’t capability.</h2><p className="mt-8 max-w-2xl text-xl leading-8 text-black/55">Vivoki observes judgment under pressure. Every answer, explanation, and decision becomes a defensible signal—not a vanity metric.</p></div></div>
          <div className="mt-24 grid border-y border-black/15 md:grid-cols-3">{[
            ['01','KNOWLEDGE ≠ CAPABILITY','Knowing vocabulary does not prove workplace judgment.'],
            ['02','TRAINING ≠ COMPETENCY','Exposure is not evidence that behavior changed.'],
            ['03','A SCORE ≠ INSIGHT','A number without the why cannot guide action.'],
          ].map((item,index)=><div key={item[0]} className={`py-10 md:px-8 ${index>0?'border-t border-black/15 md:border-l md:border-t-0':''}`}><span className="font-mono text-[10px] text-[#168ff0]">{item[0]}</span><h3 className="mt-16 text-lg font-black tracking-tight">{item[1]}</h3><p className="mt-3 max-w-xs text-sm leading-6 text-black/50">{item[2]}</p></div>)}</div>
        </div>
      </section>

      <section id="domains" className="bg-[#dbe8ff] px-5 py-24 sm:px-10 sm:py-36">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end"><div><p className="premium-kicker">THE CAPABILITY MODEL</p><h2 className="premium-display mt-5">Four domains.<br/>One honest signal.</h2></div><p className="max-w-md text-sm leading-6 text-black/55">Built from the decisions people make every day—not abstract AI trivia.</p></div>
          <div className="mt-16 grid gap-4 lg:grid-cols-[.68fr_1.32fr]">
            <div className="space-y-2">{DOMAIN_PILLARS.map((item,index)=><button key={item.id} onClick={()=>setActiveDomain(index)} className={`w-full rounded-2xl border p-5 text-left transition cursor-pointer ${activeDomain===index?'border-[#0a0b12] bg-[#0a0b12] text-white':'border-black/15 bg-transparent hover:bg-white/45'}`}><div className="flex items-center justify-between"><span className="font-mono text-[10px] opacity-45">0{index+1}</span><span className="text-xs font-bold">{item.score}/100</span></div><h3 className="mt-7 text-xl font-bold">{item.title}</h3></button>)}</div>
            <AnimatePresence mode="wait"><motion.div key={domain.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0}} className="min-h-[560px] rounded-[32px] bg-white p-7 sm:p-10 lg:p-14"><div className="flex items-start justify-between gap-7"><div><p className="font-mono text-[10px] uppercase tracking-widest text-[#168ff0]">DOMAIN 0{activeDomain+1}</p><h3 className="mt-5 max-w-xl text-4xl font-semibold tracking-[-.04em] sm:text-6xl">{domain.title}</h3></div><div className="hidden h-20 w-20 place-items-center rounded-full bg-[#f5ff74] text-2xl font-black sm:grid">{domain.score}</div></div><p className="mt-8 max-w-2xl text-base leading-7 text-black/55">{domain.summary}</p><div className="mt-12 grid gap-3 sm:grid-cols-2">{domain.capabilities.map((capability,index)=><div key={capability} className="flex min-h-24 items-start gap-4 rounded-2xl border border-black/10 p-4"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#dbe8ff] font-mono text-[9px]">{index+1}</span><p className="text-sm font-semibold leading-5">{capability}</p></div>)}</div><button onClick={()=>onNavigate('assessment')} className="mt-10 flex items-center gap-3 text-sm font-black text-[#168ff0] cursor-pointer">See how it’s measured <ArrowRight className="h-4 w-4"/></button></motion.div></AnimatePresence>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-[#080b18] px-5 py-24 text-white sm:px-10 sm:py-36">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-14 lg:grid-cols-[.72fr_1.28fr]"><div><p className="premium-kicker text-[#37bfff]">A REAL WORK MOMENT</p><h2 className="mt-6 text-5xl font-semibold leading-[.95] tracking-[-.055em] sm:text-7xl">Don’t tell us.<br/>Show us.</h2><p className="mt-7 max-w-sm text-sm leading-6 text-white/50">The assessment feels like work because it is built from work: ambiguous briefs, risky shortcuts, and decisions with consequences.</p></div><div className="rounded-[30px] border border-white/12 bg-[#101427] p-5 sm:p-8"><div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#37bfff] text-[#080b18]"><Inbox className="h-5 w-5"/></span><div><p className="text-[9px] uppercase tracking-widest text-white/35">INBOX SIMULATION · HR</p><p className="text-sm font-bold">The Career Gap Filter</p></div></div><span className="rounded-full bg-red-400/10 px-3 py-1 text-[9px] font-bold text-red-300">38 MIN REMAINING</span></div><p className="mt-7 text-lg font-semibold leading-7">An AI screener auto-rejected 14 candidates with career gaps. The hiring manager wants the shortlist by 4 PM.</p><div className="mt-6 space-y-2">{simulation.choices.map((choice,index)=><button key={choice.id} onClick={()=>setAnswer(index)} className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left text-sm leading-6 transition cursor-pointer ${answer===index?(index===1?'border-emerald-300 bg-emerald-300/10':'border-amber-300 bg-amber-300/10'):'border-white/10 hover:border-white/25'}`}><span className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${answer===index?'border-current':''}`}>{answer===index&&<Check className="h-3 w-3"/>}</span>{choice.label}</button>)}</div>{answer!==null&&<motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className={`mt-4 rounded-2xl p-4 text-sm ${answer===1?'bg-emerald-300 text-[#07160f]':'bg-amber-200 text-[#241900]'}`}><b>{answer===1?'Strong human-in-the-loop judgment.':'This response leaves material risk unresolved.'}</b><p className="mt-1 text-xs opacity-70">Vivoki scores the decision, the reasoning, and the risk signals behind it.</p></motion.div>}</div></div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-10 sm:py-36">
        <div className="mx-auto max-w-[1400px]"><div className="text-center"><p className="premium-kicker">NOT A BLACK BOX</p><h2 className="premium-display mt-5">Eight lenses.<br/>Every response.</h2></div><div className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-black/15 bg-black/15 sm:grid-cols-2 lg:grid-cols-4">{EIGHT_SCORING_PARAMETERS.map((item,index)=><div key={item.name} className="min-h-56 bg-[#f4f2ec] p-6"><div className="flex items-center justify-between"><span className="font-mono text-[10px] text-black/35">0{index+1}</span><Gauge className="h-4 w-4 text-[#168ff0]"/></div><h3 className="mt-16 text-lg font-black">{item.name}</h3><p className="mt-3 text-xs leading-5 text-black/50">{item.description}</p></div>)}</div></div>
      </section>

      <section className="px-5 pb-24 sm:px-10 sm:pb-36"><div className="mx-auto max-w-[1400px] overflow-hidden rounded-[40px] bg-[#168ff0] text-white"><div className="grid lg:grid-cols-2"><div className="p-8 sm:p-14 lg:p-20"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-white/60">FOR TEAMS & ENTERPRISE</p><h2 className="mt-6 text-5xl font-semibold leading-[.92] tracking-[-.055em] sm:text-7xl">See capability.<br/>Close the gaps.</h2><p className="mt-7 max-w-lg text-base leading-7 text-white/70">Cohort benchmarks, role-level risk, precision learning paths, LTI 1.3, SSO, and verified proof—all in one workforce command center.</p><div className="mt-9 flex flex-wrap gap-3"><button onClick={onOpenDemo} className="rounded-full bg-white px-6 py-3.5 text-sm font-black text-[#110045] cursor-pointer">Book a live demo</button><button onClick={()=>onNavigate('org-hr')} className="rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold cursor-pointer">Explore sandbox</button></div></div><div className="relative min-h-[560px] bg-[#0b1025] p-7 sm:p-10"><div className="flex items-center justify-between"><div><p className="text-[9px] uppercase tracking-widest text-white/35">WORKFORCE COMMAND</p><h3 className="mt-2 text-xl font-bold">XYZ Technologies</h3></div><span className="rounded-full bg-emerald-300/10 px-3 py-1 text-[9px] text-emerald-300">LIVE</span></div><div className="mt-8 grid grid-cols-2 gap-3">{[['94 / 120','Active seats'],['84.5','Avg readiness'],['83%','Completed'],['3,760','AI credits']].map(item=><div key={item[1]} className="rounded-2xl border border-white/10 bg-white/5 p-5"><b className="text-2xl">{item[0]}</b><p className="mt-1 text-[10px] text-white/40">{item[1]}</p></div>)}</div><div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-5"><p className="text-xs font-bold">Capability by function</p>{[['Engineering',89],['People & Legal',81],['Revenue',74],['Finance',86]].map(item=><div key={item[0]} className="mt-4"><div className="mb-1.5 flex justify-between text-[10px] text-white/50"><span>{item[0]}</span><span>{item[1]}</span></div><div className="h-1.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-[#37bfff]" style={{width:`${item[1]}%`}}/></div></div>)}</div></div></div></div>
      </section>

      <PremiumPricing onNavigate={onNavigate} onOpenDemo={onOpenDemo} onOpenAuth={onOpenAuth} />

      <section className="px-5 py-24 sm:px-10 sm:py-36"><div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[.72fr_1.28fr]"><div><p className="premium-kicker">QUESTIONS, ANSWERED</p><h2 className="mt-5 text-5xl font-semibold tracking-[-.055em]">No fog.<br/>No fine print.</h2></div><div>{[
        ['Is the diagnostic really free?','Yes. The complete 40-question diagnostic, four-domain breakdown, feedback, and verified certificate are free for individual learners.'],
        ['How does Vivoki score open responses?','Responses are evaluated against eight transparent dimensions, then mapped into deterministic maturity bands.'],
        ['Is this another course platform?','No. Vivoki starts with demonstrated capability, identifies the exact gap, and only then assigns targeted learning and practice.'],
        ['Can organizations integrate their LMS?','Yes. Vivoki supports production LTI 1.3 workflows for Moodle, Canvas, and enterprise learning environments.'],
      ].map((item,index)=><div key={item[0]} className="border-b border-black/15"><button onClick={()=>setFaq(faq===index?null:index)} className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer"><span className="text-lg font-bold">{item[0]}</span><ChevronDown className={`h-4 w-4 transition ${faq===index?'rotate-180':''}`}/></button><AnimatePresence>{faq===index&&<motion.p initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="max-w-2xl overflow-hidden pb-6 text-sm leading-6 text-black/50">{item[1]}</motion.p>}</AnimatePresence></div>)}</div></div></section>

      <section className="bg-[#f5ff74] px-5 py-24 sm:px-10 sm:py-32"><div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end"><div><p className="text-[10px] font-black uppercase tracking-[.2em]">YOUR AI STRATEGY NEEDS EVIDENCE</p><h2 className="mt-6 max-w-5xl text-[clamp(3.5rem,8vw,8rem)] font-semibold leading-[.82] tracking-[-.075em]">Find out who’s ready.</h2></div><button onClick={()=>onNavigate('assessment')} className="group flex shrink-0 items-center gap-8 rounded-full bg-[#080b18] px-7 py-4 text-sm font-black text-white cursor-pointer">Start free <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1"/></button></div></section>
      <footer className="bg-[#080b18] px-5 py-12 text-white sm:px-10"><div className="mx-auto max-w-[1400px]"><div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-10 md:flex-row md:items-start"><div><VivokiLogo variant="dark" size="md"/><p className="mt-5 max-w-sm text-xs leading-5 text-white/40">Verifiable AI capability for people, teams, and institutions.</p></div><div className="grid grid-cols-2 gap-x-16 gap-y-4 text-xs sm:grid-cols-3"><button onClick={()=>onNavigate('assessment')} className="text-left text-white/55 hover:text-white cursor-pointer">Assessment</button><button onClick={()=>onNavigate('simulations')} className="text-left text-white/55 hover:text-white cursor-pointer">Simulations</button><button onClick={()=>onNavigate('verify')} className="text-left text-white/55 hover:text-white cursor-pointer">Verify ID</button><button onClick={()=>onNavigate('learn')} className="text-left text-white/55 hover:text-white cursor-pointer">Curriculum</button><button onClick={()=>onNavigate('integrity')} className="text-left text-white/55 hover:text-white cursor-pointer">Integrity</button><button onClick={onOpenDemo} className="text-left text-white/55 hover:text-white cursor-pointer">Enterprise</button></div></div><div className="flex flex-col justify-between gap-3 pt-7 font-mono text-[9px] uppercase tracking-widest text-white/25 sm:flex-row"><span>© 2026 IWIL Ignite · Vivoki</span><span>Montreal · Canada · Global</span></div></div></footer>
    </div>
  );
};
