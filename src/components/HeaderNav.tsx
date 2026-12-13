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
  ArrowUpRight,
  BarChart3,
  KeyRound,
} from 'lucide-react';
import { VivokiLogo } from './VivokiBrand';

export type ActiveRoute =
  | 'home'
  | 'platform'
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

  useEffect(() => {
    if (!drawerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [drawerOpen]);

  const go = (route: ActiveRoute, anchor?: string) => {
    setDrawerOpen(false);
    onNavigate(route, anchor);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || activeRoute !== 'home'
            ? 'bg-white/94 backdrop-blur-xl border-b border-[#D9E2EE] shadow-[0_8px_30px_rgba(31,63,108,0.07)]'
            : 'bg-[#F6F8FC]/88 backdrop-blur-xl border-b border-[#D9E2EE]/80'
        }`}
      >
        <div
          className="h-[2px] bg-[#168FF0] transition-all duration-150"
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
              { label: 'Platform', action: () => go('platform'), active: activeRoute === 'platform' },
              { label: 'Pillars', action: () => go('assessment', 'a-score'), active: false },
              { label: 'How It Works', action: () => go('assessment', 'a-how'), active: false },
              { label: 'Simulations', badge: '95', action: () => go('simulations'), active: activeRoute === 'simulations' },
              { label: 'Curriculum', action: () => go('learn'), active: activeRoute === 'learn' },
              {
                label: 'Enterprise',
                badge: 'DEMO',
                action: () => go('org-hr'),
                active: activeRoute === 'org-hr' || activeRoute === 'org-employee' || activeRoute === 'organization',
              },
              { label: 'Verify ID', action: () => go('verify'), active: activeRoute === 'verify' },
              { label: 'Pricing', action: () => go('organization', 't-price'), active: false },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className={`px-3 py-1.5 rounded-lg text-[13px] font-semibold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  item.active
                    ? 'bg-[#EAF2FF] text-[#0A1230]'
                    : 'text-[#5F6E84] hover:text-[#0A1230] hover:bg-[#EEF3F8]'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md leading-none ${
                      item.badge === 'DEMO'
                        ? 'bg-[#EAF8F2] text-[#16815E] border border-[#CBE6DC]'
                        : 'bg-[#EAF2FF] text-[#1268E8]'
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
              className="p-2 rounded-lg text-[#8290A5] hover:text-[#0A1230] hover:bg-[#EEF3F8] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            <button
              onClick={() => onOpenAuth('signin')}
              className="hidden sm:inline-flex px-3.5 py-2 rounded-lg text-[13px] font-semibold text-[#0A1230] hover:bg-[#EEF3F8] transition-colors cursor-pointer"
            >
              Sign in
            </button>

            <button
              onClick={() => onOpenAuth('signup')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1268E8] text-white text-[13px] font-bold hover:bg-[#0A1230] shadow-sm transition-all cursor-pointer"
            >
              <span>Get Started</span>
            </button>

            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Toggle navigation menu"
              className="p-2 rounded-xl text-[#0A1230] bg-white hover:bg-[#EEF3F8] border border-[#D2DDE9] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Capability index drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#07152b]/38 backdrop-blur-[3px]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 330, mass: 0.8 }}
              className="nav-drawer relative w-full max-w-[560px] h-full flex flex-col overflow-hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Vivoki navigation"
            >
              <div className="nav-drawer-header">
                <div>
                  <VivokiLogo variant="light" size="sm" />
                  <p>AI capability system</p>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="nav-drawer-close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="nav-drawer-scroll">
                <section className="nav-drawer-section">
                  <div className="nav-drawer-section-heading">
                    <span>01</span>
                    <p>Practice</p>
                  </div>
                  <button className="nav-drawer-feature" onClick={() => go('simulations')}>
                    <span className="nav-drawer-feature-icon"><Sparkles className="w-5 h-5" /></span>
                    <span className="nav-drawer-feature-copy">
                      <small>95 role-based scenarios</small>
                      <strong>Workplace simulations</strong>
                      <span>Make the call. See the capability signal.</span>
                    </span>
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </section>

                <section className="nav-drawer-section">
                  <div className="nav-drawer-section-heading">
                    <span>02</span>
                    <p>Platform</p>
                  </div>
                  <div className="nav-drawer-grid">
                    {[
                      { label: 'Strategic pillars', meta: '4 capability domains', icon: Layers, onClick: () => go('assessment', 'a-score') },
                      { label: 'Workforce curriculum', meta: 'Learn by role', icon: BookOpen, onClick: () => go('learn') },
                      { label: 'Verify credential', meta: 'Public evidence', icon: Award, onClick: () => go('verify') },
                      { label: 'How it works', meta: 'From test to proof', icon: PlayCircle, onClick: () => go('assessment', 'a-how') },
                    ].map((item) => (
                      <button key={item.label} onClick={item.onClick} className="nav-drawer-tile">
                        <item.icon className="w-4 h-4" />
                        <strong>{item.label}</strong>
                        <small>{item.meta}</small>
                        <ArrowUpRight className="nav-drawer-tile-arrow w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </section>

                <section className="nav-drawer-section">
                  <div className="nav-drawer-section-heading">
                    <span>03</span>
                    <p>Standards &amp; evidence</p>
                  </div>
                  <div className="nav-drawer-evidence-grid">
                    <button onClick={() => go('integrity')}>
                      <span className="nav-drawer-evidence-top">
                        <span className="nav-drawer-index-icon"><ShieldCheck className="w-4 h-4" /></span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                      <strong>Assessment integrity</strong>
                      <small>Fair testing, transparent scoring and human appeals.</small>
                      <span className="nav-drawer-evidence-meta">METHOD 01</span>
                    </button>
                    <button onClick={() => go('platform')}>
                      <span className="nav-drawer-evidence-top">
                        <span className="nav-drawer-index-icon"><BarChart3 className="w-4 h-4" /></span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                      <strong>Workplace reality</strong>
                      <small>The evidence behind the gap between adoption and capability.</small>
                      <span className="nav-drawer-evidence-meta">RESEARCH 02</span>
                    </button>
                  </div>
                </section>

                <section className="nav-drawer-section">
                  <div className="nav-drawer-section-heading">
                    <span>04</span>
                    <p>For organizations</p>
                  </div>
                  <div className="nav-drawer-enterprise">
                    <div className="nav-drawer-enterprise-intro">
                      <Building2 className="w-5 h-5" />
                      <div>
                        <small>Vivoki for teams</small>
                        <strong>See readiness clearly. Fund the right intervention.</strong>
                        <p>Benchmarks, cohorts, LMS delivery and verifiable outcomes in one operating view.</p>
                      </div>
                    </div>
                    <div className="nav-drawer-enterprise-links">
                      <button onClick={() => go('organization')}>
                        <span><strong>Organization portal</strong><small>Deployment overview</small></span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                      <button onClick={() => go('org-hr')}>
                        <span><strong>Workforce sandbox</strong><small>Explore the HR command view</small></span>
                        <em>LIVE</em>
                      </button>
                      <button onClick={() => go('org-guide')}>
                        <span><strong>LMS integration</strong><small>LTI 1.3 implementation guide</small></span>
                        <GraduationCap className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </section>

                <div className="nav-drawer-utility">
                  <button onClick={() => go('platform', 'hub-faq')}><HelpCircle className="w-4 h-4" /> Common questions</button>
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenCookies();
                    }}
                  >
                    <SlidersHorizontal className="w-4 h-4" /> Privacy controls
                  </button>
                </div>
              </div>

              <div className="nav-drawer-footer">
                <div>
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenAuth('signin');
                    }}
                    className="nav-drawer-signin"
                  >
                    <KeyRound className="w-4 h-4" /> Sign in
                  </button>
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenAuth('signup');
                    }}
                    className="nav-drawer-start"
                  >
                    Start free assessment <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
                <p><Lock className="w-3 h-3" /> Private by design · Responses never train public models</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
