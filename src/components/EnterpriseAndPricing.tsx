import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  ShieldCheck,
  GraduationCap,
  Sliders,
  ArrowRight,
  Users,
  Sparkles,
  Layers,
} from 'lucide-react';
import { WaveDivider } from './VivokiBrand';
import type { ActiveRoute } from './HeaderNav';

interface EnterpriseAndPricingProps {
  onNavigate: (route: ActiveRoute) => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
}

export const EnterpriseAndPricing: React.FC<EnterpriseAndPricingProps> = ({ onNavigate, onOpenAuth }) => {
  const [pricingTab, setPricingTab] = useState<'individuals' | 'organizations'>('organizations');
  const [seats, setSeats] = useState(50);
  const [isUniversity, setIsUniversity] = useState(false);

  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadForm, setLeadForm] = useState({
    name: '',
    email: '',
    org: '',
    size: '50–250',
    objective: '',
  });

  const perSeatRate = isUniversity ? 3 : 7;
  const dashboardFee = seats >= 250 ? 0 : seats >= 50 ? 79 : 29;
  const estimatedMonthly = seats * perSeatRate + dashboardFee;

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLeadSubmitted(true);
  };

  return (
    <>
      {/* SECTION: ENTERPRISE CAPABILITY INTELLIGENCE (Inspired by Panel 4 & 5 Royal Blue Geometric Masked Layout) */}
      <section id="teams" className="relative bg-vivoki-royal-band text-white pt-4 pb-28 sm:pb-36 overflow-hidden">
        <WaveDivider fill="#FFFFFF" flip variant="gentle" className="mb-10" />
        <div className="absolute inset-0 bg-architectural-dots-light opacity-25 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Top Split: Narrative + Diamond/Diagonal Masked Enterprise Photography (Directly inspired by Panel 4 & 5!) */}
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/12 border border-white/20 text-sky-100 text-xs font-bold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5 text-[#38BDF8]" /> Enterprise Capability Intelligence
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.1] tracking-tight">
                Assess and build AI-ready teams across every department.
              </h2>
              <p className="text-sky-100/90 max-w-2xl text-base leading-relaxed">
                Turn uncertain AI adoption into verified workforce capability with cohort readiness analytics, 1-coin
                role micro-simulations, and zero-password LTI 1.3 LMS integration.
              </p>

              <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
                {[
                  {
                    icon: Users,
                    title: 'Cohort Capability',
                    desc: 'Benchmark teams across all 4 AI readiness pillars & maturity bands.',
                  },
                  {
                    icon: Layers,
                    title: 'Precision Micro-Simulations',
                    desc: 'Deploy 95 realistic inbox dilemmas tailored to HR, Eng, Finance & Cyber.',
                  },
                  {
                    icon: ShieldCheck,
                    title: 'Enterprise Guardrails',
                    desc: 'Isolated inference endpoints, Fair-Test telemetry & verifiable audit trails.',
                  },
                  {
                    icon: GraduationCap,
                    title: 'Turnkey LTI 1.3 SSO',
                    desc: 'Seamless launch & AGS gradebook passback in Moodle, Canvas & Classroom.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md"
                  >
                    <item.icon className="w-5 h-5 text-[#38BDF8] mb-2" />
                    <h3 className="font-display font-bold text-sm">{item.title}</h3>
                    <p className="text-xs text-sky-100/80 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => onNavigate('org-hr')}
                  className="px-5 py-3 rounded-xl bg-white text-[#110045] font-bold text-sm hover:bg-sky-50 shadow-lg transition-colors cursor-pointer"
                >
                  Open XYZ Tech HR Demo →
                </button>
                <button
                  onClick={() => onNavigate('org-guide')}
                  className="px-5 py-3 rounded-xl bg-white/12 border border-white/25 text-white font-semibold text-sm hover:bg-white/20 transition-colors cursor-pointer"
                >
                  LTI 1.3 LMS Guide (Moodle • Canvas)
                </button>
              </div>
            </div>

            {/* Right Geometric Masked Enterprise Photo + Overlapping KPI Callouts (Reference Panel 4/5 Style) */}
            <div className="lg:col-span-5 relative flex flex-col items-center">
              <div className="relative w-full max-w-md">
                <div className="rounded-[28px] overflow-hidden border-2 border-white/25 shadow-2xl">
                  <img
                    src="/images/enterprise-team.jpg"
                    alt="Enterprise Workforce AI Readiness Team"
                    className="w-full h-80 object-cover"
                  />
                </div>

                {/* Overlapping Crisp White KPI Card (Reference Image Signature) */}
                <div className="mt-4 sm:mt-0 sm:absolute -bottom-6 -left-5 bg-white text-[#110045] rounded-2xl p-4 shadow-2xl border border-[#E2E8F0] max-w-[240px]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                    XYZ TECH SANDBOX
                  </span>
                  <p className="font-display font-extrabold text-2xl mt-0.5">84.5 / 100</p>
                  <p className="text-xs text-[#626B94]">94 / 120 Licensed Seats • 83% Done</p>
                </div>

                <div className="hidden sm:block absolute -top-4 -right-4 bg-white text-[#110045] rounded-2xl px-4 py-3 shadow-xl border border-[#E2E8F0]">
                  <p className="text-[10px] font-mono font-bold text-[#168FF0]">SUPPORTED LMS</p>
                  <p className="text-xs font-bold mt-0.5">Moodle • Canvas • Classroom</p>
                </div>
              </div>
            </div>
          </div>

          {/* Inline Enterprise Team Demo Form Bar */}
          <div id="demo-form" className="rounded-3xl bg-white text-[#110045] p-6 sm:p-8 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#168FF0]">
                  Book a Custom Rollout Walkthrough
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold">Request a live team demo</h3>
                <p className="text-sm text-[#626B94] leading-relaxed">
                  See how Vivoki benchmarks cohorts, configures department simulations, and syncs LTI 1.3 grades with
                  your LMS in under 15 minutes.
                </p>
              </div>

              <div className="lg:col-span-7">
                {leadSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 rounded-2xl bg-[#F0FDF4] border border-emerald-200 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
                      <div>
                        <p className="font-display font-bold text-base text-[#110045]">
                          Demo Request Confirmed for {leadForm.name || 'Your Team'}!
                        </p>
                        <p className="text-xs text-[#626B94]">
                          Jump straight into the live XYZ Technologies sandbox while we follow up.
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => onNavigate('org-hr')}
                      className="px-4 py-2 rounded-xl bg-[#110045] text-white text-xs font-bold cursor-pointer"
                    >
                      Open Sandbox →
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="grid sm:grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      placeholder="Full Name"
                      className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#168FF0]"
                    />
                    <input
                      required
                      type="email"
                      value={leadForm.email}
                      onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                      placeholder="Work Email"
                      className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#168FF0]"
                    />
                    <input
                      required
                      type="text"
                      value={leadForm.org}
                      onChange={(e) => setLeadForm({ ...leadForm, org: e.target.value })}
                      placeholder="Organization"
                      className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#168FF0]"
                    />
                    <select
                      value={leadForm.size}
                      onChange={(e) => setLeadForm({ ...leadForm, size: e.target.value })}
                      className="px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#168FF0]"
                    >
                      <option value="10–50">Team Size: 10–50</option>
                      <option value="50–250">Team Size: 50–250</option>
                      <option value="250–1,000">Team Size: 250–1,000</option>
                      <option value="1,000+">Team Size: 1,000+</option>
                    </select>
                    <input
                      type="text"
                      value={leadForm.objective}
                      onChange={(e) => setLeadForm({ ...leadForm, objective: e.target.value })}
                      placeholder="Primary Objective (e.g., LTI 1.3 Moodle + Workforce Diagnostic)"
                      className="sm:col-span-2 px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#168FF0]"
                    />
                    <button
                      type="submit"
                      className="sm:col-span-2 py-3 rounded-xl bg-[#110045] hover:bg-[#1D0A6B] text-white font-bold text-sm shadow transition-colors cursor-pointer"
                    >
                      Request Team Demo
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0">
          <WaveDivider fill="#FFFFFF" variant="sweeping" />
        </div>
      </section>

      {/* SECTION: SIMPLE, TRANSPARENT PRICING + INTERACTIVE SCALE ESTIMATOR */}
      <section id="pricing" className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#168FF0]">
              Simple, Transparent Pricing
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#110045] mt-2">
              Plans for individuals and organizations.
            </h2>

            <div className="inline-flex p-1.5 rounded-full bg-[#F4F8FC] border border-[#E2E8F0] mt-6">
              <button
                onClick={() => setPricingTab('individuals')}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all cursor-pointer ${
                  pricingTab === 'individuals' ? 'bg-[#110045] text-white shadow' : 'text-[#626B94] hover:text-[#110045]'
                }`}
              >
                Individuals
              </button>
              <button
                onClick={() => setPricingTab('organizations')}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all cursor-pointer ${
                  pricingTab === 'organizations' ? 'bg-[#110045] text-white shadow' : 'text-[#626B94] hover:text-[#110045]'
                }`}
              >
                Organizations
              </button>
            </div>
          </div>

          {pricingTab === 'individuals' ? (
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="studio-card rounded-3xl p-8 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#059669]">Baseline Diagnostic</span>
                  <h3 className="font-display text-2xl font-extrabold text-[#110045] mt-1">Free</h3>
                  <div className="flex items-baseline gap-1 mt-4">
                    <span className="font-display text-4xl font-extrabold text-[#110045]">$0</span>
                    <span className="text-sm text-[#626B94]">/ month</span>
                  </div>
                  <ul className="mt-6 space-y-3 text-sm text-[#110045]">
                    {[
                      '40-question workplace diagnostic assessment',
                      'Overall AI readiness score & 4-domain breakdown',
                      'Detailed feedback for each assessment question',
                      'Starter role scenarios & interactive sandboxes',
                      'Direct curriculum certificate downloads',
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => onNavigate('assessment')}
                  className="mt-8 w-full py-3.5 rounded-xl bg-white border-2 border-[#110045] text-[#110045] font-bold text-sm hover:bg-[#110045] hover:text-white transition-colors cursor-pointer"
                >
                  Start Free Baseline
                </button>
              </div>

              <div className="rounded-3xl p-8 bg-[#110045] text-white shadow-2xl relative flex flex-col justify-between">
                <span className="absolute top-5 right-5 px-3 py-1 rounded-full bg-[#02B7EB]/20 border border-[#02B7EB]/40 text-[#38BDF8] text-[11px] font-bold">
                  Students &amp; Universities: $3
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">Role Specialization</span>
                  <h3 className="font-display text-2xl font-extrabold mt-1">Individual Track</h3>
                  <div className="flex items-baseline gap-1 mt-4">
                    <span className="font-display text-4xl font-extrabold">$9</span>
                    <span className="text-sm text-sky-200">/ candidate</span>
                  </div>
                  <ul className="mt-6 space-y-3 text-sm text-slate-100">
                    {[
                      'Scenarios + sandboxes for chosen track (SDE, Finance, HR, Sales, Marketing, or Cybersecurity)',
                      'Question-by-question 8-rubric AI feedback',
                      'Unlimited Voice AI Tutor debriefs',
                      'Full track curriculum access & Daily XP drills',
                      'Direct verifiable certificate downloads',
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#02B7EB] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => onNavigate('simulations')}
                  className="mt-8 w-full py-3.5 rounded-xl bg-[#168FF0] hover:bg-[#02B7EB] text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  Unlock Track — $9
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-10">
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="studio-card rounded-3xl p-7 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#168FF0]">Starter</span>
                    <div className="flex items-baseline gap-1 mt-3">
                      <span className="font-display text-4xl font-extrabold text-[#110045]">$99</span>
                      <span className="text-sm text-[#626B94]">/ month</span>
                    </div>
                    <p className="text-xs font-mono text-[#626B94] mt-1">10 candidates × $7 + $29 Org Dashboard</p>
                    <ul className="mt-6 space-y-3 text-sm text-[#110045]">
                      {[
                        '10 licensed candidate seats',
                        '1 simulation scenario per subrole',
                        'Individual readiness reports',
                        'Automated scoring & AI feedback',
                        '1 Admin seat',
                      ].map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#168FF0] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => onOpenAuth('signup')}
                    className="mt-8 w-full py-3 rounded-xl border border-[#110045] text-[#110045] font-bold text-sm hover:bg-[#110045] hover:text-white transition-colors cursor-pointer"
                  >
                    Get Starter Plan
                  </button>
                </div>

                <div className="rounded-3xl p-7 bg-[#110045] text-white shadow-2xl border-2 border-[#168FF0] relative flex flex-col justify-between">
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#168FF0] text-white text-xs font-bold shadow">
                    Recommended
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">Growth</span>
                    <div className="flex items-baseline gap-1 mt-3">
                      <span className="font-display text-4xl font-extrabold">$429</span>
                      <span className="text-sm text-sky-200">/ month</span>
                    </div>
                    <p className="text-xs font-mono text-sky-200/80 mt-1">50 candidates × $7 + $79 Org Dashboard</p>
                    <ul className="mt-6 space-y-3 text-sm text-slate-100">
                      {[
                        '50 licensed candidate seats',
                        'Full standard library across all 6 tracks (95 scenarios)',
                        'Detailed 8-parameter competency reports',
                        '3 recruiter / L&D seats',
                        'Compare candidates side by side',
                      ].map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#02B7EB] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => onOpenAuth('signup')}
                    className="mt-8 w-full py-3 rounded-xl bg-[#168FF0] hover:bg-[#02B7EB] text-white font-bold text-sm transition-colors cursor-pointer"
                  >
                    Get Growth Plan
                  </button>
                </div>

                <div className="studio-card rounded-3xl p-7 relative flex flex-col justify-between">
                  <span className="absolute top-5 right-5 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold">
                    22% Off Individual
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
                      Corporate Pack (500)
                    </span>
                    <div className="flex items-baseline gap-1 mt-3">
                      <span className="font-display text-4xl font-extrabold text-[#110045]">$3,500</span>
                      <span className="text-sm text-[#626B94]">/ month</span>
                    </div>
                    <p className="text-xs font-mono text-[#626B94] mt-1">500 candidates × $7 + $0 Org Dashboard</p>
                    <ul className="mt-6 space-y-3 text-sm text-[#110045]">
                      {[
                        'Custom-built company-specific simulations',
                        'Custom branding & white-label certificate issuer',
                        'Enterprise analytics & bulk CSV/PDF export',
                        'Turnkey LTI 1.3 SSO (Moodle / Canvas / Classroom)',
                        'Unlimited admins & priority SLA',
                      ].map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => onOpenAuth('signup')}
                    className="mt-8 w-full py-3 rounded-xl bg-[#110045] text-white font-bold text-sm hover:bg-[#1D0A6B] transition-colors cursor-pointer"
                  >
                    Get Corporate Pack (500) Plan
                  </button>
                </div>
              </div>

              {/* Interactive Scale & Org Dashboard Estimator */}
              <div className="rounded-3xl bg-[#F4F8FC] border border-[#E2E8F0] p-6 sm:p-8">
                <div className="grid lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <Sliders className="w-5 h-5 text-[#168FF0]" />
                        <h4 className="font-display font-bold text-lg text-[#110045]">
                          Interactive Scale &amp; Org Dashboard Estimator
                        </h4>
                      </div>
                      <button
                        onClick={() => setIsUniversity(!isUniversity)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          isUniversity
                            ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                            : 'bg-white text-[#110045] border-[#CBD5E1]'
                        }`}
                      >
                        {isUniversity ? '✓ University / Student Rate ($3/head)' : 'Switch to University Rate ($3/head)'}
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm font-semibold">
                        <span className="text-[#626B94]">Candidates / Seats</span>
                        <span className="font-mono font-bold text-[#110045]">{seats} seats</span>
                      </div>
                      <input
                        type="range"
                        min={10}
                        max={500}
                        step={10}
                        value={seats}
                        onChange={(e) => setSeats(Number(e.target.value))}
                        className="w-full accent-[#168FF0] cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E2E8F0] p-5 flex items-center justify-between gap-4 shadow-sm">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#626B94]">Estimated Monthly</p>
                      <p className="font-display text-3xl font-extrabold text-[#110045] mt-1">
                        ${estimatedMonthly.toLocaleString()}
                      </p>
                      <p className="text-xs text-[#626B94] mt-0.5">
                        {seats} × ${perSeatRate} + ${dashboardFee} Dashboard
                      </p>
                    </div>
                    <button
                      onClick={() => onNavigate('organization')}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#168FF0] hover:bg-[#1170C0] text-white text-xs font-bold shrink-0 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Org Portal <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
