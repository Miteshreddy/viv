import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  CalendarCheck,
  Sparkles,
  ShieldCheck,
  Mic,
  Award,
  Inbox,
  BarChart3,
} from 'lucide-react';
import type { ActiveRoute } from './HeaderNav';

interface PlatformTourPlayerProps {
  onOpenDemo: () => void;
  onNavigate: (route: ActiveRoute) => void;
}

const CHAPTERS = [
  {
    id: 0,
    time: 0,
    duration: '0:00',
    title: '01 • Fair-Test Diagnostic & Voice Capture',
    badge: '40 Workplace Scenarios',
    caption: 'Speak naturally or type. Real-time filler-word stripping ("um", "uh") + Fair Test Telemetry active.',
    accent: '#168FF0',
  },
  {
    id: 1,
    time: 10,
    duration: '0:10',
    title: '02 • 3-Layer Verifiable Scoring Engine',
    badge: 'Locked Key + 8 Rubrics',
    caption: 'Deterministic answer keys paired with 8 rubric parameters compute your 0–100 AI Readiness Index.',
    accent: '#7C3AED',
  },
  {
    id: 2,
    time: 21,
    duration: '0:21',
    title: '03 • Story-Driven Curriculum & Voice Tutor',
    badge: 'Maya & Alex + Daily XP',
    caption: 'Learn from realistic workplace stories, practice with a live Voice AI Tutor, and earn daily streaks.',
    accent: '#02B7EB',
  },
  {
    id: 3,
    time: 32,
    duration: '0:32',
    title: '04 • 95 Department Inbox Simulations',
    badge: '6 Enterprise Suites',
    caption: 'Test real decisions across HR, Engineering, Finance, Sales, Marketing & Cybersecurity under pressure.',
    accent: '#D97706',
  },
  {
    id: 4,
    time: 42,
    duration: '0:42',
    title: '05 • Enterprise HR Command & LTI 1.3',
    badge: 'Verified Credential',
    caption: 'Track cohort distribution, deploy in Moodle/Canvas/Classroom, and issue verifiable IDs.',
    accent: '#059669',
  },
];

export const PlatformTourPlayer: React.FC<PlatformTourPlayerProps> = ({ onOpenDemo, onNavigate }) => {
  const TOTAL_SECONDS = 52;
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setCurrentTime((prev) => (prev >= TOTAL_SECONDS ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [playing]);

  const activeChapter =
    [...CHAPTERS].reverse().find((c) => currentTime >= c.time) || CHAPTERS[0];

  const formatSec = (s: number) => `0:${s < 10 ? `0${s}` : s}`;

  return (
    <section id="platform-tour" className="py-20 sm:py-24 bg-[#FAFCFF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF7FD] text-[#168FF0] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Interactive Demo &amp; Platform Tour
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#110045] mt-3 tracking-tight">
              See Vivoki in action before booking.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={onOpenDemo}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#110045] text-white text-sm font-semibold hover:bg-[#1D0A6B] shadow-md transition-all cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#02B7EB]" />
              Request a Custom Organization Demo
            </button>
            <button
              onClick={() => onNavigate('simulations')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#CBD5E1] text-[#110045] text-sm font-semibold hover:border-[#168FF0] transition-all cursor-pointer"
            >
              Explore 95 Simulation Scenarios
            </button>
          </div>
        </div>

        {/* Interactive Motion Reel Player */}
        <div
          className={`rounded-3xl bg-[#0A1128] text-white border border-[#1E293B] shadow-[0_30px_90px_rgba(17,0,69,0.22)] overflow-hidden transition-all ${
            expanded ? 'ring-4 ring-[#168FF0]/40' : ''
          }`}
        >
          {/* Video Stage */}
          <div className="relative p-5 sm:p-8 lg:p-10 min-h-[380px] sm:min-h-[430px] flex flex-col justify-between bg-vivoki-dark-mesh">
            <div className="absolute inset-0 bg-dot-matrix-light opacity-25 pointer-events-none" />

            {/* Top HUD */}
            <div className="relative flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{activeChapter.title}</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#168FF0]/25 border border-[#168FF0]/40 text-sky-200 text-xs font-mono font-bold">
                {activeChapter.badge}
              </span>
            </div>

            {/* Dynamic Choreographed Scene */}
            <div className="relative my-6 grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7">
                {activeChapter.id === 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md p-5 space-y-4"
                  >
                    <div className="flex items-center justify-between text-xs text-sky-200">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Mic className="w-4 h-4 text-[#02B7EB]" /> Live Speech-to-Text Capture
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono">
                        Fair Test Active
                      </span>
                    </div>
                    <p className="text-sm text-white/90 leading-relaxed">
                      &ldquo;I strip customer PII first, use placeholders inside an approved Zero-Data-Retention
                      workspace, and verify every metric against ERP.&rdquo;
                    </p>
                    <div className="flex items-end gap-1 h-9">
                      {[40, 75, 55, 95, 65, 88, 45, 72, 90, 50, 82, 60, 78, 42, 68, 92, 54].map((h, idx) => (
                        <motion.span
                          key={idx}
                          animate={playing ? { height: [`${h * 0.4}%`, `${h}%`, `${h * 0.5}%`] } : { height: `${h * 0.6}%` }}
                          transition={{ duration: 0.9, repeat: Infinity, delay: idx * 0.05 }}
                          className="flex-1 rounded-full bg-gradient-to-t from-[#168FF0] to-[#02B7EB]"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeChapter.id === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-sky-200 inline-flex items-center gap-1.5">
                        <BarChart3 className="w-4 h-4 text-[#38BDF8]" /> 8-Parameter Rubric Scorer
                      </span>
                      <span className="font-mono text-emerald-300 font-bold">Band: Proficient (78/100)</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      {[
                        ['Accuracy', 88],
                        ['Practical Application', 91],
                        ['Risk Awareness', 84],
                        ['Ethical Awareness', 76],
                      ].map(([label, val]) => (
                        <div key={String(label)} className="bg-white/5 p-2.5 rounded-xl border border-white/10">
                          <div className="flex justify-between mb-1">
                            <span>{label}</span>
                            <span className="font-mono text-[#38BDF8]">{val}%</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                            <div className="h-full bg-[#02B7EB]" style={{ width: `${val}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeChapter.id === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md p-5 flex items-center gap-4"
                  >
                    <img
                      src="/images/ai-tutor-voice.jpg"
                      alt="AI Voice Tutor"
                      className="w-28 h-24 rounded-xl object-cover border border-white/20 shrink-0"
                    />
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-[#38BDF8] uppercase">Story Lesson • Maya &amp; Alex</span>
                      <p className="font-display font-bold text-base">
                        &ldquo;AI is a writer, not a calculator.&rdquo;
                      </p>
                      <p className="text-xs text-slate-300">
                        10-minute interactive story + live Voice AI Tutor debrief + +50 XP Daily Quiz streak.
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeChapter.id === 3 && (
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md p-5 flex items-center gap-4"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center shrink-0">
                      <Inbox className="w-7 h-7 text-amber-300" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono text-amber-300">FINANCE OPS • 1 SIMULATION COIN</span>
                      <p className="font-display font-bold text-base">
                        Urgent Wire Request: $142,000 Vendor ACH Change
                      </p>
                      <p className="text-xs text-slate-300">
                        Out-of-band ERP verification blocks deepfake &amp; BEC fraud across 95 live department roles.
                      </p>
                    </div>
                  </motion.div>
                )}

                {activeChapter.id === 4 && (
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md p-5 flex items-center gap-4"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0">
                      <Award className="w-7 h-7 text-emerald-300" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono text-emerald-300">LTI 1.3 ADVANTAGE • VVK-2026-CERT-9041</span>
                      <p className="font-display font-bold text-base">
                        Zero-Password Moodle / Canvas / Classroom Sync
                      </p>
                      <p className="text-xs text-slate-300">
                        Automatic AGS gradebook passback &amp; publicly verifiable workforce credentials.
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-col justify-center space-y-3">
                <p className="text-base sm:text-lg font-medium text-white leading-relaxed">
                  {activeChapter.caption}
                </p>
                <div className="flex flex-wrap gap-2">
                  {CHAPTERS.map((chap) => (
                    <button
                      key={chap.id}
                      onClick={() => setCurrentTime(chap.time)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
                        activeChapter.id === chap.id
                          ? 'bg-white text-[#110045] font-bold'
                          : 'bg-white/10 text-slate-300 hover:bg-white/20'
                      }`}
                    >
                      {chap.duration}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Controls Bar */}
            <div className="relative space-y-3">
              {/* Scrubbing Progress */}
              <div
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  setCurrentTime(Math.round(ratio * TOTAL_SECONDS));
                }}
                className="h-2 rounded-full bg-white/15 cursor-pointer overflow-hidden group"
                title="Click to scrub timeline"
              >
                <div
                  className="h-full bg-gradient-to-r from-[#168FF0] via-[#02B7EB] to-[#38BDF8] transition-all duration-300"
                  style={{ width: `${(currentTime / TOTAL_SECONDS) * 100}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setPlaying(!playing)}
                    className="w-10 h-10 rounded-full bg-white text-[#110045] flex items-center justify-center hover:bg-sky-50 transition-colors cursor-pointer"
                    aria-label={playing ? 'Pause platform tour' : 'Play platform tour'}
                  >
                    {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                  </button>
                  <button
                    onClick={() => setMuted(!muted)}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                    aria-label={muted ? 'Unmute captions audio indicator' : 'Mute audio indicator'}
                  >
                    {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#02B7EB]" />}
                  </button>
                  <span className="font-mono text-xs text-sky-200">
                    {formatSec(currentTime)} / 0:{TOTAL_SECONDS}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={onOpenDemo}
                    className="px-3.5 py-1.5 rounded-full bg-[#168FF0] hover:bg-[#02B7EB] text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    Request 1-on-1 Demo
                  </button>
                  <button
                    onClick={() => setExpanded(!expanded)}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                    aria-label="Toggle spotlight size"
                  >
                    {expanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
