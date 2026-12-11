import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Award,
  BarChart3,
  Inbox,
  Search,
  LayoutDashboard,
  FileCheck2,
  BookOpen,
  TrendingUp,
  ChevronRight,
  Sparkles,
  PlayCircle,
} from 'lucide-react';
import { WaveDivider, VivokiLogo } from './VivokiBrand';
import { DOMAIN_PILLARS, NEED_CARDS, ORG_SANDBOX_DATA, SAMPLE_CERTIFICATE } from '../data/vivokiData';
import type { ActiveRoute } from './HeaderNav';

interface HeroShowcaseProps {
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onOpenDemo: () => void;
}

type WorkspaceView = 'matrix' | 'hr' | 'simulation' | 'certificate';

/* Custom SVG 4-Axis Radar Polygon for Sarah's Intelligence Matrix */
const DomainRadarSvg: React.FC = () => {
  // Axes: Top (Foundations 82), Right (Functional 76), Bottom (Compliance 74), Left (Security 80)
  const cx = 75;
  const cy = 75;
  const r = 52;
  const points = [
    [cx, cy - r * 0.82],
    [cx + r * 0.76, cy],
    [cx, cy + r * 0.74],
    [cx - r * 0.8, cy],
  ]
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ');

  return (
    <svg viewBox="0 0 150 150" className="w-36 h-36 shrink-0" aria-label="4-Domain Capability Radar">
      {[1, 0.7, 0.4].map((scale) => (
        <polygon
          key={scale}
          points={`${cx},${cy - r * scale} ${cx + r * scale},${cy} ${cx},${cy + r * scale} ${cx - r * scale},${cy}`}
          fill="none"
          stroke="rgba(22, 143, 240, 0.22)"
          strokeWidth="1"
        />
      ))}
      <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke="rgba(22,143,240,0.18)" strokeWidth="1" />
      <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke="rgba(22,143,240,0.18)" strokeWidth="1" />
      <polygon points={points} fill="rgba(22, 143, 240, 0.24)" stroke="#168FF0" strokeWidth="2.2" />
      <circle cx={cx} cy={cy - r * 0.82} r="3.5" fill="#D97706" />
      <circle cx={cx + r * 0.76} cy={cy} r="3.5" fill="#168FF0" />
      <circle cx={cx} cy={cy + r * 0.74} r="3.5" fill="#7C3AED" />
      <circle cx={cx - r * 0.8} cy={cy} r="3.5" fill="#059669" />
      <text x={cx} y="14" textAnchor="middle" className="fill-[#626B94] text-[8px] font-bold">
        FOUNDATIONS
      </text>
      <text x="136" y={cy + 3} textAnchor="middle" className="fill-[#626B94] text-[8px] font-bold">
        FUNC
      </text>
      <text x={cx} y="143" textAnchor="middle" className="fill-[#626B94] text-[8px] font-bold">
        ETHICS
      </text>
      <text x="15" y={cy + 3} textAnchor="middle" className="fill-[#626B94] text-[8px] font-bold">
        SEC
      </text>
    </svg>
  );
};

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({ onNavigate, onOpenDemo }) => {
  const [view, setView] = useState<WorkspaceView>('matrix');

  return (
    <section className="relative bg-vivoki-hero-canvas pt-24 sm:pt-28 pb-12 overflow-hidden">
      {/* Soft Organic Sweeping Ice-Sky Backdrop Shape (Inspired by Panel 2 & 3 of Reference Image) */}
      <div className="absolute top-0 inset-x-0 h-[560px] bg-gradient-to-b from-[#F4F9FF] via-[#EBF7FD]/65 to-white pointer-events-none" />
      <div className="hidden lg:block absolute top-20 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#E2F3FE]/70 blur-3xl pointer-events-none" />
      <div className="absolute inset-x-0 top-20 h-96 bg-architectural-dots opacity-45 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Hero Header (Faithful to Vivoki + Elevated Editorial Typography) */}
        <div className="text-center max-w-4xl mx-auto space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#DCE8F5] shadow-[0_2px_10px_rgba(17,0,69,0.04)] text-[11px] font-bold uppercase tracking-[0.14em] text-[#168FF0]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#168FF0]" />
            <span>AI Skill Intelligence Platform</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="font-display text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight leading-[1.05] text-[#110045]"
          >
            Understand your AI readiness.{' '}
            <span className="block font-serif italic font-normal text-[#168FF0] mt-1">
              Build real capability.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="text-base sm:text-lg text-[#626B94] max-w-2xl mx-auto leading-relaxed"
          >
            Assess your practical AI judgment across real-world workplace scenarios and get a personalized learning path,
            95 role simulations, and verified capability proof.
          </motion.p>

          {/* Clean Primary CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-1"
          >
            <button
              onClick={() => onNavigate('assessment')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#110045] hover:bg-[#1D0A6B] text-white font-semibold text-sm sm:text-base shadow-[0_12px_28px_rgba(17,0,69,0.22)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Take the Assessment</span>
              <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
            </button>

            <button
              onClick={onOpenDemo}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#DCE8F5] hover:border-[#168FF0] text-[#110045] font-semibold text-sm sm:text-base shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-[#168FF0]" />
              <span>Request a Demo</span>
            </button>

            <button
              onClick={() => onNavigate('home', 'platform-tour')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#626B94] hover:text-[#110045] transition-colors cursor-pointer"
            >
              <PlayCircle className="w-4 h-4 text-[#168FF0]" />
              <span>Platform Tour (0:52)</span>
            </button>
          </motion.div>

          {/* Clean Metadata Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 px-5 py-2 rounded-full bg-white border border-[#E2E8F0] shadow-xs text-xs font-medium text-[#626B94]"
          >
            <span>40 questions</span>
            <span className="text-[#CBD5E1]">•</span>
            <span>about 45 min</span>
            <span className="text-[#CBD5E1]">•</span>
            <span className="text-[#059669] font-semibold">Free</span>
            <span className="text-[#CBD5E1]">•</span>
            <span className="inline-flex items-center gap-1 text-[#110045] font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" /> Verified certificate
            </span>
          </motion.div>
        </div>

        {/* FLAGSHIP INTERACTIVE SAAS WORKSPACE STAGE (Full Desktop App Experience + Perspective Switcher) */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28 }}
          className="mt-10 sm:mt-12 relative"
        >
          {/* Subtle Layered Perspective Frame inspired by Reference Image */}
          <div className="hidden md:block absolute -inset-x-6 -top-3 bottom-6 rounded-[32px] bg-gradient-to-b from-[#EBF7FD] to-white border border-[#D6EAFF] -z-10" />

          <div className="studio-card-elevated rounded-[24px] overflow-hidden">
            {/* Top App Toolbar & Perspective Tabs */}
            <div className="px-4 sm:px-6 py-3 bg-[#FAFCFF] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0]" />
                <span className="ml-2 text-xs font-mono text-[#626B94]">
                  app.vivoki.ai /{' '}
                  <strong className="text-[#110045]">
                    {view === 'matrix'
                      ? 'workspace / intelligence-matrix'
                      : view === 'hr'
                      ? 'organization / xyz-tech / hr'
                      : view === 'simulation'
                      ? 'simulations / inbox-triage'
                      : 'verify / VVK-2026-CERT-9041'}
                  </strong>
                </span>
              </div>

              <div className="flex items-center gap-1 bg-[#F1F5F9] p-1 rounded-xl">
                {[
                  { id: 'matrix' as const, label: 'Learner Matrix', icon: BarChart3 },
                  { id: 'hr' as const, label: 'HR Command', icon: Building2 },
                  { id: 'simulation' as const, label: 'Inbox Sim', icon: Inbox },
                  { id: 'certificate' as const, label: 'Certificate', icon: Award },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setView(t.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      view === t.id
                        ? 'bg-white text-[#110045] shadow-xs'
                        : 'text-[#626B94] hover:text-[#110045]'
                    }`}
                  >
                    <t.icon className="w-3.5 h-3.5 text-[#168FF0]" />
                    <span className="hidden sm:inline">{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Real Multi-Column SaaS Application UI */}
            <div className="grid md:grid-cols-12 min-h-[420px]">
              {/* Left Workspace Sidebar (Exact Vivoki Workspace Nav Structure!) */}
              <div className="hidden md:flex md:col-span-3 flex-col justify-between bg-[#0B1536] text-white p-5">
                <div className="space-y-6">
                  <div className="pb-4 border-b border-white/10">
                    <VivokiLogo variant="dark" size="sm" />
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-sky-300/70 mb-2.5">
                      Workspace
                    </p>
                    <div className="space-y-1">
                      {[
                        { label: 'Dashboard', icon: LayoutDashboard, active: view === 'matrix', target: 'matrix' as const },
                        { label: 'Assessment Results', icon: FileCheck2, active: view === 'hr', target: 'hr' as const },
                        { label: 'Learning', icon: BookOpen, active: false, route: 'learn' as const },
                        { label: 'Progress & Sims', icon: TrendingUp, active: view === 'simulation', target: 'simulation' as const },
                        { label: 'Credentials', icon: Award, active: view === 'certificate', target: 'certificate' as const },
                      ].map((nav) => (
                        <button
                          key={nav.label}
                          onClick={() => (nav.route ? onNavigate(nav.route) : nav.target && setView(nav.target))}
                          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                            nav.active
                              ? 'bg-[#168FF0] text-white font-semibold'
                              : 'text-slate-300 hover:bg-white/8 hover:text-white'
                          }`}
                        >
                          <nav.icon className="w-4 h-4 shrink-0" />
                          <span>{nav.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/8 border border-white/10 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#168FF0] flex items-center justify-center font-bold text-xs">
                    SJ
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate">Sarah Jenkins</p>
                    <p className="text-[10px] text-emerald-300 font-medium">✓ Verified Profile</p>
                  </div>
                </div>
              </div>

              {/* Right Main Dashboard Viewport */}
              <div className="md:col-span-9 p-5 sm:p-7 bg-[#FAFCFF]">
                <AnimatePresence mode="wait">
                  {view === 'matrix' && (
                    <motion.div
                      key="matrix"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#626B94]">
                            <span>Dashboard / AI Readiness Workspace</span>
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                              VERIFIED
                            </span>
                          </div>
                          <h2 className="font-display font-bold text-xl text-[#110045] mt-1">Good evening, Sarah!</h2>
                        </div>
                        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#626B94]">
                          <Search className="w-3.5 h-3.5 text-[#168FF0]" />
                          <span>Search skills, modules...</span>
                        </div>
                      </div>

                      {/* Matrix Hero Panel */}
                      <div className="rounded-2xl bg-[#0B1536] text-white p-5 sm:p-6 grid lg:grid-cols-12 gap-5 items-center">
                        <div className="lg:col-span-7 space-y-2.5">
                          <span className="text-[10px] font-mono uppercase tracking-widest text-[#38BDF8]">
                            AI Intelligence Matrix
                          </span>
                          <h3 className="font-display font-bold text-lg sm:text-xl leading-snug">
                            Know where you stand. See what to master next.
                          </h3>
                          <p className="text-xs text-slate-300">
                            4 domains tested • Diagnostic Benchmark Oct 2026
                          </p>
                          <div className="flex flex-wrap gap-2 pt-1">
                            <button
                              onClick={() => onNavigate('home', 'how-it-works')}
                              className="px-3.5 py-2 rounded-lg bg-white text-[#110045] text-xs font-bold hover:bg-sky-50 cursor-pointer"
                            >
                              Explore Detailed Breakdown
                            </button>
                            <button
                              onClick={() => onNavigate('learn')}
                              className="px-3.5 py-2 rounded-lg bg-[#168FF0] text-white text-xs font-bold hover:bg-[#02B7EB] cursor-pointer"
                            >
                              Continue Learning
                            </button>
                          </div>
                        </div>

                        <div className="lg:col-span-5 rounded-xl bg-white/8 border border-white/15 p-4 flex items-center justify-between gap-4">
                          <div>
                            <p className="text-[10px] font-mono text-sky-300">READINESS INDEX</p>
                            <p className="font-display text-4xl font-extrabold mt-0.5">
                              78 <span className="text-sm font-normal text-slate-300">/ 100</span>
                            </p>
                            <p className="text-xs text-emerald-300 font-semibold mt-1">
                              Proficient • Top 22% of cohort
                            </p>
                          </div>
                          <ShieldCheck className="w-10 h-10 text-[#02B7EB] shrink-0" />
                        </div>
                      </div>

                      {/* 4-Domain Bars + Custom SVG Radar */}
                      <div className="grid lg:grid-cols-12 gap-4 items-center">
                        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3">
                          {DOMAIN_PILLARS.map((d) => (
                            <div key={d.id} className="p-3.5 rounded-xl bg-white border border-[#E2E8F0]">
                              <div className="flex justify-between text-xs font-bold mb-1.5">
                                <span className="text-[#110045]">{d.shortTitle}</span>
                                <span style={{ color: d.accent }}>{d.score}%</span>
                              </div>
                              <div className="h-2 rounded-full bg-[#F1F5F9] overflow-hidden">
                                <div className="h-full rounded-full" style={{ width: `${d.score}%`, backgroundColor: d.accent }} />
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="lg:col-span-5 p-3.5 rounded-xl bg-white border border-[#E2E8F0] flex items-center gap-3">
                          <DomainRadarSvg />
                          <div className="space-y-1.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C3AED]">
                              Next Best Action
                            </span>
                            <p className="text-xs font-bold text-[#110045] leading-snug">
                              Compliance &amp; Ethical AI Implementation
                            </p>
                            <button
                              onClick={() => onNavigate('learn')}
                              className="inline-flex items-center gap-1 text-xs font-bold text-[#168FF0] hover:underline cursor-pointer"
                            >
                              Open Module <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {view === 'hr' && (
                    <motion.div
                      key="hr"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                            LIVE ORGANIZATION SANDBOX
                          </span>
                          <h3 className="font-display font-bold text-xl text-[#110045] mt-1">
                            {ORG_SANDBOX_DATA.companyName} — HR Command Center
                          </h3>
                        </div>
                        <button
                          onClick={() => onNavigate('org-hr')}
                          className="px-4 py-2 rounded-xl bg-[#110045] text-white text-xs font-bold hover:bg-[#1D0A6B] cursor-pointer"
                        >
                          Launch Full HR Sandbox →
                        </button>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { label: 'Licensed Seats', val: '94 / 120' },
                          { label: 'Completed', val: '78 (83%)' },
                          { label: 'Avg Readiness', val: '84.5 / 100' },
                          { label: 'AI Credits', val: '3,760' },
                        ].map((k) => (
                          <div key={k.label} className="p-4 rounded-xl bg-white border border-[#E2E8F0]">
                            <p className="text-xs text-[#626B94]">{k.label}</p>
                            <p className="font-display font-extrabold text-xl text-[#110045] mt-1">{k.val}</p>
                          </div>
                        ))}
                      </div>

                      <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] space-y-3">
                        <p className="text-xs font-bold text-[#110045]">Workforce Readiness Bands</p>
                        {ORG_SANDBOX_DATA.readinessDistribution.map((b) => (
                          <div key={b.band} className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="font-medium text-[#626B94]">{b.band}</span>
                              <span className="font-mono font-bold text-[#110045]">
                                {b.pct}% ({b.count} staff)
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-[#F1F5F9] overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${b.pct}%`, backgroundColor: b.color }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {view === 'simulation' && (
                    <motion.div
                      key="simulation"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#168FF0] bg-[#EBF7FD] px-2.5 py-0.5 rounded-full">
                            6 DEPARTMENT SUITES • 95 SCENARIOS
                          </span>
                          <h3 className="font-display font-bold text-xl text-[#110045] mt-1">
                            Real Email Inbox Triage Simulator
                          </h3>
                        </div>
                        <button
                          onClick={() => onNavigate('simulations')}
                          className="px-4 py-2 rounded-xl bg-[#168FF0] text-white text-xs font-bold hover:bg-[#1170C0] cursor-pointer"
                        >
                          Play 95 Scenarios →
                        </button>
                      </div>

                      <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-mono text-[#626B94]">From: talent-ops-bot@vivoki-sim.internal</span>
                          <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold text-[10px]">
                            CRITICAL DILEMMA
                          </span>
                        </div>
                        <h4 className="font-display font-bold text-base text-[#110045]">
                          URGENT: AI Screener Auto-Rejected 14 Candidates With Career Gaps
                        </h4>
                        <p className="text-xs sm:text-sm text-[#626B94] leading-relaxed">
                          Evaluates 6 behavioral competencies in real time as employees choose between automated speed
                          and human-in-the-loop governance across HR, Engineering, Finance, Sales, Marketing &amp; Cyber.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {view === 'certificate' && (
                    <motion.div
                      key="certificate"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="p-6 rounded-2xl bg-white border-2 border-[#168FF0]/25 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-[#168FF0]">ID: {SAMPLE_CERTIFICATE.id}</span>
                        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold">
                          ✓ Publicly Verified Credential
                        </span>
                      </div>
                      <div>
                        <h3 className="font-serif italic text-3xl text-[#110045]">{SAMPLE_CERTIFICATE.recipient}</h3>
                        <p className="text-xs text-[#626B94] mt-0.5">{SAMPLE_CERTIFICATE.track}</p>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {SAMPLE_CERTIFICATE.domains.map((d) => (
                          <div key={d.label} className="p-3 rounded-xl bg-[#FAFCFF] border border-[#E2E8F0] text-center">
                            <p className="font-display font-extrabold text-lg text-[#110045]">{d.score}%</p>
                            <p className="text-[11px] text-[#626B94]">{d.label}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0] text-xs text-[#626B94]">
                        <span>Signed by {SAMPLE_CERTIFICATE.signedBy}</span>
                        <button
                          onClick={() => onNavigate('verify')}
                          className="font-bold text-[#168FF0] hover:underline cursor-pointer"
                        >
                          Open Public Registry →
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Reference-Image Pattern: Clean 3-Card Bridging Capability Gap Row */}
        <div id="the-need" className="mt-14 grid md:grid-cols-3 gap-6">
          {NEED_CARDS.map((card) => (
            <div
              key={card.index}
              className="studio-card rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-[#168FF0] bg-[#EBF7FD] px-2.5 py-1 rounded-md">
                  {card.index}
                </span>
                <Sparkles className="w-4 h-4 text-[#CBD5E1]" />
              </div>
              <h3 className="font-display font-bold text-lg text-[#110045]">{card.title}</h3>
              <p className="text-xs font-semibold text-[#168FF0] mt-1">{card.subtitle}</p>
              <p className="text-sm text-[#626B94] mt-2.5 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Sweeping Organic Wave Transition */}
      <div className="mt-12">
        <WaveDivider fill="#F4F8FC" variant="gentle" />
      </div>
    </section>
  );
};
