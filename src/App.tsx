import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroPlanner } from './components/HeroPlanner';
import { LagosMapSection } from './components/LagosMapSection';
import { StickyJourney } from './components/StickyJourney';
import { WhyHopAndFleet } from './components/WhyHopAndFleet';
import { FaqAndFooter } from './components/FaqAndFooter';

export function App() {
  const [activeTab, setActiveTab] = useState<'commute' | 'rent'>('commute');

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const jumpToFleet = () => {
    setActiveTab('rent');
    const el = document.getElementById('fleet');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#0B2545]">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main>
        <HeroPlanner onJumpToFleet={jumpToFleet} />
        <LagosMapSection />
        <StickyJourney />
        <WhyHopAndFleet />
      </main>
      <FaqAndFooter />
    </div>
  );
}

export default App;
