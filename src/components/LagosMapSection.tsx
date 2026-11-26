import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, Radio } from 'lucide-react';
import { LAGOS_HUBS, type LagosHub } from '../data/hopData';

const DOTS = Array.from({ length: 140 }, (_, i) => i);

export function LagosMapSection() {
  const [selectedHub, setSelectedHub] = useState<LagosHub>(LAGOS_HUBS[2]); // Yaba default
  const [reports, setReports] = useState<string[]>([
    '3rd Mainland southbound clearing · 3m ago',
    'BRT 102 boarding at Fadeyi · 5m ago',
    'Ghost bus flagged at CMS · 6m ago',
  ]);
  const [clock, setClock] = useState({ hh: '17', mm: '45' });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const lagos = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Lagos' }));
      setClock({
        hh: String(lagos.getHours()).padStart(2, '0'),
        mm: String(lagos.getMinutes()).padStart(2, '0'),
      });
    };
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);

  const addQuickReport = (tag: string) => {
    setReports((prev) => [`${tag} at ${selectedHub.name} · just now`, ...prev.slice(0, 3)]);
  };

  return (
    <section id="corridors" className="border-y border-[#E3E7ED] bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          {/* Left: Dotted Lagos Corridor Map (SheDrives + Shanghai telemetry) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 0.75, 0.2, 1] }}
            className="relative overflow-hidden rounded-3xl border border-[#E3E7ED] bg-[#F7F8FA] p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="font-mono-tech text-[11px] font-semibold text-[#5B6676]">
                  CORRIDOR TELEMETRY · LAGOS
                </div>
                <div className="font-display text-lg font-bold text-[#0B2545]">
                  Tap a hub to inspect corridor conditions
                </div>
              </div>
              <div className="rounded-full border border-[#E3E7ED] bg-white px-3 py-1 font-mono-tech text-xs font-semibold text-[#0B2545]">
                {clock.hh}
                <span className="hop-colon">:</span>
                {clock.mm} WAT
              </div>
            </div>

            {/* Dot Matrix Canvas + Yellow Route Line + Pulsing Hubs */}
            <div className="relative h-72 w-full overflow-hidden rounded-2xl border border-[#E3E7ED] bg-white p-4">
              <div className="grid h-full w-full grid-cols-14 gap-3 opacity-35">
                {DOTS.map((d) => (
                  <span key={d} className="h-1.5 w-1.5 rounded-full bg-[#5B6676]/40" />
                ))}
              </div>

              {/* Danfo Yellow Corridor Spine SVG */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path
                  d="M 34 22 L 28 44 L 47 48 L 52 72 L 68 78 L 84 74"
                  fill="none"
                  stroke="#FFC400"
                  strokeWidth="1.4"
                  strokeDasharray="3 2"
                />
              </svg>

              {/* Interactive Hub Pins */}
              {LAGOS_HUBS.map((hub) => {
                const isSelected = hub.id === selectedHub.id;
                const dotColor =
                  hub.status === 'clear'
                    ? '#1FA971'
                    : hub.status === 'busy'
                      ? '#F59E0B'
                      : '#E5484D';
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setSelectedHub(hub)}
                    style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none`}
                  >
                    <span
                      className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-white shadow-md transition-transform group-hover:scale-125"
                      style={{ backgroundColor: dotColor, color: dotColor }}
                    >
                      {isSelected && <span className="hop-ping absolute inset-0 rounded-full" />}
                    </span>
                    <span
                      className={`mt-1 block whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold shadow-sm transition ${
                        isSelected
                          ? 'bg-[#0B2545] text-[#FFC400]'
                          : 'bg-white/95 text-[#0B2545] group-hover:bg-[#0B2545] group-hover:text-white'
                      }`}
                    >
                      {hub.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Hub Status Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E3E7ED] bg-white px-4 py-3">
              <div>
                <div className="text-xs font-medium text-[#5B6676]">{selectedHub.corridor}</div>
                <div className="text-sm font-bold text-[#0B2545]">
                  {selectedHub.name}: {selectedHub.report}
                </div>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                  selectedHub.status === 'clear'
                    ? 'bg-[#ECFDF5] text-[#0F7A52]'
                    : selectedHub.status === 'busy'
                      ? 'bg-[#FFF4D6] text-[#9A5B00]'
                      : 'bg-[#FEE2E2] text-[#C62F36]'
                }`}
              >
                {selectedHub.status === 'clear'
                  ? 'Moving'
                  : selectedHub.status === 'busy'
                    ? 'Moderate delay'
                    : 'Ghost bus alert'}
              </span>
            </div>
          </motion.div>

          {/* Right: Community Reports + One-Tap Flagging */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 0.75, 0.2, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFEFE8] px-3 py-1 text-xs font-bold text-[#C2410C]">
              <Radio className="h-3.5 w-3.5" />
              Community-powered accuracy
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-4xl">
              Static schedules lie. Lagos commuters don’t.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5B6676]">
              Existing journey planners break when buses never show up or danfo routes shift at rush hour. Hop combines Google Maps live traffic with one-tap commuter reports.
            </p>

            {/* One-tap interactive report buttons */}
            <div className="mt-6">
              <div className="mb-2 text-xs font-semibold text-[#5B6676]">
                Test a one-tap report for <span className="text-[#0B2545]">{selectedHub.name}</span>:
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => addQuickReport('Traffic build-up')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E3E7ED] bg-[#FFF4D6] px-4 py-1.5 text-xs font-bold text-[#9A5B00] transition hover:scale-[1.03]"
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Flag traffic
                </button>
                <button
                  type="button"
                  onClick={() => addQuickReport('Ghost bus')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E3E7ED] bg-[#FEE2E2] px-4 py-1.5 text-xs font-bold text-[#C62F36] transition hover:scale-[1.03]"
                >
                  Ghost bus
                </button>
                <button
                  type="button"
                  onClick={() => addQuickReport('Corridor clear')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#E3E7ED] bg-[#ECFDF5] px-4 py-1.5 text-xs font-bold text-[#0F7A52] transition hover:scale-[1.03]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Route clear
                </button>
              </div>
            </div>

            {/* Live Feed */}
            <div className="mt-6 space-y-2.5">
              {reports.map((rep, idx) => (
                <div
                  key={`${rep}-${idx}`}
                  className="flex items-center justify-between rounded-2xl border border-[#E3E7ED] bg-[#F7F8FA] px-4 py-3 text-sm font-medium text-[#0B2545]"
                >
                  <span>{rep}</span>
                  <span className="font-mono-tech text-[11px] text-[#5B6676]">REPORT</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
