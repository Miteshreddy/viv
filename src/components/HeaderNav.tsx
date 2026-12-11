import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ShieldCheck,
  Sparkles,
  Layers,
  PlayCircle,
  BookOpen,
  Award,
  Building2,
  GraduationCap,
  HelpCircle,
  ChevronRight,
  Lock,
  SlidersHorizontal,
} from 'lucide-react';
import { VivokiLogo } from './VivokiBrand';

export type ActiveRoute =
  | 'home'
  | 'simulations'
  | 'learn'
  | 'verify'
  | 'integrity'
  | 'organization'
  | 'org-hr'
  | 'org-employee'
  | 'org-guide'
  | 'assessment'
  | 'privacy'
  | 'terms';

interface HeaderNavProps {
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute, anchor?: string) => void;
  onOpenAuth: (mode: 'signin' | 'signup') => void;
  onOpenCookies: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  activeRoute,
  onNavigate,
  onOpenAuth,
  onOpenCookies,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 18);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const go = (route: ActiveRoute, anchor?: string) => {
    setDrawerOpen(false);
    onNavigate(route, anchor);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || activeRoute !== 'home'
            ? 'vivoki-glass-header border-b border-[#E2E8F0]/90 shadow-[0_6px_28px_rgba(17,0,69,0.05)]'
            : 'bg-white/75 backdrop-blur-md border-b border-[#E2E8F0]/40'
        }`}
      >
        <div
          className="h-[2.5px] bg-gradient-to-r from-[#110045] via-[#168FF0] to-[#02B7EB] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4">
          <button
            onClick={() => go('home')}
            className="text-left focus:outline-none cursor-pointer shrink-0"
            aria-label="Go to Vivoki Home"
          >
            <VivokiLogo variant="light" size="md" />
          </button>

          {/* Desktop Navigation — visible from xl+ so 768px–1279px stays crisp with zero clipping */}
          <nav className="hidden xl:flex items-center gap-1">
            {[
              { label: 'Pillars', action: () => go('home', 'domains'), active: false },
              { label: 'How It Works', action: () => go('home', 'how-it-works'), active: false },
              { label: 'Simulations', badge: '95', action: () => go('simulations'), active: activeRoute === 'simulations' },
              { label: 'Curriculum', action: () => go('learn'), active: activeRoute === 'learn' },
              {
                label: 'Enterprise',
                badge: 'DEMO',
                action: () => go('org-hr'),
                active: activeRoute === 'org-hr' || activeRoute === 'org-employee' || activeRoute === 'organization',
              },
              { label: 'Verify ID', action: () => go('verify'), active: activeRoute === 'verify' },
              { label: 'Pricing', action: () => go('home', 'pricing'), active: false },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className={`px-3 py-1.5 rounded-lg text-[13px] font-semibold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  item.active
                    ? 'bg-[#EBF7FD] text-[#110045]'
                    : 'text-[#626B94] hover:text-[#110045] hover:bg-[#F4F8FC]'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md leading-none ${
                      item.badge === 'DEMO'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-[#EBF7FD] text-[#168FF0]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onOpenCookies}
              title="Cookie & Privacy Settings"
              aria-label="Cookie & Privacy Settings"
              className="p-2 rounded-lg text-[#626B94] hover:text-[#110045] hover:bg-[#F4F8FC] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenAuth('signin')}
              className="hidden sm:inline-flex px-3.5 py-2 rounded-lg text-[13px] font-semibold text-[#110045] hover:bg-[#F4F8FC] transition-colors cursor-pointer"
            >
              Sign in
            </button>

            <button
              onClick={() => onOpenAuth('signup')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#110045] text-white text-[13px] font-semibold hover:bg-[#1D0A6B] shadow-sm transition-all cursor-pointer"
            >
              <span>Get Started</span>
            </button>

            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-xl text-[#110045] bg-[#F4F8FC] hover:bg-[#EBF7FD] border border-[#E2E8F0] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Complete Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#110045]/35 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="relative w-full max-w-md bg-white h-full shadow-2xl border-l border-[#E2E8F0] flex flex-col overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#FAFCFF]">
                <VivokiLogo variant="light" size="sm" />
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-lg text-[#626B94] hover:text-[#110045] hover:bg-[#EBF7FD] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-7">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#626B94] mb-3">Platform</p>
                  <div className="space-y-1">
                    {[
                      {
                        label: 'Workplace Simulations',
                        badge: 'New',
                        badgeStyle: 'bg-[#168FF0] text-white',
                        icon: Sparkles,
                        onClick: () => go('simulations'),
                      },
                      { label: '4 Strategic Pillars', icon: Layers, onClick: () => go('home', 'domains') },
                      { label: 'Platform Tour', icon: PlayCircle, onClick: () => go('home', 'platform-tour') },
                      { label: 'Workforce Curriculum', icon: BookOpen, onClick: () => go('learn') },
                      { label: 'Verify Credential', icon: Award, onClick: () => go('verify') },
                    ].map((item) => (
                      <button
                        key={item.label}
                        onClick={item.onClick}
                        className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#110045] hover:bg-[#F4F8FC] transition-colors cursor-pointer group"
                      >
                        <span className="flex items-center gap-3">
                          <item.icon className="w-4 h-4 text-[#168FF0]" />
                          {item.label}
                          {item.badge && (
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.badgeStyle}`}>
                              {item.badge}
                            </span>
                          )}
                        </span>
                        <ChevronRight className="w-4 h-4 text-[#94A3B8] group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#626B94] mb-3">
                    Standards &amp; Research
                  </p>
                  <div className="space-y-1">
                    <button
                      onClick={() => go('integrity')}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#110045] hover:bg-[#F4F8FC] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <ShieldCheck className="w-4 h-4 text-[#059669]" />
                        Academic Integrity
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                    </button>
                    <button
                      onClick={() => go('home', 'ai-paradox')}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#110045] hover:bg-[#F4F8FC] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <Layers className="w-4 h-4 text-[#D97706]" />
                        Workplace Reality Data
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#626B94] mb-3">General</p>
                  <div className="space-y-1">
                    <button
                      onClick={() => go('home', 'how-it-works')}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#110045] hover:bg-[#F4F8FC] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <PlayCircle className="w-4 h-4 text-[#168FF0]" />
                        How It Works
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                    </button>
                    <button
                      onClick={() => go('home', 'faq')}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#110045] hover:bg-[#F4F8FC] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <HelpCircle className="w-4 h-4 text-[#626B94]" />
                        FAQ
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                    </button>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#626B94] mb-3">
                    Organizations &amp; Enterprise
                  </p>
                  <div className="space-y-1.5">
                    <button
                      onClick={() => go('organization')}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#110045] bg-[#F4F8FC] hover:bg-[#EBF7FD] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Building2 className="w-4 h-4 text-[#168FF0]" />
                        Organizations Directory
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#110045] text-white">
                          PORTAL
                        </span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                    </button>

                    <button
                      onClick={() => go('org-hr')}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#110045] bg-[#F0FDF4] hover:bg-emerald-100/70 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2.5">
                        <Sparkles className="w-4 h-4 text-[#059669]" />
                        Workforce Demo Sandbox
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#059669] text-white">
                          LIVE DEMO
                        </span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#059669]" />
                    </button>

                    <button
                      onClick={() => go('org-guide')}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#110045] hover:bg-[#F4F8FC] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <GraduationCap className="w-4 h-4 text-[#7C3AED]" />
                        LMS &amp; Moodle Integration Guide
                      </span>
                      <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-5 border-t border-[#E2E8F0] bg-[#FAFCFF] space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenAuth('signin');
                    }}
                    className="py-2.5 px-4 rounded-xl border border-[#CBD5E1] text-sm font-semibold text-[#110045] hover:bg-white transition-colors cursor-pointer"
                  >
                    Sign in
                  </button>
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenAuth('signup');
                    }}
                    className="py-2.5 px-4 rounded-xl bg-[#110045] text-white text-sm font-semibold hover:bg-[#1D0A6B] transition-colors cursor-pointer"
                  >
                    Get Started
                  </button>
                </div>
                <button
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenCookies();
                  }}
                  className="w-full py-2 text-xs font-medium text-[#626B94] hover:text-[#110045] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Cookie &amp; Privacy Settings
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
