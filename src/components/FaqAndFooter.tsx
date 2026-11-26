import { useState } from 'react';
import { ChevronDown, ArrowUp } from 'lucide-react';
import { FAQ_ITEMS } from '../data/hopData';

const CORRIDORS = [
  'YABA',
  'LEKKI PHASE 1',
  'VICTORIA ISLAND',
  'IKEJA GRA',
  'CMS / MARINA',
  'OSHODI',
  'SURULERE',
  'IKOYI',
];

export function FaqAndFooter() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* FAQ Section */}
      <section id="faq" className="border-t border-[#E3E7ED] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <span className="font-mono-tech text-xs font-semibold text-[#5B6676]">FAQ</span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl">
                Questions commuters ask first.
              </h2>
            </div>

            <div className="divide-y divide-[#E3E7ED] border-y border-[#E3E7ED]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left font-display text-lg font-semibold text-[#0B2545]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#5B6676] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 pr-6 text-sm leading-relaxed text-[#5B6676]">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Continuous Corridor Marquee (WACKOWRLD / Mustakheem pattern) */}
      <div className="overflow-hidden border-t border-[#E3E7ED] bg-[#FFC400] py-3.5 text-[#0B2545]">
        <div className="hop-marquee font-display text-sm font-bold tracking-wider">
          {[...CORRIDORS, ...CORRIDORS].map((place, i) => (
            <span key={`${place}-${i}`} className="mx-5 inline-flex items-center gap-5">
              <span>{place}</span>
              <span className="h-2 w-2 rounded-full bg-[#0B2545]" />
            </span>
          ))}
        </div>
      </div>

      {/* Navy Footer with Oversized Cropped Watermark (SheDrives + WACKOWRLD pattern) */}
      <footer className="relative overflow-hidden bg-[#0B2545] pt-16 text-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-12 md:flex-row md:items-end">
            <div>
              <span className="font-mono-tech text-xs text-[#FFC400]">
                EVERY TRIP, ONE ANSWER
              </span>
              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Stop guessing Lagos traffic.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#planner"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#FFC400] px-6 py-2.5 text-sm font-bold text-[#0B2545] transition hover:brightness-95"
              >
                Try the planner
              </a>
              <a
                href="#top"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Back to top
                <ArrowUp className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-white/60">
            <span>© 2026 Hop · Lagos Smart Commute &amp; Self-Drive Rental (Mock Prototype)</span>
            <span>Estimates labelled clearly · Paystack test mode</span>
          </div>
        </div>

        {/* Oversized Cropped Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-6 select-none overflow-hidden text-center font-display text-[28vw] leading-[0.76] font-extrabold tracking-[-0.06em] text-white/[0.06]"
        >
          hop
        </div>
      </footer>
    </>
  );
}
