'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import UI from '@/components/UI';

// Disable SSR for the 3D scene — Three.js requires browser APIs (WebGL, window).
const Scene = dynamic(() => import('@/components/Scene'), { ssr: false });

export default function Home() {
  const [showBio, setShowBio] = useState(false);
  const [showProjects, setShowProjects] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [activeTerminal, setActiveTerminal] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowBio(false);
        setShowProjects(false);
        setShowContact(false);
        setActiveTerminal(null);
      }
      if (e.key >= '1' && e.key <= '4') {
        const terminals = ['systems', 'devops', 'observability', 'frontend'];
        const index = parseInt(e.key) - 1;
        setActiveTerminal(terminals[index]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCoreClick = () => {
    setShowBio(true);
    setActiveTerminal(null);
  };

  const handleTerminalClick = (id: string | null) => {
    setActiveTerminal(id);
    if (id) {
      setShowBio(false);
    }
  };

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black selection:bg-cyan-500/30">
      <Scene
        onCoreClick={handleCoreClick}
        activeTerminal={activeTerminal}
        onTerminalClick={handleTerminalClick}
        reducedMotion={reducedMotion || isMobile}
      />
      <UI
        showBio={showBio}
        onCloseBio={() => setShowBio(false)}
        onViewProjects={() => setShowProjects(true)}
        onContactMe={() => setShowContact(true)}
        showProjects={showProjects}
        onCloseProjects={() => setShowProjects(false)}
        showContact={showContact}
        onCloseContact={() => setShowContact(false)}
      />
    </main>
  );
}
