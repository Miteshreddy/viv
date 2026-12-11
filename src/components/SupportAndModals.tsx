import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  MessageCircle,
  X,
  Send,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Building2,
  Globe,
} from 'lucide-react';
import { VivokiLogo } from './VivokiBrand';
import { FAQ_ITEMS } from '../data/vivokiData';
import type { ActiveRoute } from './HeaderNav';

interface SupportAndModalsProps {
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  authModal: 'signin' | 'signup' | null;
  onCloseAuth: () => void;
  demoModalOpen: boolean;
  onCloseDemo: () => void;
  cookieModalOpen: boolean;
  onOpenCookies: () => void;
  onCloseCookies: () => void;
}

export const FaqAndFooter: React.FC<{
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onOpenCookies: () => void;
}> = ({ onNavigate, onOpenCookies }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [questionText, setQuestionText] = useState('');
  const [questionEmail, setQuestionEmail] = useState('');
  const [questionSent, setQuestionSent] = useState(false);

  return (
    <>
      <section id="faq" className="py-20 sm:py-24 bg-[#FAFCFF] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#168FF0]">Common Questions</span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#110045]">
                Frequently asked questions.
              </h2>
              <p className="text-sm text-[#626B94] leading-relaxed">
                Everything you need to know about Vivoki’s 40-question diagnostic, 8-rubric evaluation, Fair Test
                integrity, privacy, and team rollout.
              </p>

              <div className="studio-card rounded-3xl p-6 space-y-3">
                <h3 className="font-display font-bold text-base text-[#110045]">Ask a question</h3>
                {questionSent ? (
                  <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                    ✓ Question received! Our team will reply to {questionEmail} shortly.
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setQuestionSent(true);
                    }}
                    className="space-y-2.5"
                  >
                    <input
                      required
                      type="text"
                      value={questionText}
                      onChange={(e) => setQuestionText(e.target.value)}
                      placeholder="Type your question"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#168FF0]"
                    />
                    <input
                      required
                      type="email"
                      value={questionEmail}
                      onChange={(e) => setQuestionEmail(e.target.value)}
                      placeholder="Your email address"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm focus:outline-none focus:ring-2 focus:ring-[#168FF0]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-[#110045] text-white text-xs font-bold hover:bg-[#1D0A6B] cursor-pointer"
                      >
                        Submit Question
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('home', 'demo-form')}
                        className="text-xs font-bold text-[#168FF0] hover:underline cursor-pointer"
                      >
                        For teams: Get a Demo →
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden transition-shadow hover:shadow-sm"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-display font-bold text-base text-[#110045]">{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#168FF0] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-[#626B94] leading-relaxed border-t border-[#F4F8FC] pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-vivoki-royal-band text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-architectural-dots-light opacity-20 pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/12 border border-white/20 text-[#38BDF8] text-xs font-bold uppercase tracking-wider">
            Diagnostic Assessment
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Ready to understand your AI readiness?
          </h2>
          <p className="text-sm sm:text-base text-sky-100/90">
            40 questions • ~45 min • 100% Free • Verified certificate
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => onNavigate('assessment')}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white text-[#110045] font-bold text-sm sm:text-base shadow-xl hover:bg-sky-50 cursor-pointer"
            >
              <span>Start Free Assessment</span>
              <ArrowRight className="w-4 h-4 text-[#168FF0]" />
            </button>
            <button
              onClick={() => onNavigate('org-hr')}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl bg-white/12 border border-white/25 text-white font-bold text-sm sm:text-base hover:bg-white/20 cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-[#38BDF8]" />
              <span>Explore Live HR Sandbox</span>
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-[#0A1128] text-slate-300 pt-16 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <VivokiLogo variant="dark" size="md" />
              <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                The objective diagnostic framework evaluating and building verified workforce capability across the four
                essential domains of enterprise AI readiness.
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Diagnostic Engine Active • Framework v2.4
              </div>
              <div className="flex items-center gap-4 pt-1 text-xs text-slate-400">
                <span>Facebook</span>
                <span>Instagram</span>
                <span>LinkedIn</span>
                <span>YouTube</span>
              </div>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white mb-3">Platform</p>
                <ul className="space-y-2 text-xs sm:text-sm">
                  <li>
                    <button onClick={() => onNavigate('assessment')} className="hover:text-white cursor-pointer">
                      AI Diagnostic
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate('home', 'domains')} className="hover:text-white cursor-pointer">
                      4 Strategic Pillars
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate('simulations')} className="hover:text-white cursor-pointer">
                      Workplace Simulations
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate('learn')} className="hover:text-white cursor-pointer">
                      Workforce Curriculum
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate('verify')} className="hover:text-white cursor-pointer">
                      Verify Credential
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white mb-3">Standards &amp; Research</p>
                <ul className="space-y-2 text-xs sm:text-sm">
                  <li>
                    <button onClick={() => onNavigate('home', 'the-need')} className="hover:text-white cursor-pointer">
                      The Capability Gap
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate('home', 'ai-paradox')} className="hover:text-white cursor-pointer">
                      Workplace Reality
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate('integrity')} className="hover:text-white cursor-pointer">
                      Diagnostic Integrity
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate('home', 'faq')} className="hover:text-white cursor-pointer">
                      Common Questions
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white mb-3">Governance</p>
                <ul className="space-y-2 text-xs sm:text-sm">
                  <li>
                    <button onClick={() => onNavigate('privacy')} className="hover:text-white cursor-pointer">
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate('terms')} className="hover:text-white cursor-pointer">
                      Terms of Service
                    </button>
                  </li>
                  <li>
                    <button onClick={onOpenCookies} className="hover:text-white cursor-pointer">
                      Cookie Settings
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate('organization')} className="hover:text-white cursor-pointer">
                      Organizations &amp; LMS
                    </button>
                  </li>
                  <li>
                    <button onClick={() => onNavigate('org-guide')} className="hover:text-white cursor-pointer">
                      LTI 1.3 Setup Guide
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>© 2026 Vivoki by IWIL Ignite. Built for verified workforce AI capability.</p>
            <p>AI Foundations • Functional AI • Compliance &amp; Ethics • Security &amp; Risk</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export const SupportAndModals: React.FC<SupportAndModalsProps> = ({
  onNavigate,
  authModal,
  onCloseAuth,
  demoModalOpen,
  onCloseDemo,
  cookieModalOpen,
  onCloseCookies,
}) => {
  const [botOpen, setBotOpen] = useState(false);
  const [botInput, setBotInput] = useState('');
  const [botMessages, setBotMessages] = useState([
    {
      from: 'bot',
      text: 'Welcome to Vivoki Virtual Assistant • 24/7 Platform Support. Pick a quick topic or ask anything!',
    },
  ]);

  const [authDone, setAuthDone] = useState(false);
  const [demoDone, setDemoDone] = useState(false);

  const askBot = (prompt: string) => {
    const q = prompt.trim();
    if (!q) return;
    const lower = q.toLowerCase();
    let ans =
      'Vivoki combines a 40-question workplace diagnostic, 8-parameter rubric grading, 95 department inbox simulations, and LTI 1.3 LMS integration.';
    if (lower.includes('4') || lower.includes('domain')) {
      ans =
        'The 4 strategic domains are: (1) Foundational AI, (2) Functional AI, (3) Compliance & Ethics, and (4) Security & Risk.';
    } else if (lower.includes('certificate') || lower.includes('verify')) {
      ans =
        'Upon passing the diagnostic with clean Fair-Test telemetry, you earn a verifiable certificate (e.g. VVK-2026-CERT-9041) signed by Deepa Sayal.';
    } else if (lower.includes('start') || lower.includes('sign')) {
      ans =
        'Individuals can start the 40-question baseline diagnostic 100% free! Click "Take the Assessment" or explore the XYZ Technologies Live Demo anytime.';
    }
    setBotMessages((prev) => [...prev, { from: 'user', text: q }, { from: 'bot', text: ans }]);
  };

  return (
    <>
      {/* Sleek Non-Obtrusive Support Widget at Bottom-Right */}
      <div className="fixed bottom-5 right-5 z-40">
        <AnimatePresence>
          {botOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              className="mb-3 w-[340px] sm:w-[370px] rounded-3xl bg-white border border-[#E2E8F0] shadow-2xl overflow-hidden"
            >
              <div className="px-5 py-4 bg-[#110045] text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#02B7EB]" />
                  <div>
                    <p className="font-display font-bold text-sm">Vivoki Virtual Assistant</p>
                    <p className="text-[11px] text-sky-200">24/7 Platform Support</p>
                  </div>
                </div>
                <button onClick={() => setBotOpen(false)} className="p-1 hover:bg-white/10 rounded-full cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 h-64 overflow-y-auto space-y-2.5 bg-[#FAFCFF]">
                {botMessages.map((m, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-2xl text-xs leading-relaxed ${
                      m.from === 'bot' ? 'bg-white border border-[#E2E8F0] text-[#110045]' : 'bg-[#168FF0] text-white ml-8'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    'What are the 4 assessment domains?',
                    'How do I earn my verified certificate?',
                    'How does the AI diagnostic work?',
                  ].map((qp) => (
                    <button
                      key={qp}
                      onClick={() => askBot(qp)}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-[#EBF7FD] text-[#1170C0] font-semibold hover:bg-[#D6EAFF] cursor-pointer text-left"
                    >
                      {qp}
                    </button>
                  ))}
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  askBot(botInput);
                  setBotInput('');
                }}
                className="p-3 border-t border-[#E2E8F0] flex gap-2 bg-white"
              >
                <input
                  type="text"
                  value={botInput}
                  onChange={(e) => setBotInput(e.target.value)}
                  placeholder="Ask us a question..."
                  className="flex-1 px-3 py-2 rounded-xl border border-[#CBD5E1] text-xs focus:outline-none focus:ring-2 focus:ring-[#168FF0]"
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-xl bg-[#110045] text-white cursor-pointer"
                  aria-label="Send support question"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setBotOpen(!botOpen)}
          aria-label="Open Vivoki support bot"
          className="w-12 h-12 rounded-full bg-[#110045] hover:bg-[#1D0A6B] text-white shadow-[0_12px_32px_rgba(17,0,69,0.3)] border border-white/15 flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
          title="Vivoki 24/7 Support Assistant"
        >
          <MessageCircle className="w-5 h-5 text-[#38BDF8]" />
        </button>
      </div>

      {/* SIGN IN / GET STARTED MODAL */}
      {authModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#110045]/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0] relative">
            <button
              onClick={() => {
                setAuthDone(false);
                onCloseAuth();
              }}
              className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-[#F4F8FC] text-[#626B94] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <VivokiLogo variant="light" size="sm" />
            <h3 className="font-display text-2xl font-extrabold text-[#110045] mt-4">
              {authModal === 'signup' ? 'Create your Vivoki account' : 'Sign in to Vivoki'}
            </h3>
            <p className="text-xs text-[#626B94] mt-1">
              Access the 40-question diagnostic, personalized story curriculum, and verified credentials.
            </p>

            {authDone ? (
              <div className="mt-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="text-sm font-bold text-[#110045]">Workspace Ready!</p>
                <button
                  onClick={() => {
                    setAuthDone(false);
                    onCloseAuth();
                    onNavigate('assessment');
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#110045] text-white text-xs font-bold cursor-pointer"
                >
                  Launch Diagnostic Assessment →
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                <button
                  onClick={() => setAuthDone(true)}
                  className="w-full py-2.5 px-4 rounded-xl border border-[#CBD5E1] hover:bg-[#F4F8FC] text-sm font-bold text-[#110045] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Globe className="w-4 h-4 text-[#168FF0]" /> Continue with Google OAuth
                </button>
                <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                  <span className="flex-1 h-px bg-[#E2E8F0]" /> OR <span className="flex-1 h-px bg-[#E2E8F0]" />
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setAuthDone(true);
                  }}
                  className="space-y-3"
                >
                  <input
                    required
                    type="email"
                    placeholder="Work or University Email"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                  <input
                    required
                    type="password"
                    placeholder="Password"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-[#110045] text-white font-bold text-sm hover:bg-[#1D0A6B] cursor-pointer"
                  >
                    {authModal === 'signup' ? 'Get Started Free' : 'Sign In'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CUSTOM LIVE DEMO MODAL */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#110045]/50 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-[#E2E8F0] relative">
            <button
              onClick={() => {
                setDemoDone(false);
                onCloseDemo();
              }}
              className="absolute top-5 right-5 p-1.5 rounded-full hover:bg-[#F4F8FC] text-[#626B94] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold uppercase tracking-wider text-[#168FF0]">Enterprise Walkthrough</span>
            <h3 className="font-display text-2xl font-extrabold text-[#110045] mt-1">Request a Custom Live Demo</h3>
            {demoDone ? (
              <div className="mt-5 p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="text-sm font-bold text-[#110045]">Live Demo Scheduled!</p>
                <p className="text-xs text-[#626B94]">You can also jump directly into our live XYZ Tech sandbox now.</p>
                <button
                  onClick={() => {
                    setDemoDone(false);
                    onCloseDemo();
                    onNavigate('org-hr');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#110045] text-white text-xs font-bold cursor-pointer"
                >
                  Open Live Sandbox →
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setDemoDone(true);
                }}
                className="mt-4 space-y-3"
              >
                <input required placeholder="Full Name" className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm" />
                <input required type="email" placeholder="Work Email" className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm" />
                <input required placeholder="Organization" className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm" />
                <select className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm bg-white">
                  <option>Team Size: 10–50</option>
                  <option>Team Size: 50–250</option>
                  <option>Team Size: 250–1,000</option>
                  <option>Team Size: 1,000+</option>
                </select>
                <textarea rows={2} placeholder="Primary Objective / Questions" className="w-full px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] text-sm" />
                <button type="submit" className="w-full py-3 rounded-xl bg-[#110045] text-white font-bold text-sm hover:bg-[#1D0A6B] cursor-pointer">
                  Book 1-on-1 Live Demo
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* COOKIE SETTINGS MODAL */}
      {cookieModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#110045]/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-[#E2E8F0] space-y-4 relative">
            <button onClick={onCloseCookies} className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-[#F4F8FC] cursor-pointer">
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#168FF0]" />
              <h3 className="font-display font-bold text-lg text-[#110045]">Cookie &amp; Privacy Settings</h3>
            </div>
            <div className="space-y-2.5 text-xs">
              <div className="p-3 rounded-xl bg-[#F4F8FC] flex justify-between items-center">
                <span>Essential Security &amp; Fair-Test Telemetry</span>
                <span className="font-bold text-[#059669]">Always Active</span>
              </div>
              <label className="p-3 rounded-xl border border-[#E2E8F0] flex justify-between items-center cursor-pointer">
                <span>Product Diagnostics &amp; UX Preferences</span>
                <input type="checkbox" defaultChecked className="accent-[#168FF0]" />
              </label>
            </div>
            <button
              onClick={onCloseCookies}
              className="w-full py-2.5 rounded-xl bg-[#110045] text-white text-xs font-bold cursor-pointer"
            >
              Save Privacy Preferences
            </button>
          </div>
        </div>
      )}
    </>
  );
};
