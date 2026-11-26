import { useState } from 'react';
import { Bus, Car, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  activeTab: 'commute' | 'rent';
  onTabChange: (tab: 'commute' | 'rent') => void;
}

export function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 hop-pill-in">
      <div className="hop-glass-nav relative flex items-center justify-between gap-3 overflow-hidden rounded-full px-3 py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-white/30 via-transparent to-[#FFC400]/10 opacity-80"
        />
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 pl-2 pr-1 text-[#0B2545] transition-opacity hover:opacity-80"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-[#FFC400]">
            <span className="h-2 w-2 rounded-full bg-[#0B2545]" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">hop</span>
          <span className="hidden rounded-full bg-[#F7F8FA] px-2 py-0.5 font-mono-tech text-[11px] font-medium text-[#5B6676] sm:inline-block">
            Lagos
          </span>
        </a>

        {/* Segmented Mode Switcher (Cravvingss pattern) */}
        <div className="hidden items-center rounded-full border border-[#E3E7ED] bg-[#F7F8FA] p-0.5 md:flex">
          <button
            type="button"
            onClick={() => {
              onTabChange('commute');
              scrollTo('planner');
            }}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
              activeTab === 'commute'
                ? 'bg-[#0B2545] text-white shadow-sm'
                : 'text-[#5B6676] hover:text-[#0B2545]'
            }`}
          >
            <Bus className="h-3.5 w-3.5" />
            Compare commute
          </button>
          <button
            type="button"
            onClick={() => {
              onTabChange('rent');
              scrollTo('fleet');
            }}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
              activeTab === 'rent'
                ? 'bg-[#0B2545] text-white shadow-sm'
                : 'text-[#5B6676] hover:text-[#0B2545]'
            }`}
          >
            <Car className="h-3.5 w-3.5" />
            Self-drive rental
          </button>
        </div>

        {/* Links + CTA */}
        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-5 pr-2 text-sm font-medium text-[#5B6676] lg:flex">
            <button type="button" onClick={() => scrollTo('corridors')} className="hover:text-[#0B2545]">
              Corridors
            </button>
            <button type="button" onClick={() => scrollTo('how')} className="hover:text-[#0B2545]">
              How it works
            </button>
            <button type="button" onClick={() => scrollTo('why')} className="hover:text-[#0B2545]">
              Why Hop
            </button>
            <button type="button" onClick={() => scrollTo('faq')} className="hover:text-[#0B2545]">
              FAQ
            </button>
          </nav>

          <button
            type="button"
            onClick={() => scrollTo('planner')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#FFC400] px-4 py-2 text-xs font-bold text-[#0B2545] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
          >
            Where to?
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E3E7ED] text-[#0B2545] lg:hidden"
            aria-label="Toggle menu"
          >
            <span className="text-xs font-bold">{mobileOpen ? '✕' : '≡'}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mt-2 rounded-3xl border border-[#E3E7ED] bg-white/95 p-4 shadow-xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-semibold text-[#0B2545]">
            <button type="button" onClick={() => scrollTo('planner')} className="rounded-xl px-3 py-2 text-left hover:bg-[#F7F8FA]">
              Live trip planner
            </button>
            <button type="button" onClick={() => scrollTo('corridors')} className="rounded-xl px-3 py-2 text-left hover:bg-[#F7F8FA]">
              Lagos corridor status
            </button>
            <button type="button" onClick={() => scrollTo('how')} className="rounded-xl px-3 py-2 text-left hover:bg-[#F7F8FA]">
              How Hop works
            </button>
            <button type="button" onClick={() => scrollTo('fleet')} className="rounded-xl px-3 py-2 text-left hover:bg-[#F7F8FA]">
              Self-drive fleet
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
