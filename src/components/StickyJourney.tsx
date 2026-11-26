import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bus, Car, Check, MapPin } from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'Ask in plain words',
    body: 'Type or say "Yaba to Lekki by 8am, cheapest" or list four stops for your day. Hop parses messy requests into a structured route.',
    screenTitle: 'Plain-language entry',
    screenBadge: 'AI · Mira',
    highlight: 'Yaba → Lekki by 8am · Cheapest',
    detail: '1st pick: BRT 102 + Walk · About ₦900–₦1,300 · 48 min',
  },
  {
    num: '02',
    title: 'See every trade-off side by side',
    body: 'Cost and time sit right next to each other. Danfo fares appear as honest ranges, and every estimate is clearly labelled.',
    screenTitle: 'Multi-mode rank',
    screenBadge: '4 modes',
    highlight: 'BRT ₦900–₦1,300  vs  Ride-hail ~₦4,500',
    detail: 'Saves ₦3,200 and 18 minutes during morning Third Mainland peak.',
  },
  {
    num: '03',
    title: 'Switch to a rental on 4+ stop days',
    body: 'When multiple errands make ride-hailing more expensive than a car, Hop surfaces self-drive rentals automatically.',
    screenTitle: 'Day-plan comparison',
    screenBadge: 'Saves ₦6,000',
    highlight: '4 ride-hails (~₦24,000) vs Corolla (₦18,000/day)',
    detail: 'Verified owner · Paystack deposit · Pickup 6 min away in Yaba.',
  },
];

export function StickyJourney() {
  const [activeStep, setActiveStep] = useState(0);
  const current = STEPS[activeStep];

  return (
    <section id="how" className="bg-[#F7F8FA] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <span className="font-mono-tech text-xs font-semibold text-[#5B6676]">
            HOW HOP WORKS
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-5xl">
            From guesswork to one clear decision.
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          {/* Left: Vertical Progress Rail (SheDrives pattern) */}
          <div className="relative space-y-4 border-l-2 border-[#E3E7ED] pl-6">
            {STEPS.map((step, idx) => {
              const active = idx === activeStep;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`relative w-full rounded-3xl border p-6 text-left transition-all duration-300 ${
                    active
                      ? 'border-[#0B2545] bg-white shadow-[0_16px_40px_rgba(11,37,69,0.08)]'
                      : 'border-transparent bg-transparent hover:bg-white/70'
                  }`}
                >
                  {/* Active yellow indicator dot on rail */}
                  <span
                    className={`absolute -left-[33px] top-8 h-3.5 w-3.5 rounded-full border-2 border-white transition-colors ${
                      active ? 'bg-[#FFC400] ring-4 ring-[#FFC400]/25' : 'bg-[#CBD5E1]'
                    }`}
                  />
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech text-xs font-bold text-[#C2410C]">
                      {step.num}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#0B2545]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6676]">{step.body}</p>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Phone Mockup (SheDrives pattern) */}
          <div className="lg:sticky lg:top-28">
            <motion.div
              key={current.num}
              initial={{ opacity: 0.7, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 0.75, 0.2, 1] }}
              className="mx-auto max-w-sm rounded-[2.75rem] border-[8px] border-[#0B2545] bg-white p-5 shadow-[0_32px_80px_rgba(11,37,69,0.2)]"
            >
              {/* Notch */}
              <div className="mx-auto mb-5 h-5 w-24 rounded-full bg-[#0B2545]" />

              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-bold text-[#0B2545]">hop</span>
                <span className="rounded-full bg-[#FFF4D6] px-2.5 py-1 font-mono-tech text-[11px] font-bold text-[#9A5B00]">
                  {current.screenBadge}
                </span>
              </div>

              <div className="mt-4 rounded-2xl bg-[#F7F8FA] p-4">
                <div className="text-xs font-medium text-[#5B6676]">{current.screenTitle}</div>
                <div className="mt-1 font-display text-base font-bold text-[#0B2545]">
                  {current.highlight}
                </div>
              </div>

              {/* Mini Yellow Route Map inside phone */}
              <div className="mt-4 rounded-2xl bg-[#0B2545] p-4 text-white">
                <div className="flex items-center justify-between text-xs text-white/70">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#FFC400]" />
                    Lagos Corridor
                  </span>
                  <span className="font-mono-tech text-[#FFC400]">STEP {current.num}</span>
                </div>
                <svg viewBox="0 0 260 64" className="my-3 h-12 w-full">
                  <motion.path
                    d="M 14 48 C 70 14, 130 56, 190 22 C 215 12, 235 28, 246 20"
                    fill="none"
                    stroke="#FFC400"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.85, ease: [0.22, 0.75, 0.2, 1] }}
                  />
                  <circle cx="14" cy="48" r="5" fill="#fff" />
                  <circle cx="246" cy="20" r="5" fill="#FFC400" />
                </svg>
                <p className="text-xs leading-relaxed text-white/80">{current.detail}</p>
              </div>

              {/* Bottom Mode Pills */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 rounded-xl border border-[#E3E7ED] px-3 py-2.5 text-xs font-semibold text-[#0B2545]">
                  <Bus className="h-4 w-4 text-[#FF6B35]" />
                  BRT &amp; Danfo
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-[#E3E7ED] bg-[#E6F7F5] px-3 py-2.5 text-xs font-semibold text-[#0B7F75]">
                  <Car className="h-4 w-4" />
                  Self-drive
                  <Check className="ml-auto h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
