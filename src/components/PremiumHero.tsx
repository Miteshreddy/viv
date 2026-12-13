import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Check, CirclePlay, Fingerprint, LockKeyhole, ShieldCheck } from 'lucide-react';
import type { ActiveRoute } from './HeaderNav';

interface PremiumHeroProps {
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onOpenDemo: () => void;
}

export const PremiumHero: React.FC<PremiumHeroProps> = ({ onNavigate, onOpenDemo }) => {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 850], [0, 72]);
  const imageScale = useTransform(scrollY, [0, 850], [1.04, 1.1]);

  return (
    <section className="bg-white px-3 pb-0 pt-24 text-[#0a1230] sm:px-6 sm:pt-28">
      <div className="relative mx-auto min-h-[820px] max-w-[1600px] overflow-hidden rounded-[28px] border border-[#d5deea] sm:min-h-[900px] sm:rounded-[38px]">
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="absolute inset-0 will-change-transform"
        >
          <motion.img
            src="/images/capability-landscape.png"
            alt="A tactile landscape of layered materials representing workforce capability"
            animate={{ x: [0, -24, 16, 0], y: [0, -7, 5, 0], rotate: [0, 0.18, -0.12, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="h-full w-full object-cover will-change-transform"
          />
        </motion.div>
        <div className="river-shimmer absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/94 via-white/76 to-white/5" />
        <div className="absolute inset-x-0 top-0 h-px bg-white" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-14 text-center sm:px-10 sm:pt-20">
          <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#0a1230]/10 bg-white/70 px-4 py-1.5 text-[13px] font-semibold text-[#33415c] shadow-[0_4px_14px_-8px_rgba(10,18,48,.3)] backdrop-blur"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1268e8]/50"/><span className="relative inline-flex h-2 w-2 rounded-full bg-[#1268e8]"/></span>AI readiness, measured on real work</motion.div>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.08,duration:.65}} className="mx-auto max-w-5xl text-[clamp(3rem,7vw,7.25rem)] font-semibold leading-[.95] tracking-[-.06em] text-[#0a1230]">
            You deployed AI.<span className="mt-1 block font-serif font-normal italic leading-[1] tracking-[-.015em] text-[#1268e8] sm:mt-2">Are your people ready?</span>
          </motion.h1>
          <motion.p initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.16}} className="mx-auto mt-8 max-w-[40rem] text-balance text-[17px] leading-8 text-[#33415c] sm:text-[19px]">
            Vivoki tests how people handle real AI decisions, exposes the gaps that create business risk, and builds verified capability—role by role.
          </motion.p>
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.24}} className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button onClick={()=>onNavigate('assessment')} className="group relative flex items-center gap-4 overflow-hidden rounded-full bg-gradient-to-b from-[#1a2350] to-[#0a1230] py-2.5 pl-8 pr-2.5 text-[15px] font-bold text-white shadow-[0_1px_0_rgba(255,255,255,.18)_inset,0_12px_28px_-10px_rgba(10,18,48,.6)] ring-1 ring-[#0a1230] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_1px_0_rgba(255,255,255,.18)_inset,0_18px_36px_-12px_rgba(10,18,48,.7)] active:translate-y-0 active:scale-[.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2b7bff]/40 cursor-pointer"><span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/10 blur-md transition-all duration-700 group-hover:left-[120%]"/><span className="relative">Test my AI readiness</span><span className="relative grid h-10 w-10 place-items-center rounded-full bg-white text-[#0a1230] transition-transform duration-300 group-hover:translate-x-1"><ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-rotate-45"/></span></button>
            <button onClick={onOpenDemo} className="group flex items-center gap-3 rounded-full border border-white bg-white/70 py-2.5 pl-2.5 pr-8 text-[15px] font-bold text-[#0a1230] shadow-[0_8px_24px_-10px_rgba(10,18,48,.35)] ring-1 ring-[#0a1230]/10 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:ring-[#0a1230]/25 hover:shadow-[0_16px_34px_-12px_rgba(10,18,48,.45)] active:translate-y-0 active:scale-[.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2b7bff]/40 cursor-pointer"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#0a1230]/[.06] text-[#0a1230] transition-colors duration-300 group-hover:bg-[#0a1230] group-hover:text-white"><CirclePlay className="h-[18px] w-[18px]"/></span>Build workforce capability</button>
          </motion.div>
          <motion.ul initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.32}} className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#4a5875]">{['Free 40-question test','No credit card','Results in ~45 minutes'].map(t=><li key={t} className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-[#1268e8]" strokeWidth={3}/>{t}</li>)}</motion.ul>
        </div>

        <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:.35,duration:.65}} className="relative z-10 mx-4 mb-4 mt-12 grid md:absolute md:inset-x-8 md:bottom-8 md:mx-0 md:mb-0 md:mt-0 overflow-hidden rounded-[22px] border border-white/60 bg-white/82 shadow-[0_18px_60px_rgba(14,45,76,.14)] backdrop-blur-xl md:grid-cols-[1.35fr_repeat(3,1fr)]">
          <div className="border-b border-[#dce4ed] p-5 md:border-b-0 md:border-r sm:p-6"><p className="text-[9px] font-black uppercase tracking-[.18em] text-[#1268e8]">What Vivoki proves</p><p className="mt-2 max-w-sm text-sm font-bold leading-5">Can this person use AI effectively, safely, and responsibly in the work they actually do?</p></div>
          {[['40','workplace decisions'],['8','transparent scoring lenses'],['75+','role-based simulations']].map(item=><div key={item[1]} className="border-b border-[#dce4ed] p-5 last:border-0 md:border-b-0 md:border-r md:last:border-r-0 sm:p-6"><b className="text-3xl tracking-tight">{item[0]}</b><p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-[#718198]">{item[1]}</p></div>)}
        </motion.div>
      </div>

      <div className="mx-auto grid max-w-[1500px] border-x border-b border-[#d8e1ec] bg-white sm:grid-cols-2 lg:grid-cols-4">
        {[{icon:ShieldCheck,title:'Transparent scoring',copy:'Every response assessed against 8 published dimensions.'},{icon:LockKeyhole,title:'Private by design',copy:'Encrypted responses. No public-model training.'},{icon:Fingerprint,title:'Verifiable proof',copy:'Public credential IDs with integrity telemetry.'},{icon:Check,title:'Built for deployment',copy:'LTI 1.3, LMS, SSO and cohort administration.'}].map((item,index)=><div key={item.title} className={`p-6 ${index>0?'border-t border-[#d8e1ec] sm:border-l sm:border-t-0':''} ${index===2?'lg:border-l':''}`}><item.icon className="h-5 w-5 text-[#1268e8]"/><h3 className="mt-5 text-sm font-black">{item.title}</h3><p className="mt-2 text-xs leading-5 text-[#718198]">{item.copy}</p></div>)}
      </div>
    </section>
  );
};
