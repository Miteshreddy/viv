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
  ChevronDown,
  Cookie,
  Compass,
  Users,
  BadgeCheck,
  LayoutDashboard,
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


type SubItem = { title: string; desc: string; icon: React.ElementType; tone: string; route: ActiveRoute; anchor?: string; tag?: string; featured?: boolean };
type NavItem = { label: string; routes: ActiveRoute[]; route?: ActiveRoute; anchor?: string; icon?: React.ElementType; badge?: string; items?: SubItem[] };

const NAV: NavItem[] = [
  {
    label: 'Platform',
    routes: ['platform', 'assessment', 'learn', 'simulations', 'verify'],
    items: [
      { title: '4 Strategic Pillars', desc: 'AI Foundations, Functional AI, Compliance & Ethics, and Security & Risk.', icon: Layers, tone: 'bg-[#EAF2FF] text-[#1268E8]', route: 'assessment', anchor: 'a-score' },
      { title: 'Platform Tour', desc: 'Every part of Vivoki in one place — test, learning and tools.', icon: Compass, tone: 'bg-[#EEEBFF] text-[#5B3DF5]', route: 'platform' },
      { title: 'Workforce Curriculum', desc: 'Short role-based lessons and practical prompting tasks.', icon: BookOpen, tone: 'bg-[#E7F7EF] text-[#0F8A5F]', route: 'learn' },
      { title: 'Workplace Simulations', desc: 'Practise on realistic work emails and see how your choices land.', icon: Sparkles, tone: 'bg-[#FBEAFB] text-[#C026D3]', route: 'simulations', tag: 'NEW' },
      { title: 'Verify Credential', desc: 'Check any official Vivoki certificate online in seconds.', icon: BadgeCheck, tone: 'bg-[#F97316] text-white', route: 'verify', featured: true },
    ],
  },
  {
    label: "Who It's For",
    routes: ['org-employee'],
    items: [
      { title: 'Individuals', desc: 'Take the free test, get your score and a shareable certificate.', icon: GraduationCap, tone: 'bg-[#EAF2FF] text-[#1268E8]', route: 'assessment' },
      { title: 'Teams & Companies', desc: 'See where your whole team stands and what to train next.', icon: Users, tone: 'bg-[#EEEBFF] text-[#5B3DF5]', route: 'organization' },
      { title: 'Universities & Educators', desc: 'Plug Vivoki into Moodle, Canvas or Google Classroom.', icon: Building2, tone: 'bg-[#E7F7EF] text-[#0F8A5F]', route: 'org-guide' },
      { title: 'Employees', desc: 'Your personal dashboard, streak and learning plan.', icon: LayoutDashboard, tone: 'bg-[#FFF1E8] text-[#EA580C]', route: 'org-employee' },
    ],
  },
  { label: 'How It Works', routes: [], route: 'assessment', anchor: 'a-how' },
  { label: 'FAQ', routes: [], route: 'platform', anchor: 'hub-faq' },
  {
    label: 'Organizations',
    routes: ['organization', 'org-hr', 'org-guide', 'integrity'],
    icon: Building2,
    badge: 'PORTAL',
    items: [
      { title: 'Team Dashboard', desc: 'Scores by department, groups and invites in one view.', icon: BarChart3, tone: 'bg-[#EAF2FF] text-[#1268E8]', route: 'organization' },
      { title: 'LMS & SSO Setup', desc: 'Connect your learning system in about 10 minutes.', icon: KeyRound, tone: 'bg-[#EEEBFF] text-[#5B3DF5]', route: 'org-guide' },
      { title: 'Fair Testing & Privacy', desc: 'How we keep scores honest and your data private.', icon: ShieldCheck, tone: 'bg-[#E7F7EF] text-[#0F8A5F]', route: 'integrity' },
      { title: 'Pricing', desc: '$7 per person in team packs. Dashboard included.', icon: Award, tone: 'bg-[#110045] text-white', route: 'organization', anchor: 't-price', featured: true },
    ],
  },
];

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
  const [menu, setMenu] = useState<string | null>(null);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(null);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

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
        onMouseLeave={() => setMenu(null)}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || activeRoute !== 'home' || menu
            ? 'bg-white/95 backdrop-blur-xl border-b border-[#E3E9F1] shadow-[0_6px_24px_rgba(17,0,69,0.06)]'
            : 'bg-white/70 backdrop-blur-xl border-b border-transparent'
        }`}
      >
        <div className="h-[2px] bg-[#168FF0] transition-all duration-150" style={{ width: `${scrollProgress}%` }} />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-6">
          <button onClick={() => go('home')} className="shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168FF0] cursor-pointer" aria-label="Go to Vivoki Home">
            <VivokiLogo variant="light" size="md" />
          </button>

          <nav className="hidden xl:flex items-center gap-1" aria-label="Main">
            {NAV.map((item) => {
              const isOpen = menu === item.label;
              const isActive = item.routes.includes(activeRoute);
              const base = `relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium transition-colors cursor-pointer ${
                isOpen || isActive ? 'text-[#1268E8]' : 'text-[#1A1B3A] hover:text-[#1268E8]'
              } hover:bg-[#F1F6FD] ${isOpen ? 'bg-[#F1F6FD]' : ''}`;
              if (!item.items) {
                return (
                  <button key={item.label} onMouseEnter={() => setMenu(null)} onClick={() => go(item.route!, item.anchor)} className={base}>
                    {item.label}
                  </button>
                );
              }
              return (
                <div key={item.label} className="relative" onMouseEnter={() => setMenu(item.label)}>
                  <button
                    onClick={() => setMenu(isOpen ? null : item.label)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className={base}
                  >
                    {item.icon && <item.icon className="h-4 w-4" />}
                    {item.label}
                    {item.badge && <span className="rounded-full bg-[#E6F0FF] px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#1268E8]">{item.badge}</span>}
                    <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute left-1/2 top-full z-50 w-[440px] -translate-x-1/2 pt-3"
                      >
                        <div className="rounded-2xl border border-[#E6ECF3] bg-white p-2 shadow-[0_24px_60px_-12px_rgba(17,0,69,0.22)]">
                          {item.items.map((sub) => (
                            <button
                              key={sub.title}
                              onClick={() => { setMenu(null); go(sub.route, sub.anchor); }}
                              className={`group flex w-full items-start gap-4 rounded-xl p-3.5 text-left transition-colors cursor-pointer hover:bg-[#F3F7FD] ${sub.featured ? 'mt-1 bg-[#F7F9FC]' : ''}`}
                            >
                              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${sub.tone}`}>
                                <sub.icon className="h-[18px] w-[18px]" />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="flex items-center gap-2 text-[15px] font-semibold text-[#110045] transition-colors group-hover:text-[#1268E8]">
                                  {sub.title}
                                  {sub.tag && <span className="rounded-md bg-[#E6F0FF] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#1268E8]">{sub.tag}</span>}
                                </span>
                                <span className="mt-0.5 block text-[13px] leading-5 text-[#5F6B85]">{sub.desc}</span>
                              </span>
                              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#1268E8] opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button onClick={onOpenCookies} className="hidden lg:inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-[#5F6B85] transition-colors hover:bg-[#F1F6FD] hover:text-[#110045] cursor-pointer">
              <Cookie className="h-4 w-4" />Cookies
            </button>
            <button onClick={() => onOpenAuth('signin')} className="hidden sm:inline-flex rounded-full px-4 py-2 text-[15px] font-medium text-[#110045] transition-colors hover:bg-[#F1F6FD] hover:text-[#1268E8] cursor-pointer">
              Sign in
            </button>
            <button
              onClick={() => onOpenAuth('signup')}
              className="inline-flex items-center rounded-xl bg-[#110045] px-5 py-2.5 text-[15px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(17,0,69,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1268E8] hover:shadow-[0_12px_26px_-8px_rgba(18,104,232,0.6)] active:translate-y-0 cursor-pointer"
            >
              Get Started
            </button>
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Toggle navigation menu"
              className="xl:hidden p-2 rounded-xl text-[#110045] bg-white hover:bg-[#F1F6FD] border border-[#E3E9F1] transition-colors cursor-pointer"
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
