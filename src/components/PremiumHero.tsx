import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Check, CirclePlay, Fingerprint, LockKeyhole, ShieldCheck } from 'lucide-react';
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
        <motion.img
          src="/images/capability-landscape.png"
          alt="A tactile landscape of layered materials representing workforce capability"
          style={{ y: imageY, scale: imageScale }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/94 via-white/76 to-white/5" />
        <div className="absolute inset-x-0 top-0 h-px bg-white" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pt-14 text-center sm:px-10 sm:pt-20">
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} className="inline-flex items-center gap-3 rounded-full border border-[#b9c7d9] bg-white/75 px-4 py-2 text-[10px] font-black uppercase tracking-[.2em] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#1268e8]" /> AI adoption is not AI readiness
          </motion.div>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.08,duration:.65}} className="mx-auto mt-8 max-w-6xl text-[clamp(3.7rem,8.4vw,8.7rem)] font-semibold leading-[.84] tracking-[-.075em]">
            You deployed AI.<br/><span className="font-serif font-normal italic text-[#1268e8]">Are your people ready?</span>
          </motion.h1>
          <motion.p initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.16}} className="mx-auto mt-8 max-w-2xl text-base font-medium leading-7 text-[#485a73] sm:text-lg">
            Vivoki tests how people handle real AI decisions, exposes the gaps that create business risk, and builds verified capability—role by role.
          </motion.p>
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.24}} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button onClick={()=>onNavigate('assessment')} className="group flex items-center gap-7 rounded-full bg-[#0a1230] px-7 py-4 text-sm font-black text-white transition hover:bg-[#1268e8] cursor-pointer">Test my AI readiness <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1"/></button>
            <button onClick={onOpenDemo} className="flex items-center gap-3 rounded-full border border-[#aebdce] bg-white/85 px-7 py-4 text-sm font-black backdrop-blur transition hover:border-[#0a1230] cursor-pointer"><CirclePlay className="h-4 w-4 text-[#1268e8]"/>Build workforce capability</button>
          </motion.div>
          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.32}} className="mt-5 text-[10px] font-bold uppercase tracking-[.15em] text-[#62718a]">Free 40-question diagnostic · No credit card · Results in about 45 minutes</motion.p>
        </div>

        <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:.35,duration:.65}} className="absolute inset-x-4 bottom-4 z-10 grid overflow-hidden rounded-[22px] border border-white/60 bg-white/82 shadow-[0_18px_60px_rgba(14,45,76,.14)] backdrop-blur-xl sm:inset-x-8 sm:bottom-8 md:grid-cols-[1.35fr_repeat(3,1fr)]">
          <div className="border-b border-[#dce4ed] p-5 md:border-b-0 md:border-r sm:p-6"><p className="text-[9px] font-black uppercase tracking-[.18em] text-[#1268e8]">What Vivoki proves</p><p className="mt-2 max-w-sm text-sm font-bold leading-5">Can this person use AI effectively, safely, and responsibly in the work they actually do?</p></div>
          {[['40','workplace decisions'],['8','transparent scoring lenses'],['95','role-based simulations']].map(item=><div key={item[1]} className="border-b border-[#dce4ed] p-5 last:border-0 md:border-b-0 md:border-r md:last:border-r-0 sm:p-6"><b className="text-3xl tracking-tight">{item[0]}</b><p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-[#718198]">{item[1]}</p></div>)}
        </motion.div>
        <button onClick={()=>onNavigate('home','ai-paradox')} aria-label="Continue to the problem" className="absolute bottom-40 left-1/2 z-10 hidden h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-white/60 bg-white/70 backdrop-blur md:grid cursor-pointer"><ArrowDown className="h-4 w-4 animate-bounce"/></button>
      </div>

      <div className="mx-auto grid max-w-[1500px] border-x border-b border-[#d8e1ec] bg-white sm:grid-cols-2 lg:grid-cols-4">
        {[{icon:ShieldCheck,title:'Transparent scoring',copy:'Every response assessed against 8 published dimensions.'},{icon:LockKeyhole,title:'Private by design',copy:'Encrypted responses. No public-model training.'},{icon:Fingerprint,title:'Verifiable proof',copy:'Public credential IDs with integrity telemetry.'},{icon:Check,title:'Built for deployment',copy:'LTI 1.3, LMS, SSO and cohort administration.'}].map((item,index)=><div key={item.title} className={`p-6 ${index>0?'border-t border-[#d8e1ec] sm:border-l sm:border-t-0':''} ${index===2?'lg:border-l':''}`}><item.icon className="h-5 w-5 text-[#1268e8]"/><h3 className="mt-5 text-sm font-black">{item.title}</h3><p className="mt-2 text-xs leading-5 text-[#718198]">{item.copy}</p></div>)}
      </div>
    </section>
  );
};
