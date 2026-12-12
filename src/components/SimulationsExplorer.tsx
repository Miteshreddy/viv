import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Inbox,
  Coins,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Users,
  Code2,
  Landmark,
  Briefcase,
  Megaphone,
  ShieldAlert,
  RotateCcw,
  ArrowLeft,
  Activity,
  ArrowUpRight,
} from 'lucide-react';
import { SIMULATION_SUITES } from '../data/vivokiData';
import type { ActiveRoute } from './HeaderNav';

interface SimulationsExplorerProps {
  onNavigate?: (route: ActiveRoute) => void;
  fullPage?: boolean;
}

const SUITE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  hr: Users,
  engineering: Code2,
  finance: Landmark,
  sales: Briefcase,
  marketing: Megaphone,
  cybersecurity: ShieldAlert,
};

export const SimulationsExplorer: React.FC<SimulationsExplorerProps> = ({ onNavigate, fullPage = false }) => {
  const [activeSuiteId, setActiveSuiteId] = useState(SIMULATION_SUITES[0].id);
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [coins, setCoins] = useState(12);
  const [selectedChoiceMap, setSelectedChoiceMap] = useState<Record<string, string>>({});
  const [unlockedMap, setUnlockedMap] = useState<Record<string, boolean>>({ 'hr-gap': true });

  const suite = SIMULATION_SUITES.find((s) => s.id === activeSuiteId) || SIMULATION_SUITES[0];
  const role = suite.roles[activeRoleIdx] || suite.roles[0];
  const sim = role.interactiveSample;
  const isUnlocked = Boolean(unlockedMap[sim.id]);
  const chosenId = selectedChoiceMap[sim.id];
  const chosen = sim.choices.find((c) => c.id === chosenId);

  const handleSelectSuite = (id: string) => {
    setActiveSuiteId(id);
    setActiveRoleIdx(0);
  };

  const handleUnlock = (simId: string) => {
    if (unlockedMap[simId] || coins <= 0) return;
    setCoins((c) => c - 1);
    setUnlockedMap((prev) => ({ ...prev, [simId]: true }));
  };

  return (
    <section className={`${fullPage ? 'simulation-shell pt-28 pb-20' : 'py-20 sm:py-24'} bg-white relative overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {fullPage && (
          <>
            <header className="workspace-header simulation-workspace-header">
              <div className="workspace-header-copy">
                <button onClick={() => onNavigate?.('home')} className="workspace-back-link">
                  <ArrowLeft className="w-3.5 h-3.5" /> Vivoki home
                </button>
                <div className="workspace-title-line">
                  <span className="workspace-page-index">03</span>
                  <span className="workspace-kicker">Practice / 95 workplace decisions</span>
                </div>
                <h1>Workplace AI Inbox Simulations</h1>
                <p className="workspace-intro">
                  Make consequential role-based decisions inside realistic workplace inboxes and see the capability
                  signals behind every choice.
                </p>
              </div>
              <button className="workspace-header-action" onClick={() => onNavigate?.('assessment')}>
                <span>Free diagnostic</span>
                <strong>40 decisions · ~45 min</strong>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </header>
            <nav className="workspace-route-nav" aria-label="Vivoki product areas">
              <button onClick={() => onNavigate?.('assessment')}>Assessment</button>
              <button onClick={() => onNavigate?.('learn')}>Curriculum</button>
              <button className="is-active">Simulations</button>
              <button onClick={() => onNavigate?.('integrity')}>Evidence</button>
              <button onClick={() => onNavigate?.('org-hr')}>Organization</button>
            </nav>
          </>
        )}
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className={fullPage ? 'simulation-context-line' : ''}>
            {!fullPage && (
              <>
                <span className="workspace-kicker inline-flex items-center gap-2">
                  <Inbox className="w-3.5 h-3.5" /> 6 Department Packs • 19 Specializations • 95 Live Scenarios
                </span>
                <h2 className="simulation-title font-display text-3xl sm:text-5xl font-extrabold text-[#110045] mt-3 tracking-tight">
                  Workplace AI Inbox Simulations
                </h2>
                <p className="text-[#626B94] mt-2 max-w-2xl">
                  Real email inbox triage evaluated across <strong>6 Behavioral Competencies</strong>. Spend 1 Simulation
                  Coin per interactive scenario or inspect every department role pack below.
                </p>
              </>
            )}
            {fullPage && (
              <span className="simulation-live-label">
                <Activity className="w-4 h-4" /> Live decision environment · 6 departments · 19 role specializations
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFF5E6] border border-amber-200 text-[#9A4B1A] text-sm font-bold">
              <Coins className="w-4 h-4 text-amber-600" />
              <span>Demo Balance: {coins} Coins</span>
            </div>
            {!fullPage && onNavigate && (
              <button
                onClick={() => onNavigate('simulations')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#110045] text-white text-sm font-semibold hover:bg-[#1D0A6B] transition-colors cursor-pointer"
              >
                <span>Full Simulations Hub</span>
                <ArrowRight className="w-4 h-4 text-[#02B7EB]" />
              </button>
            )}
          </div>
        </div>

        {/* 6 Enterprise Department Suite Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {SIMULATION_SUITES.map((s) => {
            const Icon = SUITE_ICONS[s.id] || Inbox;
            const active = s.id === activeSuiteId;
            return (
              <button
                key={s.id}
                onClick={() => handleSelectSuite(s.id)}
                className={`simulation-suite-tab p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'is-active bg-[#1268E8] text-white border-[#1268E8]'
                    : 'bg-[#FAFCFF] text-[#110045] border-[#E2E8F0] hover:border-[#168FF0]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{
                      backgroundColor: active ? 'rgba(255,255,255,0.12)' : s.surfaceColor,
                      color: active ? '#38BDF8' : s.accentColor,
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className={`text-[11px] font-mono font-bold ${active ? 'text-sky-300' : 'text-[#626B94]'}`}>
                    {s.scenarioCount} sims
                  </span>
                </div>
                <p className="font-display font-bold text-xs sm:text-sm leading-snug">{s.name}</p>
              </button>
            );
          })}
        </div>

        {/* Selected Suite Workspace */}
        <div className="grid lg:grid-cols-12 gap-7 items-start">
          {/* Left Role Specializations & 5 Scenarios per Role */}
          <div className="lg:col-span-5 space-y-4">
            <div className="simulation-suite-summary p-5 rounded-2xl bg-[#F4F8FC] border border-[#E2E8F0]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#168FF0]">
                {suite.roleCount} Role Specializations • {suite.scenarioCount} Scenarios
              </p>
              <h3 className="font-display font-bold text-xl text-[#110045] mt-1">{suite.name}</h3>
              <p className="text-xs sm:text-sm text-[#626B94] mt-1.5 leading-relaxed">{suite.description}</p>
            </div>

            <div className="space-y-2.5">
              {suite.roles.map((r, idx) => {
                const active = idx === activeRoleIdx;
                return (
                  <button
                    key={r.id}
                    onClick={() => setActiveRoleIdx(idx)}
                    className={`simulation-role w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-white border-[#168FF0] shadow-md ring-2 ring-[#168FF0]/15'
                        : 'bg-[#FAFCFF] border-[#E2E8F0] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display font-bold text-sm text-[#110045]">{r.name}</span>
                      <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#EBF7FD] text-[#1170C0]">
                        {r.scenarioCount} scenarios
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {r.featuredScenarios.map((title) => (
                        <span
                          key={title}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-[#F4F8FC] text-[#626B94] border border-[#E2E8F0]/70"
                        >
                          {title}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Live Playable Email Inbox Simulation */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={sim.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="simulation-inbox rounded-3xl border border-[#E2E8F0] bg-white overflow-hidden"
              >
                {/* Inbox Chrome */}
                <div className="simulation-inbox-bar px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Inbox className="w-4 h-4 text-[#02B7EB]" />
                    <span className="font-mono text-xs text-[#51647f]">{role.name} • Live Triage Inbox</span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                      sim.urgency === 'Critical'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-400/30'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                    }`}
                  >
                    {sim.urgency} Priority
                  </span>
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  {/* Email Metadata */}
                  <div className="p-4 rounded-2xl bg-[#FAFCFF] border border-[#E2E8F0] space-y-1.5">
                    <p className="text-xs font-mono text-[#626B94]">From: {sim.sender}</p>
                    <h4 className="font-display font-bold text-lg text-[#110045]">{sim.subject}</h4>
                    <p className="text-sm text-[#626B94] leading-relaxed pt-1">{sim.excerpt}</p>
                  </div>

                  {!isUnlocked ? (
                    <div className="simulation-launch p-6 rounded-2xl border text-center space-y-3">
                      <Sparkles className="w-7 h-7 text-[#168FF0] mx-auto" />
                      <h5 className="font-display font-bold text-lg text-[#110045]">
                        Ready to Triage &ldquo;{sim.title}&rdquo;?
                      </h5>
                      <p className="text-xs sm:text-sm text-[#626B94] max-w-md mx-auto">
                        Unlock this interactive decision inbox using 1 demo Simulation Coin to test your judgment and
                        receive instant behavioral competency grading.
                      </p>
                      <button
                        onClick={() => handleUnlock(sim.id)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#110045] text-white text-sm font-semibold hover:bg-[#1D0A6B] transition-colors cursor-pointer"
                      >
                        <Coins className="w-4 h-4 text-amber-300" />
                        <span>Launch Simulation (1 Coin)</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-[#110045]">{sim.dilemma}</p>
                        {chosen && (
                          <button
                            onClick={() =>
                              setSelectedChoiceMap((prev) => {
                                const copy = { ...prev };
                                delete copy[sim.id];
                                return copy;
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#168FF0] hover:underline cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" /> Retry
                          </button>
                        )}
                      </div>

                      <div className="space-y-2.5">
                        {sim.choices.map((c) => {
                          const active = chosenId === c.id;
                          return (
                            <button
                              key={c.id}
                              onClick={() => setSelectedChoiceMap((prev) => ({ ...prev, [sim.id]: c.id }))}
                              className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                                active
                                  ? c.isOptimal
                                    ? 'bg-emerald-50 border-emerald-400'
                                    : 'bg-rose-50 border-rose-300'
                                  : 'bg-[#FAFCFF] border-[#E2E8F0] hover:border-[#168FF0]'
                              }`}
                            >
                              <p className="text-sm font-semibold text-[#110045]">{c.label}</p>
                            </button>
                          );
                        })}
                      </div>

                      {chosen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-4 rounded-2xl border space-y-2 ${
                            chosen.isOptimal
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                              : 'bg-amber-50 border-amber-300 text-amber-950'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1.5 font-bold text-sm">
                              {chosen.isOptimal ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                              ) : (
                                <AlertTriangle className="w-4 h-4 text-amber-600" />
                              )}
                              {chosen.isOptimal ? 'Optimal Executive Decision' : 'Sub-Optimal Risk Exposure'}
                            </span>
                            <span className="font-mono text-xs font-bold">
                              Competency Impact: {chosen.scoreDelta > 0 ? `+${chosen.scoreDelta}` : chosen.scoreDelta} pts
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm leading-relaxed">{chosen.impact}</p>
                        </motion.div>
                      )}

                      <div className="pt-2 flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#626B94]">
                          Graded Competencies:
                        </span>
                        {sim.competencies.map((comp) => (
                          <span
                            key={comp}
                            className="px-2.5 py-1 rounded-full bg-[#EBF7FD] text-[#1170C0] text-xs font-semibold"
                          >
                            {comp}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
