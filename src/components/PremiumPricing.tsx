import React, { useState } from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import type { ActiveRoute } from './HeaderNav';

interface PremiumPricingProps {
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onOpenDemo: () => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

const plans = [
  { name:'Free', label:'DIAGNOSTIC BASELINE', price:'$0', suffix:'/ month', promise:'See your practical AI readiness score.', description:'The complete individual diagnostic and evidence you need to understand your baseline.', features:['40-question workplace assessment','Overall AI readiness score','Feedback for every question','Role scenarios and sandboxes','Verified certificate download'], cta:'Start free baseline', accent:'light' },
  { name:'Individual Track', label:'SCENARIOS + SANDBOXES', price:'$9', suffix:'/ candidate', promise:'Build capability for the role you actually do.', description:'Complete access for your chosen SDE, Finance, HR, Sales, Marketing, or Cybersecurity track.', features:['Everything in the free baseline','Full role-specific scenario library','Interactive workplace sandboxes','Question-level coaching feedback','Direct curriculum certificate'], cta:'Unlock my track — $9', accent:'focus', note:'Students & universities: $3' },
  { name:'Organizations', label:'COHORT INTELLIGENCE', price:'From $7', suffix:'/ candidate', promise:'Benchmark and develop AI-ready teams.', description:'A managed deployment for organizations that need cohort visibility, controls, and learning-system integration.', features:['Team and role benchmarks','Cohort analytics dashboard','Precision learning assignments','LTI 1.3, LMS and SSO','Governance and evidence exports'], cta:'Design my deployment', accent:'enterprise', note:'Volume pricing available' },
];

export const PremiumPricing: React.FC<PremiumPricingProps> = ({ onNavigate, onOpenDemo, onOpenAuth }) => {
  const [compare, setCompare] = useState(false);
  const actions = [() => onNavigate('assessment'), () => onOpenAuth('signup'), onOpenDemo];
  return (
    <section id="pricing" className="section-pricing border-y border-[#dbe3ee] bg-[#f7f8fc] px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:items-end"><div><p className="premium-kicker">SIMPLE, TRANSPARENT PRICING</p><h2 className="premium-display mt-5">Plans for individuals<br/>and organizations.</h2></div><div className="max-w-xl lg:ml-auto"><p className="text-lg leading-8 text-black/55">Start free with your diagnostic readiness score, unlock your complete role track for $9 per candidate, or deploy organization packs from $7 per candidate.</p><div className="mt-5 flex items-center gap-2 text-xs font-bold"><ShieldCheck className="h-4 w-4 text-[#168ff0]"/>No credit card for the diagnostic. Students and universities pay $3.</div></div></div>
        <div className="mt-16 grid gap-3 lg:grid-cols-3">{plans.map((plan,index)=><article key={plan.name} className={`pricing-plan flex min-h-[620px] flex-col rounded-[30px] border p-7 sm:p-8 ${plan.accent==='focus'?'border-[#1268e8] bg-white shadow-[0_24px_70px_rgba(18,104,232,.11)]':plan.accent==='enterprise'?'border-[#bfd1e8] bg-[#eef4fc]':'border-[#d3dde9] bg-white'}`}><p className={`text-[9px] font-black uppercase tracking-[.18em] ${plan.accent==='focus'?'text-[#1268e8]':'text-[#718198]'}`}>{plan.label}</p><h3 className="mt-7 text-2xl font-black tracking-tight">{plan.name}</h3><p className="mt-3 min-h-12 text-sm font-semibold leading-5">{plan.promise}</p><div className={`my-7 border-t border-[#dce4ee]`}/><div><span className="text-5xl font-semibold tracking-[-.05em]">{plan.price}</span><span className={`ml-2 text-[10px] text-[#718198]`}>{plan.suffix}</span></div>{plan.note&&<p className="mt-2 text-xs font-black text-[#1268e8]">{plan.note}</p>}<p className={`mt-5 text-sm leading-6 text-[#62718a]`}>{plan.description}</p><ul className="mt-8 space-y-3">{plan.features.map(feature=><li key={feature} className="flex items-start gap-3 text-xs font-semibold"><span className={`mt-.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e4efff] text-[#1268e8]`}><Check className="h-3 w-3"/></span>{feature}</li>)}</ul><button onClick={actions[index]} className={`group mt-auto flex items-center justify-between rounded-full px-5 py-3.5 text-sm font-black cursor-pointer ${plan.accent==='focus'?'bg-[#1268e8] text-white':'border border-[#c5d2e2] bg-white text-[#0a1230]'}`}>{plan.cta}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1"/></button></article>)}</div>
        <div className="mt-8 text-center"><button onClick={()=>setCompare(!compare)} className="text-xs font-black underline decoration-black/25 underline-offset-4 cursor-pointer">{compare?'Hide plan comparison':'Compare every inclusion'}</button></div>
        {compare&&<div className="mt-8 overflow-x-auto rounded-[24px] border border-black/15 bg-white"><div className="min-w-[760px]"><div className="grid grid-cols-[1.3fr_repeat(3,1fr)] border-b border-black/10 p-5 text-xs font-black"><span>Capability</span><span>Free</span><span>Individual Track</span><span>Organizations</span></div>{[['Diagnostic assessment','Included','Included','Included'],['Question feedback','Included','Included','Included'],['Role scenarios','Preview','Full chosen track','All assigned tracks'],['Interactive sandboxes','Preview','Included','Included'],['Cohort analytics','—','—','Included'],['LMS / SSO / LTI','—','—','Included']].map(row=><div key={row[0]} className="grid grid-cols-[1.3fr_repeat(3,1fr)] border-b border-black/8 p-5 text-xs last:border-0"><b>{row[0]}</b><span className="text-black/50">{row[1]}</span><span className="text-black/50">{row[2]}</span><span className="text-black/50">{row[3]}</span></div>)}</div></div>}
      </div>
    </section>
  );
};
