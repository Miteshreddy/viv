import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ScanLine } from 'lucide-react';
import { EIGHT_SCORING_PARAMETERS } from '../data/vivokiData';

export const ScoringLab: React.FC = () => {
  const [active, setActive] = useState(0);
  const item = EIGHT_SCORING_PARAMETERS[active];
  return (
    <section className="section-scoring border-b border-[#dbe3ee] bg-[#f7f9fc] px-5 py-24 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="premium-kicker text-[#1268e8]">THE EVIDENCE FINGERPRINT</p>
            <h2 className="mt-6 text-5xl font-semibold leading-[.9] tracking-[-.06em] sm:text-7xl">One answer.<br/>Eight signals.</h2>
            <p className="mt-7 max-w-md text-sm leading-6 text-[#62718a]">A score is only useful when you can explain it. Vivoki separates every response into the behaviors leaders actually need to improve.</p>
            <div className="relative mt-12 aspect-square max-w-[470px]">
              <div className="absolute inset-0 rounded-full border border-[#cbd7e5]"/>
              <div className="absolute inset-[11%] rounded-full border border-dashed border-[#cbd7e5] animate-[spin_28s_linear_infinite]"/>
              <div className="absolute inset-[22%] rounded-full border border-[#dbe4ef]"/>
              <motion.div key={item.name} initial={{scale:.94,opacity:0}} animate={{scale:1,opacity:1}} className="absolute inset-[31%] grid place-items-center rounded-full shadow-[0_24px_70px_rgba(18,104,232,.18)]" style={{background:`conic-gradient(#1268e8 0 ${item.score}%, #dce7f5 ${item.score}% 100%)`}}>
                <div className="absolute inset-[9px] rounded-full bg-white"/>
                <div className="relative text-center"><span className="text-5xl font-semibold tracking-[-.06em]">{item.score}</span><span className="block text-[8px] font-black uppercase tracking-[.18em] text-[#718198]">signal strength</span></div>
              </motion.div>
              {EIGHT_SCORING_PARAMETERS.map((lens,index)=>{
                const angle=(index/8)*Math.PI*2-Math.PI/2;
                const x=50+45*Math.cos(angle); const y=50+45*Math.sin(angle);
                return <button key={lens.name} onClick={()=>setActive(index)} aria-label={`View ${lens.name}`} className={`absolute grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-[9px] font-black transition cursor-pointer ${active===index?'border-[#1268e8] bg-[#1268e8] text-white scale-110':'border-[#c5d2e1] bg-white text-[#62718a] hover:border-[#1268e8]'}`} style={{left:`${x}%`,top:`${y}%`}}>{String(index+1).padStart(2,'0')}</button>
              })}
              <ScanLine className="absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 text-[#1268e8]/5" strokeWidth={.4}/>
            </div>
          </div>

          <div className="border-t border-[#cbd7e5]">
            {EIGHT_SCORING_PARAMETERS.map((lens,index)=><button key={lens.name} onClick={()=>setActive(index)} className={`group grid w-full grid-cols-[42px_1fr_auto] gap-4 border-b border-[#cbd7e5] py-5 text-left transition cursor-pointer sm:grid-cols-[54px_180px_1fr_auto] sm:items-center ${active===index?'text-[#0a1230]':'text-[#718198] hover:text-[#0a1230]'}`}><span className={`font-mono text-[10px] ${active===index?'text-[#1268e8]':'text-[#9aa7b8]'}`}>{String(index+1).padStart(2,'0')}</span><b className="col-span-2 text-base sm:col-span-1">{lens.name}</b><span className="col-start-2 col-end-4 text-xs leading-5 sm:col-auto">{lens.description}</span><span className={`col-start-3 row-start-1 grid h-8 w-8 place-items-center rounded-full border sm:col-auto sm:row-auto ${active===index?'border-[#1268e8] bg-[#1268e8] text-white':'border-[#cbd7e5] bg-white'}`}><ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-.5 group-hover:-translate-y-.5"/></span>{active===index&&<motion.div layoutId="score-line" className="col-span-full h-1 overflow-hidden rounded-full bg-[#e1e8f1]"><motion.div initial={{width:0}} animate={{width:`${lens.score}%`}} className="h-full rounded-full bg-[#1268e8]"/></motion.div>}</button>)}
          </div>
        </div>
      </div>
    </section>
  );
};
