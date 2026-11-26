import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, CheckCircle2, Shield, Star, X } from 'lucide-react';
import { RENTAL_FLEET, WHY_HOP_CARDS, type RentalCar } from '../data/hopData';

export function WhyHopAndFleet() {
  const [tripsToday, setTripsToday] = useState<number>(4);
  const [selectedCar, setSelectedCar] = useState<RentalCar | null>(null);
  const [bookingStep, setBookingStep] = useState<'details' | 'confirmed'>('details');

  const estimatedRideHail = tripsToday * 6000;
  const typicalRental = 18000;
  const savings = estimatedRideHail - typicalRental;

  const openCarModal = (car: RentalCar) => {
    setSelectedCar(car);
    setBookingStep('details');
  };

  return (
    <>
      {/* Sticky Split-Screen "Why Hop?" (Cravvingss pattern) */}
      <section id="why" className="border-t border-[#E3E7ED] bg-white py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <span className="font-mono-tech text-xs font-semibold text-[#C2410C]">
                BUILT FOR LAGOS REALITY
              </span>
              <h2 className="mt-3 font-display text-5xl leading-[1.02] font-bold tracking-tight text-[#0B2545] sm:text-6xl">
                Why{' '}
                <span className="inline-block rounded-2xl bg-[#FFC400] px-3 py-0.5 text-[#0B2545]">
                  Hop?
                </span>
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#5B6676]">
                Most journey planners assume clean bus feeds and fixed timetables. Lagos moves differently — so Hop adapts to traffic, informal fares, and multi-stop days.
              </p>
            </div>

            <div className="space-y-5">
              {WHY_HOP_CARDS.map((card, i) => (
                <motion.div
                  key={card.eyebrow}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: i * 0.05,
                    ease: [0.22, 0.75, 0.2, 1],
                  }}
                  className="rounded-3xl border border-[#E3E7ED] p-7 sm:p-8"
                  style={{ backgroundColor: card.bg }}
                >
                  <div
                    className="font-mono-tech text-xs font-bold"
                    style={{ color: card.accent }}
                  >
                    {card.eyebrow}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0B2545]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#0B2545]/80 sm:text-base">
                    {card.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Self-Drive Car Rental & Day-Savings Calculator */}
      <section id="fleet" className="border-t border-[#E3E7ED] bg-[#F7F8FA] py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F5] px-3 py-1 text-xs font-bold text-[#0B7F75]">
                <Car className="h-3.5 w-3.5" />
                Self-drive car rental · Owner &amp; partner fleets
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B2545] sm:text-5xl">
                When 4 trips cost more than a car, Hop tells you.
              </h2>
            </div>
          </div>

          {/* Interactive Day-Savings Calculator */}
          <div className="mt-10 rounded-3xl border border-[#E3E7ED] bg-[#0B2545] p-6 text-white shadow-[0_24px_60px_rgba(11,37,69,0.14)] sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="trips-slider" className="text-sm font-semibold text-white/85">
                    How many ride-hailing trips are you making today?
                  </label>
                  <span className="rounded-full bg-[#FFC400] px-3 py-1 font-mono-tech text-sm font-bold text-[#0B2545]">
                    {tripsToday} {tripsToday === 1 ? 'trip' : 'trips'}
                  </span>
                </div>
                <input
                  id="trips-slider"
                  type="range"
                  min={1}
                  max={6}
                  value={tripsToday}
                  onChange={(e) => setTripsToday(Number(e.target.value))}
                  className="mt-5 h-2.5 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[#FFC400]"
                />
                <div className="mt-2 flex justify-between font-mono-tech text-[11px] text-white/55">
                  <span>1 trip</span>
                  <span>3 trips</span>
                  <span>6 trips</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
                <div>
                  <div className="text-xs text-white/60">Ride-hailing (est.)</div>
                  <div className="mt-1 font-display text-2xl font-bold text-white">
                    ₦{estimatedRideHail.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-white/60">Self-drive rental</div>
                  <div className="mt-1 font-display text-2xl font-bold text-[#FFC400]">
                    ₦{typicalRental.toLocaleString()}/day
                  </div>
                </div>
                <div className="col-span-2 border-t border-white/10 pt-3 text-sm font-semibold">
                  {savings > 0 ? (
                    <span className="text-[#1FA971]">
                      Renting saves about ₦{savings.toLocaleString()} today (+ no surge wait).
                    </span>
                  ) : (
                    <span className="text-white/80">
                      For {tripsToday} {tripsToday === 1 ? 'trip' : 'trips'}, BRT or ride-hailing is cheaper than renting.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Curated Lagos Fleet Grid */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RENTAL_FLEET.map((car, idx) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.22, 0.75, 0.2, 1],
                }}
                className="flex flex-col justify-between rounded-3xl border border-[#E3E7ED] bg-white p-5 transition-shadow hover:shadow-[0_16px_40px_rgba(11,37,69,0.08)]"
              >
                <div>
                  <div
                    className="flex h-36 flex-col justify-between rounded-2xl p-4"
                    style={{ backgroundColor: car.accentBg }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#0B2545]">
                        {car.source}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0B2545] px-2 py-0.5 text-[11px] font-bold text-[#FFC400]">
                        <Star className="h-3 w-3 fill-[#FFC400]" />
                        {car.rating}
                      </span>
                    </div>
                    <div className="flex items-end justify-between">
                      <Car className="h-10 w-10 text-[#0B2545]/80" />
                      <span className="font-mono-tech text-[11px] font-semibold text-[#0B2545]/75">
                        {car.transmission}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="text-xs font-semibold text-[#0B7F75]">{car.tag}</div>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#0B2545]">
                      {car.name} <span className="text-sm font-normal text-[#5B6676]">({car.year})</span>
                    </h3>
                    <div className="mt-1 text-xs text-[#5B6676]">
                      {car.location} · {car.ownerName} ({car.trips} trips)
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-[#E3E7ED] pt-4">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="font-display text-xl font-bold text-[#0B2545]">
                        ₦{car.pricePerDay.toLocaleString()}
                      </span>
                      <span className="text-xs text-[#5B6676]"> / day</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openCarModal(car)}
                      className="min-h-[40px] rounded-full bg-[#FFC400] px-4 py-2 text-xs font-bold text-[#0B2545] transition hover:scale-[1.03]"
                    >
                      Book this car
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mock Paystack Test Booking Modal */}
      <AnimatePresence>
        {selectedCar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedCar(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 0.75, 0.2, 1] }}
              className="w-full max-w-md rounded-3xl border border-[#E3E7ED] bg-white p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-xs font-bold text-[#0B7F75]">
                  PAYSTACK TEST CHECKOUT
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCar(null)}
                  className="rounded-full p-1.5 text-[#5B6676] hover:bg-[#F7F8FA]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {bookingStep === 'details' ? (
                <>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0B2545]">
                    {selectedCar.name} ({selectedCar.year})
                  </h3>
                  <p className="mt-1 text-sm text-[#5B6676]">
                    {selectedCar.source} · {selectedCar.ownerName} · {selectedCar.location}
                  </p>

                  <div className="mt-5 space-y-3 rounded-2xl bg-[#F7F8FA] p-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#5B6676]">1-day self-drive rate</span>
                      <span className="font-bold text-[#0B2545]">
                        ₦{selectedCar.pricePerDay.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#5B6676]">Refundable security deposit</span>
                      <span className="font-bold text-[#0B2545]">
                        ₦{selectedCar.deposit.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 border-t border-[#E3E7ED] pt-3 text-xs text-[#0F7A52]">
                      <Shield className="h-4 w-4 shrink-0" />
                      Driver’s licence &amp; ID verified before pickup photos.
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBookingStep('confirmed')}
                    className="mt-5 min-h-[48px] w-full rounded-2xl bg-[#FFC400] px-5 text-sm font-bold text-[#0B2545] transition hover:brightness-95"
                  >
                    Pay deposit (₦{selectedCar.deposit.toLocaleString()})
                  </button>
                </>
              ) : (
                <div className="py-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#1FA971]" />
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#0B2545]">
                    Booking request sent
                  </h3>
                  <p className="mt-2 text-sm text-[#5B6676]">
                    {selectedCar.ownerName} has been notified. Pickup is ready in {selectedCar.location}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedCar(null)}
                    className="mt-6 min-h-[44px] rounded-full bg-[#0B2545] px-6 text-xs font-bold text-white"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
