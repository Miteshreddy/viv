import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Mic,
  Keyboard,
  CheckCircle2,
  XCircle,
  Sparkles,
  Volume2,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { DIAGNOSTIC_QUESTIONS } from '../data/vivokiData';
import type { ActiveRoute } from './HeaderNav';

interface DiagnosticPreviewProps {
  onNavigate: (route: ActiveRoute) => void;
}

export const DiagnosticPreview: React.FC<DiagnosticPreviewProps> = ({ onNavigate }) => {
  const [index, setIndex] = useState(0);
  const [autoSlide, setAutoSlide] = useState(false);
  const [selectedMcq, setSelectedMcq] = useState<Record<string, string>>({});
  const [typeMode, setTypeMode] = useState<Record<string, boolean>>({});
  const [typedText, setTypedText] = useState<Record<string, string>>({});
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [typedFeedback, setTypedFeedback] = useState<Record<string, { score: number; notes: string[] }>>({});

  useEffect(() => {
    if (!autoSlide) return;
    const t = setInterval(() => {
      setIndex((prev) => (prev + 1) % DIAGNOSTIC_QUESTIONS.length);
    }, 6500);
    return () => clearInterval(t);
  }, [autoSlide]);

  const q = DIAGNOSTIC_QUESTIONS[index];
  const chosenOptionId = selectedMcq[q.id];
  const chosenOption = q.options?.find((o) => o.id === chosenOptionId);
  const isTyping = Boolean(typeMode[q.id]);

  const evaluateTyped = (id: string) => {
    const raw = (typedText[id] || '').trim();
    if (!raw) return;
    const lower = raw.toLowerCase();
    const signals: string[] = [];
    let score = 58;
    if (lower.includes('pii') || lower.includes('privacy') || lower.includes('redact') || lower.includes('strip')) {
      score += 12;
      signals.push('Data Minimization & Privacy Detected');
    }
    if (lower.includes('verify') || lower.includes('check') || lower.includes('erp') || lower.includes('source')) {
      score += 12;
      signals.push('Deterministic Verification Check');
    }
    if (lower.includes('tone') || lower.includes('persona') || lower.includes('constraint') || lower.includes('word')) {
      score += 10;
      signals.push('Structured Prompt Constraints');
    }
    if (lower.includes('injection') || lower.includes('escalate') || lower.includes('security') || lower.includes('isolate')) {
      score += 14;
      signals.push('Security Escalation & Isolation');
    }
    if (raw.length > 65) {
      score += 8;
      signals.push('Strong Completeness & Clarity');
    }
    if (signals.length === 0) {
      signals.push('Good baseline — add concrete verification steps & policy guardrails to reach Proficient (80+).');
    }
    setTypedFeedback((prev) => ({
      ...prev,
      [id]: { score: Math.min(97, score), notes: signals },
    }));
  };

  return (
    <section className="py-20 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF7FD] text-[#168FF0] text-xs font-bold uppercase tracking-wider">
              Interactive Diagnostic Preview
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#110045] mt-3 tracking-tight">
              Try real diagnostic questions before you sign in.
            </h2>
            <p className="text-[#626B94] mt-2 max-w-2xl">
              Switch between Locked-Key MCQs, live Voice-to-Text capture with automatic filler stripping, or type your
              own response for instant 8-parameter feedback.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAutoSlide(!autoSlide)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                autoSlide
                  ? 'bg-[#110045] text-white border-[#110045]'
                  : 'bg-[#F4F8FC] text-[#110045] border-[#E2E8F0] hover:border-[#168FF0]'
              }`}
            >
              {autoSlide ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{autoSlide ? 'Pause Auto-Slide' : 'Auto-Slide'}</span>
            </button>
            <button
              onClick={() => setIndex((prev) => (prev - 1 + DIAGNOSTIC_QUESTIONS.length) % DIAGNOSTIC_QUESTIONS.length)}
              aria-label="Previous diagnostic question"
              className="p-2.5 rounded-full border border-[#E2E8F0] hover:border-[#168FF0] text-[#110045] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIndex((prev) => (prev + 1) % DIAGNOSTIC_QUESTIONS.length)}
              aria-label="Next diagnostic question"
              className="p-2.5 rounded-full border border-[#E2E8F0] hover:border-[#168FF0] text-[#110045] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Question Stepper Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {DIAGNOSTIC_QUESTIONS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setAutoSlide(false);
                setIndex(idx);
              }}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                idx === index
                  ? 'bg-[#110045] text-white border-[#110045] shadow-lg shadow-[#110045]/15'
                  : 'bg-[#FAFCFF] text-[#110045] border-[#E2E8F0] hover:border-[#168FF0]'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                <span className={idx === index ? 'text-[#38BDF8] font-bold' : 'text-[#168FF0] font-bold'}>
                  {item.number}
                </span>
                <span className={idx === index ? 'text-sky-200' : 'text-[#626B94]'}>{item.mode}</span>
              </div>
              <p className="text-xs sm:text-sm font-bold truncate">{item.title}</p>
            </button>
          ))}
        </div>

        {/* Active Interactive Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
            className="rounded-3xl border border-[#E2E8F0] bg-gradient-to-br from-[#FAFCFF] via-white to-[#F0F7FF] p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(17,0,69,0.06)]"
          >
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Left Scenario */}
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-[#110045] text-white text-xs font-mono font-bold">
                    {q.number}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#EBF7FD] text-[#1170C0] text-xs font-semibold">
                    {q.domain}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5" /> Fair Test Telemetry Ready
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold text-[#110045]">{q.title}</h3>

                <div className="p-5 rounded-2xl bg-white border border-[#E2E8F0] text-[#110045] text-sm sm:text-base leading-relaxed shadow-sm">
                  {q.scenario}
                </div>

                {/* Mode Switch: MCQ / Voice Demo / Typed Response */}
                {q.options && !isTyping ? (
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#626B94]">
                      Select the best workplace response:
                    </p>
                    {q.options.map((opt) => {
                      const active = chosenOptionId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          onClick={() => setSelectedMcq((prev) => ({ ...prev, [q.id]: opt.id }))}
                          className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                            active
                              ? opt.isCorrect
                                ? 'bg-emerald-50 border-emerald-400 text-[#110045]'
                                : 'bg-rose-50 border-rose-300 text-[#110045]'
                              : 'bg-white border-[#E2E8F0] hover:border-[#168FF0] text-[#110045]'
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold uppercase shrink-0 mt-0.5 ${
                              active
                                ? opt.isCorrect
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-rose-600 text-white'
                                : 'bg-[#F4F8FC] text-[#626B94]'
                            }`}
                          >
                            {opt.id}
                          </span>
                          <span className="text-sm font-medium leading-relaxed">{opt.text}</span>
                        </button>
                      );
                    })}

                    {chosenOption && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-2xl border flex items-start gap-3 text-sm ${
                          chosenOption.isCorrect
                            ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                            : 'bg-amber-50 border-amber-300 text-amber-950'
                        }`}
                      >
                        {chosenOption.isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <p className="font-bold">
                            {chosenOption.isCorrect ? 'Locked Answer Key Match!' : 'Diagnostic Guidance'}
                          </p>
                          <p className="mt-0.5 leading-relaxed">{chosenOption.feedback}</p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {!isTyping && q.demoTranscript && (
                      <div className="rounded-2xl bg-[#0B1536] text-white p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-bold text-[#38BDF8]">
                            <Mic className="w-4 h-4" /> Spoken Response Transcriber
                          </span>
                          <button
                            onClick={() => setVoicePlaying(!voicePlaying)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#168FF0] hover:bg-[#02B7EB] text-xs font-bold transition-colors cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{voicePlaying ? 'Stop Demo Response' : 'Play Demo Response'}</span>
                          </button>
                        </div>

                        <div className="space-y-2 text-xs sm:text-sm">
                          <p className="text-slate-300">
                            <span className="text-amber-300 font-mono font-semibold">Raw Capture: </span>
                            {q.demoTranscript}
                          </p>
                          <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
                            <span className="text-emerald-300 font-mono font-bold block mb-1">
                              Cleaned Transcript (Filler &lsquo;um&rsquo; / &lsquo;uh&rsquo; Stripped):
                            </span>
                            <p className="text-white leading-relaxed">{q.cleanedTranscript}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {isTyping && (
                      <div className="space-y-3">
                        <textarea
                          rows={4}
                          value={typedText[q.id] || ''}
                          onChange={(e) => setTypedText((prev) => ({ ...prev, [q.id]: e.target.value }))}
                          placeholder="Type how you would handle this workplace situation (mention privacy, verification, constraints, or escalation)..."
                          className="w-full rounded-2xl border border-[#CBD5E1] bg-white p-4 text-sm text-[#110045] focus:outline-none focus:ring-2 focus:ring-[#168FF0]"
                        />
                        <div className="flex items-center justify-between">
                          <button
                            onClick={() => evaluateTyped(q.id)}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#168FF0] text-white text-xs font-bold hover:bg-[#1170C0] cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5" /> Run 8-Parameter Preview Score
                          </button>
                          <span className="text-xs text-[#626B94]">Evaluated locally in preview</span>
                        </div>
                        {typedFeedback[q.id] && (
                          <div className="p-4 rounded-2xl bg-[#EBF7FD] border border-[#168FF0]/30 text-sm">
                            <p className="font-bold text-[#110045]">
                              Preview Rubric Score: {typedFeedback[q.id].score} / 100
                            </p>
                            <ul className="mt-1.5 space-y-1 text-xs text-[#626B94]">
                              {typedFeedback[q.id].notes.map((n) => (
                                <li key={n} className="flex items-center gap-1.5">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#168FF0]" /> {n}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <button
                  onClick={() => setTypeMode((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#168FF0] hover:text-[#110045] cursor-pointer"
                >
                  <Keyboard className="w-4 h-4" />
                  <span>
                    {isTyping ? 'Return to interactive question mode' : 'Prefer to type your answer instead?'}
                  </span>
                </button>
              </div>

              {/* Right Rubric & Action Panel */}
              <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-5 shadow-sm">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#168FF0]">
                    Evaluation Signals Checked
                  </p>
                  <h4 className="font-display font-bold text-lg text-[#110045] mt-1">
                    What the Vivoki Engine Grades Here
                  </h4>
                </div>

                <div className="space-y-2.5">
                  {q.rubricHighlights.map((r) => (
                    <div
                      key={r}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4F8FC] border border-[#E2E8F0]/70 text-sm font-semibold text-[#110045]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-[#FFF5E6] border border-amber-200/70">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A4B1A]">Recommended Action</p>
                  <p className="text-xs sm:text-sm text-[#110045] mt-1 leading-relaxed">{q.recommendedAction}</p>
                </div>

                <button
                  onClick={() => onNavigate('assessment')}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#110045] hover:bg-[#1D0A6B] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Take Full 40-Question Assessment (Free)</span>
                  <ArrowRight className="w-4 h-4 text-[#02B7EB]" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
