import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bus,
  Car,
  Footprints,
  Navigation,
  Sparkles,
  Clock,
  ShieldCheck,
  ArrowRight,
  Search,
} from 'lucide-react';
import { ROUTE_SCENARIOS, type TravelMode } from '../data/hopData';

const MODE_META: Record<
  TravelMode,
  { label: string; fill: string; text: string; bg: string; icon: typeof Bus }
> = {
  brt: { label: 'BRT', fill: '#FF6B35', text: '#C2410C', bg: '#FFEFE8', icon: Bus },
  danfo: { label: 'Danfo', fill: '#FFC400', text: '#0B2545', bg: '#FFF7D6', icon: Bus },
  ride: { label: 'Ride-hail', fill: '#4C6EF5', text: '#3B55D9', bg: '#EEF2FF', icon: Navigation },
  rental: { label: 'Self-drive', fill: '#12B5A6', text: '#0B7F75', bg: '#E6F7F5', icon: Car },
  walk: { label: 'Walk', fill: '#8A94A6', text: '#5B6676', bg: '#F1F5F9', icon: Footprints },
};

interface HeroPlannerProps {
  onJumpToFleet: () => void;
}

export function HeroPlanner({ onJumpToFleet }: HeroPlannerProps) {
  const [selectedId, setSelectedId] = useState<string>(ROUTE_SCENARIOS[0].id);
  const [customQuery, setCustomQuery] = useState<string>(ROUTE_SCENARIOS[0].query);

  const activeScenario =
    ROUTE_SCENARIOS.find((s) => s.id === selectedId) ?? ROUTE_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    const found = ROUTE_SCENARIOS.find((s) => s.id === id);
    if (!found) return;
    setSelectedId(id);
    setCustomQuery(found.query);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = customQuery.toLowerCase();
    if (q.includes('4') || q.includes('stop') || q.includes('rent') || q.includes('day')) {
      setSelectedId('four-stops');
    } else if (q.includes('ikeja') || q.includes('marina') || q.includes('fast')) {
      setSelectedId('ikeja-marina');
    } else {
      setSelectedId('yaba-lekki');
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28"
      style={{
        background:
          'radial-gradient(85% 65% at 15% 10%, rgba(255, 196, 0, 0.16) 0%, rgba(247, 248, 250, 0) 60%), radial-gradient(75% 60% at 88% 15%, rgba(18, 181, 166, 0.12) 0%, rgba(247, 248, 250, 0) 58%), #F7F8FA',
      }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Metadata Rail (Mustakheem / Shanghai style) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E7ED] pb-4 hop-focus">
          <span className="font-mono-tech text-xs font-medium text-[#0B2545]">
            LAGOS CORRIDOR ENGINE · ROUTE &amp; FARE ESTIMATES
          </span>
          <span className="font-mono-tech text-xs text-[#5B6676]">
            6.5244° N, 3.3792° E · DRAFT V1
          </span>
        </div>

        {/* Inline-Media Display Headline (SheDrives + Cravvingss pattern) */}
        <div className="mx-auto max-w-4xl text-center hop-focus">
          <h1 className="font-display text-[2.6rem] leading-[1.03] font-extrabold tracking-[-0.04em] text-[#0B2545] sm:text-6xl md:text-[4.5rem]">
            One question,{' '}
            <span className="mx-1 inline-flex translate-y-[-4px] items-center gap-2 rounded-full bg-[#FFC400] px-4 py-1.5 font-sans text-lg font-bold tracking-normal text-[#0B2545] shadow-sm sm:text-2xl">
              <Bus className="h-5 w-5 sm:h-6 sm:w-6" />
              <span>one answer</span>
            </span>{' '}
            <span className="font-editorial font-normal italic">across</span>{' '}
            <span className="mx-1 inline-flex translate-y-[-4px] items-center gap-2 rounded-full bg-[#0B2545] px-4 py-1.5 font-sans text-lg font-bold tracking-normal text-[#FFC400] shadow-sm sm:text-2xl">
              <Car className="h-5 w-5 sm:h-6 sm:w-6" />
              <span>Lagos</span>
            </span>
            .
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#5B6676] sm:text-lg">
            Compare walking, BRT, danfo ranges, ride-hailing, and self-drive car rental in one place — ranked by cost, time, and live traffic, explained in plain words.
          </p>
        </div>

        {/* Interactive "Where to?" Trip Box + Live Recommendation Card */}
        <div id="planner" className="mx-auto mt-10 max-w-4xl hop-rise">
          <form
            onSubmit={handleSearchSubmit}
            className="rounded-3xl border border-[#E3E7ED] bg-white p-3 shadow-[0_20px_60px_rgba(11,37,69,0.08)] sm:p-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex flex-1 items-center">
                <Search className="pointer-events-none absolute left-4 h-5 w-5 text-[#5B6676]" />
                <input
                  type="text"
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  placeholder="Where to? e.g. Yaba to Lekki by 8am, cheapest"
                  aria-label="Where to?"
                  className="min-h-[52px] w-full rounded-2xl bg-[#F7F8FA] pr-4 pl-12 text-base font-medium text-[#0B2545] outline-none ring-2 ring-transparent transition focus:bg-white focus:ring-[#FFC400]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#FFC400] px-6 text-sm font-bold text-[#0B2545] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" />
                Find best way
              </button>
            </div>

            {/* Scenario Preset Chips */}
            <div className="mt-3 flex flex-wrap items-center gap-2 px-1">
              <span className="text-xs font-medium text-[#5B6676]">Try a Lagos trip:</span>
              {ROUTE_SCENARIOS.map((sc) => {
                const active = sc.id === selectedId;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => handleSelectScenario(sc.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#0B2545] text-white'
                        : 'bg-[#F7F8FA] text-[#5B6676] hover:bg-[#E3E7ED] hover:text-[#0B2545]'
                    }`}
                  >
                    {sc.chipLabel}
                  </button>
                );
              })}
            </div>
          </form>

          {/* Live Top Pick Card + Animated Danfo Yellow Route Line */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScenario.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 0.75, 0.2, 1] }}
              className="mt-4 rounded-3xl border border-[#E3E7ED] bg-[#0B2545] p-6 text-white shadow-[0_24px_64px_rgba(11,37,69,0.16)] sm:p-8"
            >
              {/* Header row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#FFC400] px-3 py-1 text-xs font-bold text-[#0B2545]">
                    Top pick
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85">
                    {activeScenario.topPick.savingsBadge}
                  </span>
                </div>
                <span className="font-mono-tech text-xs text-white/65">
                  {activeScenario.departure} · Estimate
                </span>
              </div>

              {/* Big Answer: Cost & Time side by side */}
              <div className="mt-5 grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {activeScenario.topPick.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-base">
                    {activeScenario.topPick.reason}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 md:justify-end">
                  <div>
                    <div className="text-xs text-white/60">Estimated cost</div>
                    <div className="font-display text-2xl font-bold text-[#FFC400]">
                      {activeScenario.topPick.costLabel}
                    </div>
                  </div>
                  <div className="h-10 w-px bg-white/15" />
                  <div>
                    <div className="text-xs text-white/60">Trip time</div>
                    <div className="font-display text-2xl font-bold text-white">
                      {activeScenario.topPick.timeLabel}
                    </div>
                  </div>
                </div>
              </div>

              {/* Signature Motion Moment: Danfo Yellow Route Line Drawing */}
              <div className="mt-6 rounded-2xl border border-white/10 bg-[#081C36] p-4">
                <div className="mb-2 flex items-center justify-between text-xs text-white/70">
                  <span className="font-semibold text-white">{activeScenario.origin}</span>
                  <span className="font-mono-tech text-[11px] text-[#FFC400]">
                    DANFO ROUTE LINE · TRAFFIC-AWARE
                  </span>
                  <span className="font-semibold text-white">{activeScenario.destination}</span>
                </div>

                <svg viewBox="0 0 400 84" className="h-16 w-full overflow-visible">
                  <path
                    d={activeScenario.topPick.pathD}
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d={activeScenario.topPick.pathD}
                    fill="none"
                    stroke="#FFC400"
                    strokeWidth="6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.05, ease: [0.22, 0.75, 0.2, 1] }}
                  />
                  <circle cx="24" cy={activeScenario.id === 'yaba-lekki' ? 58 : activeScenario.id === 'four-stops' ? 44 : 24} r="6" fill="#FFFFFF" stroke="#FFC400" strokeWidth="3" />
                  <circle cx="376" cy={activeScenario.id === 'yaba-lekki' ? 26 : activeScenario.id === 'four-stops' ? 42 : 30} r="6" fill="#FFC400" stroke="#FFFFFF" strokeWidth="3" />
                </svg>

                {/* Legs chips */}
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {activeScenario.topPick.legs.map((leg, idx) => {
                    const meta = MODE_META[leg.mode];
                    const Icon = meta.icon;
                    return (
                      <div key={leg.label} className="flex items-center gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold"
                          style={{ backgroundColor: meta.bg, color: meta.text }}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {leg.label} · {leg.duration}
                        </span>
                        {idx < activeScenario.topPick.legs.length - 1 && (
                          <ArrowRight className="h-3.5 w-3.5 text-white/40" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Two Alternatives Collapsed Side-by-Side */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {activeScenario.alternatives.map((alt) => {
                  const meta = MODE_META[alt.mode];
                  const Icon = meta.icon;
                  return (
                    <div
                      key={alt.label}
                      className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-9 w-9 items-center justify-center rounded-xl"
                          style={{ backgroundColor: meta.bg, color: meta.text }}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-white">{alt.label}</div>
                          <div className="text-xs text-white/60">{alt.reliability}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-white">{alt.costLabel}</div>
                        <div className="text-xs text-white/65">{alt.timeLabel}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action bar */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <div className="flex items-center gap-4 text-xs text-white/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#FFC400]" />
                    Traffic-weighted departure
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#1FA971]" />
                    Fares labelled as estimates
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onJumpToFleet}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0B2545] transition hover:bg-[#FFC400]"
                >
                  Compare with renting a car
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Scroll cue (ami / shanghai drop-line) */}
        <div className="mt-12 flex flex-col items-center gap-2">
          <span className="font-mono-tech text-[11px] tracking-widest text-[#5B6676]">
            SCROLL TO EXPLORE LAGOS
          </span>
          <div className="h-8 w-px overflow-hidden bg-[#E3E7ED]">
            <div className="h-full w-full bg-[#0B2545] hop-drop-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
