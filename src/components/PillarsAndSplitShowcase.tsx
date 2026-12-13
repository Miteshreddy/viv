import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Shield, Cpu, Scale, Workflow } from 'lucide-react';
import { WORKPLACE_STATS, DOMAIN_PILLARS } from '../data/vivokiData';
import type { ActiveRoute } from './HeaderNav';

interface PillarsAndSplitShowcaseProps {
  onNavigate: (route: ActiveRoute) => void;
}

const DOMAIN_ICONS = {
  foundational: Cpu,
  functional: Workflow,
  compliance: Scale,
  security: Shield,
};

export const PillarsAndSplitShowcase: React.FC<PillarsAndSplitShowcaseProps> = ({ onNavigate }) => {
  const [activePillarId, setActivePillarId] = useState(DOMAIN_PILLARS[0].id);
  const activePillar = DOMAIN_PILLARS.find((d) => d.id === activePillarId) || DOMAIN_PILLARS[0];

  return (
    <>
      {/* SECTION: THE WORKPLACE REALITY (Clean Editorial Data Strip — No Generic Boxy Cards) */}
      <section id="ai-paradox" className="py-16 sm:py-20 bg-[#F4F8FC] border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#168FF0]">
                The Workplace Reality
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#110045] mt-2 tracking-tight">
                The workplace AI gap.
              </h2>
            </div>
            <p className="text-sm text-[#626B94] max-w-md">
              Executive priority is near-universal, yet most employees operate without structured readiness verification.
            </p>
          </div>

          {/* Architectural Hairline-Divided Metric Strip */}
          <div className="studio-card rounded-3xl overflow-hidden grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            {WORKPLACE_STATS.map((item, idx) => (
              <motion.div
                key={item.headline}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="p-6 sm:p-7 flex flex-col justify-between hover:bg-[#FAFCFF] transition-colors"
              >
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-4xl sm:text-[42px] font-extrabold tracking-tight text-[#110045]">
                      {item.stat}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#168FF0]">
                      {item.label}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[#110045] mt-3">{item.headline}</h3>
                  <p className="text-xs text-[#626B94] mt-1.5 leading-relaxed">{item.detail}</p>
                </div>
                <p className="text-[11px] font-semibold text-[#94A3B8] mt-5 pt-3 border-t border-[#F1F5F9]">
                  {item.source}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: 4 STRATEGIC PILLARS — Reference Image Asymmetric Split Showcase */}
      <section id="domains" className="py-20 sm:py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {/* Split Block 1: 4 Strategic Pillars */}
          <div className="space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#168FF0]">
                  Strategic Capability Pillars
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#110045] mt-2 tracking-tight">
                  Build real AI capability across your team with Vivoki.
                </h2>
              </div>

              {/* Clean Segmented Pillar Selector */}
              <div className="flex flex-wrap gap-2">
                {DOMAIN_PILLARS.map((pillar) => {
                  const Icon = DOMAIN_ICONS[pillar.id as keyof typeof DOMAIN_ICONS];
                  const active = pillar.id === activePillarId;
                  return (
                    <button
                      key={pillar.id}
                      onClick={() => setActivePillarId(pillar.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#110045] text-white border-[#110045] shadow-md'
                          : 'bg-[#FAFCFF] text-[#626B94] border-[#E2E8F0] hover:text-[#110045] hover:border-[#168FF0]'
                      }`}
                    >
                      <Icon className="w-4 h-4" style={{ color: active ? '#38BDF8' : pillar.accent }} />
                      <span>{pillar.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric Reference-Style Split: Left Structured Checklists, Right Seamless Visual Stage */}
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                    style={{ backgroundColor: activePillar.surface, color: activePillar.badgeText }}
                  >
                    Pillar {activePillar.code} • Verified Workplace Competency
                  </span>
                  <h3 className="font-display text-3xl font-extrabold text-[#110045]">{activePillar.title}</h3>
                  <p className="text-sm sm:text-base text-[#626B94] leading-relaxed">{activePillar.summary}</p>
                </div>

                {/* Reference-Image 2-Column Clean Icon Feature Grid */}
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {activePillar.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="p-4 rounded-xl bg-[#FAFCFF] border border-[#E2E8F0] hover:bg-white hover:border-[#168FF0]/50 hover:shadow-sm transition-all flex items-start gap-3"
                    >
                      <span
                        className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: activePillar.surface }}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" style={{ color: activePillar.accent }} />
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#110045] leading-snug">{cap}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {activePillar.outcomes.map((o) => (
                    <span
                      key={o}
                      className="px-3.5 py-1.5 rounded-lg bg-[#F0FDF4] text-[#059669] text-xs font-semibold border border-emerald-200/80"
                    >
                      ✓ {o}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Visual Stage (Organic Soft Sky Backdrop + Framed Isometric Art) */}
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-[28px] bg-gradient-to-br from-[#EBF7FD] via-[#F4F8FC] to-white p-6 sm:p-8 border border-[#DCE8F5]">
                  <div className="rounded-2xl overflow-hidden bg-white shadow-lg border border-[#E2E8F0]">
                    <img
                      src="/images/hero-intelligence.jpg"
                      alt="Vivoki 4-Pillar Intelligence Matrix"
                      className="w-full h-72 sm:h-80 object-cover"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
                    <div>
                      <p className="text-[11px] font-mono font-bold text-[#168FF0]">TARGET READINESS BAND</p>
                      <p className="font-display font-bold text-sm text-[#110045]">
                        Proficient Threshold: 70–100% across all 4 domains
                      </p>
                    </div>
                    <button
                      onClick={() => onNavigate('assessment')}
                      className="text-xs font-bold text-[#110045] hover:text-[#168FF0] inline-flex items-center gap-1 cursor-pointer"
                    >
                      Benchmark Yours <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Split Block 2 (Flipped Left Visual / Right Feature Matrix — Reference Image Alternating Pattern) */}
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative rounded-[28px] bg-gradient-to-tr from-[#EBF7FD] via-white to-[#F4F8FC] p-6 sm:p-8 border border-[#DCE8F5]">
                <div className="rounded-2xl overflow-hidden bg-white shadow-lg border border-[#E2E8F0]">
                  <img
                    src="/images/ai-tutor-voice.jpg"
                    alt="Vivoki Voice AI Tutor and Story Curriculum"
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                  {[
                    { k: '+50 XP', v: 'Daily Quiz' },
                    { k: '30s / 60s', v: 'Rapid Blitz' },
                    { k: '95 Sims', v: 'Inbox Triage' },
                  ].map((s) => (
                    <div key={s.v} className="p-2.5 rounded-xl bg-white border border-[#E2E8F0]">
                      <p className="font-display font-extrabold text-sm text-[#168FF0]">{s.k}</p>
                      <p className="text-[11px] font-semibold text-[#626B94]">{s.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#168FF0]">
                Habit-Forming Upskilling Ecosystem
              </span>
              <h3 className="font-display text-3xl font-extrabold text-[#110045] leading-tight">
                Engineered for daily engagement—not one-off compliance slides.
              </h3>
              <p className="text-sm sm:text-base text-[#626B94] leading-relaxed">
                After baselining your capability, Vivoki turns passive theory into muscle memory through Maya &amp; Alex
                narrative lessons, a speaking AI Voice Tutor, 30-second Rapid Fire Blitz drills, and 95 realistic inbox
                simulations.
              </p>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {[
                  { title: 'Maya & Alex Stories', desc: '10-minute real workplace dilemmas with instant rules of thumb.' },
                  { title: 'Speaking Voice AI Tutor', desc: 'Interactive spoken coaching targeting your lowest-scoring domain.' },
                  { title: 'Rapid Fire Blitz & +50 XP', desc: '30s/60s timed drills building multi-day mastery streaks.' },
                  { title: '19 Role Specializations', desc: 'Targeted scenarios for HR, Engineering, Finance, Sales, Marketing & Cyber.' },
                ].map((f) => (
                  <div key={f.title} className="p-4 rounded-xl bg-[#FAFCFF] border border-[#E2E8F0]">
                    <p className="font-display font-bold text-sm text-[#110045]">{f.title}</p>
                    <p className="text-xs text-[#626B94] mt-1 leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate('learn')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#110045] text-white text-sm font-semibold hover:bg-[#1D0A6B] transition-colors cursor-pointer"
              >
                <span>Open Workforce Curriculum &amp; Blitz</span>
                <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
