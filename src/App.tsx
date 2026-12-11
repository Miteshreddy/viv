import React, { useState } from 'react';
import { HeaderNav, type ActiveRoute } from './components/HeaderNav';
import { HeroShowcase } from './components/HeroShowcase';
import { PillarsAndSplitShowcase } from './components/PillarsAndSplitShowcase';
import { HowVivokiWorks } from './components/HowVivokiWorks';
import { DiagnosticPreview } from './components/DiagnosticPreview';
import { PlatformTourPlayer } from './components/PlatformTourPlayer';
import { SimulationsExplorer } from './components/SimulationsExplorer';
import { EnterpriseAndPricing } from './components/EnterpriseAndPricing';
import { WorkspaceViews } from './components/WorkspaceViews';
import { FaqAndFooter, SupportAndModals } from './components/SupportAndModals';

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
          <>
            <HeroShowcase onNavigate={handleNavigate} onOpenDemo={() => setDemoModalOpen(true)} />
            <PillarsAndSplitShowcase onNavigate={handleNavigate} />
            <HowVivokiWorks onNavigate={handleNavigate} />
            <DiagnosticPreview onNavigate={handleNavigate} />
            <PlatformTourPlayer onOpenDemo={() => setDemoModalOpen(true)} onNavigate={handleNavigate} />
            <SimulationsExplorer onNavigate={handleNavigate} />
            <EnterpriseAndPricing onNavigate={handleNavigate} onOpenAuth={(m) => setAuthModal(m)} />
          </>
        ) : activeRoute === 'simulations' ? (
          <SimulationsExplorer fullPage />
        ) : (
          <WorkspaceViews route={activeRoute} onNavigate={handleNavigate} />
        )}
      </main>

      <FaqAndFooter onNavigate={handleNavigate} onOpenCookies={() => setCookieModalOpen(true)} />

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
