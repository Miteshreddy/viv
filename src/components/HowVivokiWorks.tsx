import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  ShieldCheck,
  BarChart3,
  BookOpen,
  Award,
  Sparkles,
  CheckCircle2,
  Flame,
  Volume2,
  Lock,
} from 'lucide-react';
import { EIGHT_SCORING_PARAMETERS, SAMPLE_CERTIFICATE } from '../data/vivokiData';
import type { ActiveRoute } from './HeaderNav';

interface HowVivokiWorksProps {
  onNavigate: (route: ActiveRoute) => void;
}

export const HowVivokiWorks: React.FC<HowVivokiWorksProps> = ({ onNavigate }) => {
  const [step, setStep] = useState(0);
  const [tutorActive, setTutorActive] = useState(false);

  const steps = [
    {
      num: 'STEP 1 OF 4',
      label: 'THE TEST',
      title: 'Real work situations. Speak or type your answers.',
      summary:
        '40 workplace scenarios with speech-to-text (automatic "um" & "uh" filler removal) or keyboard input. Fair Test monitoring disables copy-paste, logs tab switches, and auto-saves every second.',
      icon: Mic,
    },
    {
      num: 'STEP 2 OF 4',
      label: 'YOUR SCORE',
      title: 'A clear score across 4 areas, and what to work on first.',
      summary:
        'MCQs are verified against a professional-reviewed Locked Answer Key, while open-ended spoken/written answers are graded across 8 transparent scoring parameters to generate your 0–100 score.',
      icon: BarChart3,
    },
    {
      num: 'STEP 3 OF 4',
      label: 'LEARN FROM STORIES',
      title: 'Learn from real stories, not textbooks.',
      summary:
        'Follow coworkers Maya and Alex navigating AI deadlines, hallucinations, and data rules—turning abstract concepts into sticky workplace intuition.',
      icon: BookOpen,
    },
    {
      num: 'STEP 4 OF 4',
      label: 'PRACTICE & PROOF',
      title: 'Practice with a voice AI tutor. Get a certificate you can share.',
      summary:
        'Debrief weak domains with a speaking Voice AI Tutor, build daily streaks with 1-minute quizzes, and earn a publicly verifiable credential.',
      icon: Award,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-24 bg-[#F4F8FC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-[#168FF0] text-xs font-bold uppercase tracking-wider">
            HOW VIVOKI WORKS
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#110045] mt-3 tracking-tight">
            Everything you need to master AI at work.
          </h2>
          <p className="text-[#626B94] mt-3">
            Explore all four stages of the Vivoki Capability Engine interactively below.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left 4 Progressive Step Selectors */}
          <div className="lg:col-span-5 space-y-3">
            {steps.map((s, idx) => {
              const active = step === idx;
              const Icon = s.icon;
              return (
                <button
                  key={s.num}
                  onClick={() => setStep(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#110045] text-white border-[#110045] shadow-[0_18px_45px_rgba(17,0,69,0.2)]'
                      : 'bg-white text-[#110045] border-[#E2E8F0] hover:border-[#168FF0]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-[11px] font-mono font-bold tracking-wider ${
                        active ? 'text-[#38BDF8]' : 'text-[#168FF0]'
                      }`}
                    >
                      {s.num} — {s.label}
                    </span>
                    <Icon className={`w-4 h-4 ${active ? 'text-[#02B7EB]' : 'text-[#626B94]'}`} />
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg leading-snug">{s.title}</h3>
                  {active && <p className="text-xs sm:text-sm text-sky-100/85 mt-2 leading-relaxed">{s.summary}</p>}
                </button>
              );
            })}
          </div>

          {/* Right Live Interactive Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="step0"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-lg space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0]">
                    <div>
                      <span className="text-xs font-mono font-bold text-[#168FF0]">Q14 • WORKPLACE SIMULATION</span>
                      <h4 className="font-display font-bold text-lg text-[#110045]">
                        Using AI for Work: Summarizing Long Documents
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                      <ShieldCheck className="w-3.5 h-3.5" /> Fair Test Active
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#F4F8FC] border border-[#E2E8F0] space-y-2">
                      <p className="text-xs font-bold text-[#110045] flex items-center gap-1.5">
                        <Mic className="w-4 h-4 text-[#168FF0]" /> Speech-to-Text Filter
                      </p>
                      <p className="text-xs text-[#626B94]">
                        Automatically strips filler words (<span className="line-through text-rose-500">um</span>,{' '}
                        <span className="line-through text-rose-500">uh</span>) so natural spoken reasoning scores on
                        clarity and substance.
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#F4F8FC] border border-[#E2E8F0] space-y-2">
                      <p className="text-xs font-bold text-[#110045] flex items-center gap-1.5">
                        <Lock className="w-4 h-4 text-[#059669]" /> Anti-Cheat Guardrails
                      </p>
                      <p className="text-xs text-[#626B94]">
                        Copy-paste disabled, tab-switching logged, external script injection detected, and progress
                        auto-saved every 3 seconds.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#0B1536] text-white flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-sky-300 font-mono">TELEMETRY LOG</p>
                      <p className="text-sm font-semibold mt-0.5">
                        Tab switches: 0 • Paste attempts blocked: 0 • Auto-save: Synced
                      </p>
                    </div>
                    <button
                      onClick={() => onNavigate('integrity')}
                      className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold shrink-0 cursor-pointer"
                    >
                      Integrity Spec →
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-lg space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono font-bold text-[#168FF0]">3-LAYER VERIFIABLE ENGINE</span>
                      <h4 className="font-display font-bold text-lg text-[#110045]">
                        Locked Answer Key + 8 Scoring Parameters
                      </h4>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#EBF7FD] text-[#110045] text-xs font-bold">
                      0–100 Readiness Scale
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {EIGHT_SCORING_PARAMETERS.map((p) => (
                      <div key={p.name} className="p-3 rounded-xl bg-[#FAFCFF] border border-[#E2E8F0]">
                        <div className="flex justify-between items-center text-xs font-bold mb-1">
                          <span className="text-[#110045]">{p.name}</span>
                          <span className="font-mono text-[#168FF0]">{p.score}%</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden mb-1.5">
                          <div className="h-full bg-[#168FF0]" style={{ width: `${p.score}%` }} />
                        </div>
                        <p className="text-[11px] text-[#626B94] leading-snug">{p.description}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-lg space-y-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#FFF5E6] text-[#9A4B1A] text-xs font-bold">
                      10-Minute Story Read • Maya &amp; Alex
                    </span>
                    <button
                      onClick={() => onNavigate('learn')}
                      className="text-xs font-bold text-[#168FF0] hover:underline cursor-pointer"
                    >
                      Open Full Curriculum →
                    </button>
                  </div>

                  <h4 className="font-display text-2xl font-extrabold text-[#110045]">
                    Lesson: When to Trust AI (and When Not To)
                  </h4>

                  <div className="p-5 rounded-2xl bg-[#FAFCFF] border border-[#E2E8F0] space-y-3 text-sm text-[#110045] leading-relaxed">
                    <p>
                      <strong>Maya</strong> needed an executive briefing on Q3 churn in 15 minutes. <strong>Alex</strong>{' '}
                      pointed out that the AI draft invented a neat &ldquo;14.2% reduction&rdquo; figure not present in
                      their Snowflake export.
                    </p>
                    <div className="p-4 rounded-xl bg-gradient-to-r from-[#110045] to-[#1D4ED8] text-white">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-sky-300">
                        Quick Rule of Thumb
                      </p>
                      <p className="font-display font-bold text-base mt-1">
                        &ldquo;AI is a writer, not a calculator.&rdquo;
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-lg space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-4 items-center">
                    <div className="p-5 rounded-2xl bg-[#0B1536] text-white space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#38BDF8] inline-flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4" /> Voice AI Tutor
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-300">
                          <Flame className="w-3.5 h-3.5" /> +50 XP Streak
                        </span>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        &ldquo;Great catch on PII redaction! Now try explaining how you&rsquo;d isolate an indirect
                        prompt injection inside a vendor invoice.&rdquo;
                      </p>
                      <button
                        onClick={() => setTutorActive(!tutorActive)}
                        className="w-full py-2 rounded-xl bg-[#168FF0] hover:bg-[#02B7EB] text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>{tutorActive ? 'Tutor Speaking... (Tap to Pause)' : 'Simulate Voice Tutor Prompt'}</span>
                      </button>
                    </div>

                    <div className="p-5 rounded-2xl bg-gradient-to-br from-[#EBF7FD] to-white border border-[#168FF0]/30 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono font-bold text-[#168FF0]">
                          {SAMPLE_CERTIFICATE.id}
                        </span>
                        <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                      </div>
                      <p className="font-serif italic text-xl text-[#110045]">{SAMPLE_CERTIFICATE.recipient}</p>
                      <p className="text-xs text-[#626B94]">Verified Proficient • 78 / 100</p>
                      <button
                        onClick={() => onNavigate('verify')}
                        className="w-full py-2 rounded-xl bg-[#110045] text-white text-xs font-bold hover:bg-[#1D0A6B] cursor-pointer"
                      >
                        Inspect Verifiable Certificate →
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
