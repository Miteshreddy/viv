import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ChevronRight, CirclePlay, Fingerprint, ShieldAlert, Sparkles, Users } from 'lucide-react';
import type { ActiveRoute } from './HeaderNav';

interface PremiumHeroProps {
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onOpenDemo: () => void;
}

const teams = [
  { name: 'Product & Engineering', score: 89, people: 42, risk: 'Low' },
  { name: 'People & Legal', score: 81, people: 28, risk: 'Medium' },
  { name: 'Revenue & GTM', score: 74, people: 24, risk: 'High' },
  { name: 'Finance & Operations', score: 86, people: 31, risk: 'Low' },
];

export const PremiumHero: React.FC<PremiumHeroProps> = ({ onNavigate, onOpenDemo }) => {
  const [activeTeam, setActiveTeam] = useState(2);
  const team = teams[activeTeam];

  return (
    <section className="relative overflow-hidden bg-[#070914] pb-0 pt-28 text-white">
      <div className="absolute inset-0 premium-grid opacity-25" />
      <div className="absolute left-1/2 top-16 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#168ff0]/12 blur-[150px]" />
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-10 lg:px-14">
        <div className="mx-auto max-w-6xl pt-16 text-center sm:pt-20">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[.045] px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-white/55"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#45c8ff] opacity-70"/><span className="relative h-2 w-2 rounded-full bg-[#45c8ff]"/></span>Live workforce capability intelligence</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .08 }} className="mx-auto mt-8 max-w-6xl text-[clamp(4.2rem,9.2vw,9.6rem)] font-semibold leading-[.78] tracking-[-.08em]">AI is already<br/><span className="font-serif font-normal italic text-[#62d2ff]">at work.</span></motion.h1>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .17 }} className="mx-auto mt-8 grid max-w-4xl gap-6 border-t border-white/12 pt-7 md:grid-cols-[1fr_auto] md:text-left">
            <h2 className="text-2xl font-semibold tracking-[-.035em] sm:text-3xl">Can you prove your workforce is ready?</h2>
            <p className="max-w-md text-sm leading-6 text-white/50">Vivoki measures real workplace judgment, closes precise capability gaps, and gives every learner—and leader—proof they can trust.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .24 }} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button onClick={() => onNavigate('assessment')} className="group flex items-center gap-6 rounded-full bg-[#f3ff69] px-7 py-4 text-sm font-black text-[#070914] transition hover:bg-white cursor-pointer">Benchmark my readiness <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1"/></button>
            <button onClick={onOpenDemo} className="flex items-center gap-3 rounded-full border border-white/18 px-7 py-4 text-sm font-bold transition hover:bg-white hover:text-[#070914] cursor-pointer"><CirclePlay className="h-4 w-4"/> See the enterprise platform</button>
          </motion.div>
          <p className="mt-5 text-[10px] uppercase tracking-[.16em] text-white/30">Free individual diagnostic · No credit card · Verified certificate included</p>
        </div>

        <motion.div id="platform-tour" initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .28, duration: .7 }} className="relative mt-20 rounded-t-[30px] border border-b-0 border-white/12 bg-[#0c1020] shadow-[0_-30px_120px_rgba(22,143,240,.12)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7"><div className="flex items-center gap-3"><div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-white/20"/><span className="h-2 w-2 rounded-full bg-white/10"/><span className="h-2 w-2 rounded-full bg-white/10"/></div><span className="font-mono text-[9px] text-white/30">VIVOKI / WORKFORCE COMMAND</span></div><div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300"/>Live organization signal</div></div>
          <div className="grid lg:grid-cols-[250px_1fr_300px]">
            <aside className="border-b border-white/10 p-5 sm:p-7 lg:border-b-0 lg:border-r">
              <div className="flex items-end justify-between"><div><p className="text-[9px] uppercase tracking-widest text-white/30">Organization</p><h3 className="mt-2 text-lg font-bold">Northstar Group</h3></div><Users className="h-5 w-5 text-[#45c8ff]"/></div>
              <div className="mt-7 space-y-2">{teams.map((item,index)=><button key={item.name} onClick={()=>setActiveTeam(index)} className={`w-full rounded-xl p-3 text-left transition cursor-pointer ${activeTeam===index?'bg-white text-[#070914]':'bg-white/[.035] text-white hover:bg-white/[.07]'}`}><div className="flex items-center justify-between"><span className="text-[10px] font-bold">{item.name}</span><ChevronRight className="h-3 w-3 opacity-45"/></div><p className={`mt-1 text-[9px] ${activeTeam===index?'text-black/45':'text-white/30'}`}>{item.people} people · {item.risk} exposure</p></button>)}</div>
              <div className="mt-6 rounded-xl border border-white/8 bg-white/[.03] p-4"><p className="text-[9px] text-white/30">Assessment coverage</p><p className="mt-2 text-2xl font-bold">83%</p><div className="mt-3 h-1 rounded-full bg-white/10"><div className="h-full w-[83%] rounded-full bg-[#45c8ff]"/></div></div>
            </aside>

            <div className="min-h-[490px] border-b border-white/10 p-5 sm:p-8 lg:border-b-0 lg:border-r">
              <div className="flex items-start justify-between gap-5"><div><p className="text-[9px] uppercase tracking-[.18em] text-[#45c8ff]">Capability map · {team.name}</p><h3 className="mt-2 text-2xl font-semibold tracking-tight">Where confidence meets evidence.</h3></div><div className="text-right"><p className="text-4xl font-semibold">{team.score}</p><p className="text-[8px] uppercase tracking-widest text-white/30">Readiness index</p></div></div>
              <div className="relative mt-8 min-h-[290px] overflow-hidden rounded-2xl border border-white/8 bg-[#080b18] p-5 premium-radar-grid">
                <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8"/><div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"/><div className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#168ff0] shadow-[0_0_60px_rgba(22,143,240,.35)]"><div className="text-center"><b className="text-2xl">{team.score}</b><span className="block text-[7px] uppercase">verified</span></div></div>
                {[['FOUNDATIONS','82','left-[12%] top-[18%]'],['FUNCTIONAL','76','right-[10%] top-[20%]'],['ETHICS','74','left-[15%] bottom-[14%]'],['SECURITY','80','right-[12%] bottom-[14%]']].map(item=><div key={item[0]} className={`absolute ${item[2]} rounded-xl border border-white/10 bg-[#11162a]/90 px-3 py-2 backdrop-blur`}><p className="text-[7px] tracking-widest text-white/35">{item[0]}</p><p className="mt-1 text-sm font-bold">{item[1]}</p></div>)}
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">{[['+18%','Risk awareness'],['3.1×','Faster verification'],['0','Critical blind spots']].map(item=><div key={item[1]} className="rounded-xl bg-white/[.035] p-3"><b className="text-sm">{item[0]}</b><p className="mt-1 text-[8px] text-white/30">{item[1]}</p></div>)}</div>
            </div>

            <aside className="p-5 sm:p-7"><div className="flex items-center justify-between"><p className="text-[9px] font-bold uppercase tracking-widest text-white/35">Decision feed</p><Sparkles className="h-4 w-4 text-[#f3ff69]"/></div><div className="mt-5 space-y-3"><div className="rounded-2xl bg-[#f3ff69] p-4 text-[#080b18]"><div className="flex items-center gap-2"><ShieldAlert className="h-4 w-4"/><p className="text-[9px] font-black uppercase tracking-wider">Priority gap detected</p></div><p className="mt-3 text-sm font-black">Revenue team: data handling</p><p className="mt-1 text-[9px] leading-4 opacity-60">7 learners chose unsafe customer-data workflows.</p><button onClick={()=>onNavigate('learn')} className="mt-4 flex items-center gap-2 text-[9px] font-black cursor-pointer">Assign precision module <ArrowRight className="h-3 w-3"/></button></div><div className="rounded-2xl border border-white/10 p-4"><div className="flex items-center gap-2 text-emerald-300"><Fingerprint className="h-4 w-4"/><p className="text-[9px] font-bold uppercase">Proof issued</p></div><p className="mt-3 text-xs font-bold">12 verified credentials</p><p className="mt-1 text-[9px] text-white/35">Public registry · clean telemetry</p></div><div className="rounded-2xl border border-white/10 p-4"><p className="text-[9px] uppercase tracking-wider text-white/35">Next best action</p><p className="mt-2 text-xs font-bold">Bias-aware AI decisions</p><div className="mt-3 flex items-center gap-2 text-[9px] text-white/45"><Check className="h-3 w-3 text-[#45c8ff]"/>Mapped to 28 people</div></div></div></aside>
          </div>
        </motion.div>
      </div>
      <div className="border-y border-white/10 bg-[#0a0d1b]"><div className="mx-auto grid max-w-[1500px] sm:grid-cols-3"><div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r"><p className="text-[9px] font-bold uppercase tracking-widest text-[#45c8ff]">01 · Measure</p><p className="mt-2 text-sm font-semibold">See how people decide—not just what they completed.</p></div><div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r"><p className="text-[9px] font-bold uppercase tracking-widest text-[#45c8ff]">02 · Build</p><p className="mt-2 text-sm font-semibold">Close only the gaps that evidence reveals.</p></div><div className="p-6"><p className="text-[9px] font-bold uppercase tracking-widest text-[#45c8ff]">03 · Prove</p><p className="mt-2 text-sm font-semibold">Issue capability proof leaders can defend.</p></div></div></div>
    </section>
  );
};
