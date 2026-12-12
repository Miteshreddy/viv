import React, { useState } from 'react';
import { HeaderNav, type ActiveRoute } from './components/HeaderNav';
import { SimulationsExplorer } from './components/SimulationsExplorer';
import { WorkspaceViews } from './components/WorkspaceViews';
import { SupportAndModals } from './components/SupportAndModals';
import { PremiumHome } from './components/PremiumHome';
import { PlatformPage } from './components/PlatformPage';

export function App() {
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>('home');
  const [authModal, setAuthModal] = useState<'signin' | 'signup' | null>(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  const handleNavigate = (route: ActiveRoute, anchor?: string) => {
    setActiveRoute(route);
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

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
        ) : activeRoute === 'platform' ? (
          <PlatformPage
            onNavigate={handleNavigate}
            onOpenDemo={() => setDemoModalOpen(true)}
            onOpenAuth={(mode) => setAuthModal(mode)}
          />
        ) : activeRoute === 'simulations' ? (
          <SimulationsExplorer fullPage onNavigate={handleNavigate} />
        ) : (
          <WorkspaceViews route={activeRoute} onNavigate={handleNavigate} />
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
