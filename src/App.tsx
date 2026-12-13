import React, { useEffect, useState } from 'react';
import { HeaderNav, type ActiveRoute } from './components/HeaderNav';
import { SupportAndModals } from './components/SupportAndModals';
import { PremiumHome } from './components/PremiumHome';
import { SectionPages } from './components/SectionPages';

const ROUTES: ActiveRoute[] = [
  'home', 'platform', 'simulations', 'learn', 'verify', 'integrity', 'organization',
  'org-hr', 'org-employee', 'org-guide', 'assessment', 'privacy', 'terms',
];

const routeFromHash = (): ActiveRoute => {
  const r = window.location.hash.replace(/^#\/?/, '').split('/')[0] as ActiveRoute;
  return ROUTES.includes(r) ? r : 'home';
};

export function App() {
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>(routeFromHash);
  const [authModal, setAuthModal] = useState<'signin' | 'signup' | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  useEffect(() => {
    const onHash = () => setActiveRoute(routeFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const handleNavigate = (route: ActiveRoute, anchor?: string) => {
    const changed = route !== activeRoute;
    setActiveRoute(route);
    const hash = route === 'home' ? '' : `#/${route}`;
    if (window.location.hash !== hash) window.history.pushState(null, '', hash || window.location.pathname);
    if (anchor) {
      setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, changed ? 120 : 0);
    } else {
      window.scrollTo({ top: 0, behavior: changed ? 'auto' : 'smooth' });
    }
  };

  useEffect(() => {
    const onPop = () => setActiveRoute(routeFromHash());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#110045] selection:bg-[#168FF0]/20">
      <HeaderNav
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onOpenAuth={(mode) => setAuthModal(mode)}
        onOpenCookies={() => setCookieModalOpen(true)}
      />

      <main className="flex-1">
        {activeRoute === 'home' ? (
          <PremiumHome
            onNavigate={handleNavigate}
            onOpenDemo={() => setDemoModalOpen(true)}
            onOpenAuth={(mode) => setAuthModal(mode)}
          />
        ) : (
          <SectionPages
            route={activeRoute}
            onNavigate={handleNavigate}
            onOpenDemo={() => setDemoModalOpen(true)}
            onOpenAuth={(mode) => setAuthModal(mode)}
          />
        )}
      </main>

      <SupportAndModals
        onNavigate={handleNavigate}
        authModal={authModal}
        onCloseAuth={() => setAuthModal(null)}
        demoModalOpen={demoModalOpen}
        onCloseDemo={() => setDemoModalOpen(false)}
        cookieModalOpen={cookieModalOpen}
        onOpenCookies={() => setCookieModalOpen(true)}
        onCloseCookies={() => setCookieModalOpen(false)}
      />
    </div>
  );
}

export default App;
