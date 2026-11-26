export type TravelMode = 'brt' | 'danfo' | 'ride' | 'rental' | 'walk';

export interface RouteAlternative {
  mode: TravelMode;
  label: string;
  costLabel: string;
  timeLabel: string;
  reliability: string;
}

export interface RouteScenario {
  id: string;
  chipLabel: string;
  query: string;
  origin: string;
  destination: string;
  departure: string;
  topPick: {
    mode: TravelMode;
    title: string;
    costLabel: string;
    timeLabel: string;
    savingsBadge: string;
    reason: string;
    legs: { label: string; mode: TravelMode; duration: string }[];
    pathD: string;
  };
  alternatives: RouteAlternative[];
}

export const ROUTE_SCENARIOS: RouteScenario[] = [
  {
    id: 'yaba-lekki',
    chipLabel: 'Yaba → Lekki (8am)',
    query: 'Yaba to Lekki by 8am, cheapest',
    origin: 'Yaba',
    destination: 'Lekki Phase 1',
    departure: '08:00 WAT',
    topPick: {
      mode: 'brt',
      title: 'BRT to CMS, then Lekki shuttle + 5 min walk',
      costLabel: 'About ₦900 – ₦1,300',
      timeLabel: '48 min',
      savingsBadge: 'Saves ₦3,200 & 18 min vs ride-hailing',
      reason:
        'Third Mainland southbound is heavy at 8am. Dedicated BRT lanes clear Fadeyi to CMS cleanly before crossing.',
      legs: [
        { label: 'Yaba BRT Stop', mode: 'walk', duration: '4m' },
        { label: 'BRT 102 → CMS', mode: 'brt', duration: '24m' },
        { label: 'Lekki Shuttle', mode: 'danfo', duration: '15m' },
        { label: 'Admiralty Way', mode: 'walk', duration: '5m' },
      ],
      pathD: 'M 24 58 C 90 18, 160 72, 230 34 C 280 12, 330 48, 376 26',
    },
    alternatives: [
      {
        mode: 'danfo',
        label: 'Danfo via Obalende',
        costLabel: 'About ₦700 – ₦1,100',
        timeLabel: '56 min',
        reliability: 'Moderate · cash only',
      },
      {
        mode: 'ride',
        label: 'Ride-hailing (est.)',
        costLabel: 'About ₦4,500',
        timeLabel: '66 min',
        reliability: 'Peak surge active',
      },
    ],
  },
  {
    id: 'four-stops',
    chipLabel: '4 stops across VI & Lekki',
    query: 'Ikeja → Yaba → VI → Lekki → Ikeja today',
    origin: 'Ikeja',
    destination: '4-stop day loop',
    departure: 'All day (09:00 – 19:00)',
    topPick: {
      mode: 'rental',
      title: 'Self-drive day rental (Toyota Corolla · Verified)',
      costLabel: '₦18,000 / day + fuel',
      timeLabel: 'Full day',
      savingsBadge: 'Saves ~₦6,000 vs 4 ride-hailing trips',
      reason:
        'Four separate ride-hailing legs today estimate at ₦24,000 with surge risk. Renting one car keeps your schedule under your control.',
      legs: [
        { label: 'Pickup Ikeja GRA', mode: 'rental', duration: '09:00' },
        { label: 'Yaba & VI', mode: 'rental', duration: '2 stops' },
        { label: 'Lekki Phase 1', mode: 'rental', duration: '15:30' },
        { label: 'Return Ikeja', mode: 'rental', duration: '19:00' },
      ],
      pathD: 'M 24 44 C 100 10, 170 76, 240 28 C 295 8, 335 64, 376 42',
    },
    alternatives: [
      {
        mode: 'ride',
        label: '4× Ride-hailing trips (est.)',
        costLabel: 'About ₦24,000',
        timeLabel: 'Surge risk',
        reliability: 'Wait time between stops',
      },
      {
        mode: 'brt',
        label: 'BRT + Danfo mix',
        costLabel: 'About ₦3,400 – ₦4,800',
        timeLabel: '3h 40m total',
        reliability: '4 transfers',
      },
    ],
  },
  {
    id: 'ikeja-marina',
    chipLabel: 'Ikeja → Marina (fastest)',
    query: 'Ikeja to Marina now, fastest',
    origin: 'Ikeja Along',
    destination: 'CMS / Marina',
    departure: 'Now (Live traffic)',
    topPick: {
      mode: 'brt',
      title: 'BRT Express from Ikeja Along to CMS',
      costLabel: 'About ₦650 – ₦850',
      timeLabel: '39 min',
      savingsBadge: 'Saves ₦4,100 & 22 min vs road traffic',
      reason:
        'Ikorodu Road has a stalled truck near Palmgrove. BRT corridor bypasses the bottleneck completely.',
      legs: [
        { label: 'Ikeja Along Terminal', mode: 'walk', duration: '3m' },
        { label: 'BRT Express → CMS', mode: 'brt', duration: '33m' },
        { label: 'Marina Walk', mode: 'walk', duration: '3m' },
      ],
      pathD: 'M 24 24 C 110 66, 200 18, 285 52 C 325 68, 355 34, 376 30',
    },
    alternatives: [
      {
        mode: 'ride',
        label: 'Ride-hailing (est.)',
        costLabel: 'About ₦4,900',
        timeLabel: '61 min',
        reliability: 'Palmgrove slowdown',
      },
      {
        mode: 'danfo',
        label: 'Danfo via Ojota',
        costLabel: 'About ₦500 – ₦800',
        timeLabel: '58 min',
        reliability: 'Moderate · 1 transfer',
      },
    ],
  },
];

export interface LagosHub {
  id: string;
  name: string;
  x: number;
  y: number;
  status: 'clear' | 'busy' | 'alert';
  report: string;
  corridor: string;
}

export const LAGOS_HUBS: LagosHub[] = [
  {
    id: 'ikeja',
    name: 'Ikeja',
    x: 34,
    y: 22,
    status: 'clear',
    report: 'BRT Express boarding · 4m wait',
    corridor: 'Ikorodu Rd North',
  },
  {
    id: 'oshodi',
    name: 'Oshodi',
    x: 28,
    y: 44,
    status: 'busy',
    report: 'Terminal 2 busy · Danfo ₦400–₦600',
    corridor: 'Apapa–Oshodi',
  },
  {
    id: 'yaba',
    name: 'Yaba',
    x: 47,
    y: 48,
    status: 'clear',
    report: '3rd Mainland clear · 14m to Island',
    corridor: 'Mainland Hub',
  },
  {
    id: 'cms',
    name: 'CMS / Marina',
    x: 52,
    y: 72,
    status: 'alert',
    report: 'Ghost bus flagged 6m ago · use BRT 102',
    corridor: 'Island Terminal',
  },
  {
    id: 'vi',
    name: 'Victoria Island',
    x: 68,
    y: 78,
    status: 'clear',
    report: 'Ozumba Mbadiwe moving smoothly',
    corridor: 'VI Loop',
  },
  {
    id: 'lekki',
    name: 'Lekki Phase 1',
    x: 84,
    y: 74,
    status: 'busy',
    report: 'Admiralty toll slow · +9 min',
    corridor: 'Lekki–Epe',
  },
];

export interface RentalCar {
  id: string;
  name: string;
  year: number;
  source: 'Owner-listed' | 'Partner fleet';
  ownerName: string;
  rating: string;
  trips: number;
  location: string;
  pricePerDay: number;
  deposit: number;
  transmission: string;
  seats: number;
  tag: string;
  accentBg: string;
}

export const RENTAL_FLEET: RentalCar[] = [
  {
    id: 'corolla-2019',
    name: 'Toyota Corolla LE',
    year: 2019,
    source: 'Owner-listed',
    ownerName: 'Tunde A.',
    rating: '4.9',
    trips: 42,
    location: 'Yaba · 6 min away',
    pricePerDay: 18000,
    deposit: 25000,
    transmission: 'Auto · AC',
    seats: 5,
    tag: 'Best for 4+ trip days',
    accentBg: '#E6F7F5',
  },
  {
    id: 'civic-2020',
    name: 'Honda Civic Touring',
    year: 2020,
    source: 'Partner fleet',
    ownerName: 'MetroDrive NG',
    rating: '4.8',
    trips: 118,
    location: 'Victoria Island',
    pricePerDay: 24000,
    deposit: 30000,
    transmission: 'Auto · CarPlay',
    seats: 5,
    tag: 'Instant confirm',
    accentBg: '#EEF2FF',
  },
  {
    id: 'rio-2021',
    name: 'Kia Rio Hatchback',
    year: 2021,
    source: 'Owner-listed',
    ownerName: 'Amaka O.',
    rating: '5.0',
    trips: 27,
    location: 'Ikeja GRA',
    pricePerDay: 16500,
    deposit: 20000,
    transmission: 'Auto · Eco',
    seats: 5,
    tag: 'Fuel saver',
    accentBg: '#FFF4D6',
  },
  {
    id: 'rx350-2018',
    name: 'Lexus RX 350',
    year: 2018,
    source: 'Partner fleet',
    ownerName: 'Island Fleet',
    rating: '4.9',
    trips: 64,
    location: 'Lekki Phase 1',
    pricePerDay: 42000,
    deposit: 50000,
    transmission: 'Auto · AWD',
    seats: 5,
    tag: 'Group & luggage',
    accentBg: '#F1F5F9',
  },
];

export const WHY_HOP_CARDS = [
  {
    eyebrow: '01 · Time-of-day aware',
    title: '7am advice is not 2pm advice.',
    body: 'Hop pairs live Google Maps traffic with historical Lagos rush-hour patterns so you never get routed into a known gridlock.',
    bg: '#FFF4D6',
    accent: '#9A5B00',
  },
  {
    eyebrow: '02 · Honest informal fares',
    title: 'Danfo prices shown as real ranges.',
    body: 'Unscheduled buses do not have fixed tickets. Hop shows realistic ranges like ₦300 to ₦600 and labels every estimate clearly.',
    bg: '#FFEFE8',
    accent: '#C2410C',
  },
  {
    eyebrow: '03 · Nearest BRT locator',
    title: 'Stop guessing which terminal serves your route.',
    body: 'Find the closest BRT stop in PostGIS, see every route that passes through it, and walk straight to the right bay.',
    bg: '#EEF2FF',
    accent: '#3B55D9',
  },
  {
    eyebrow: '04 · Community reports',
    title: 'One tap flags a ghost bus or roadblock.',
    body: 'Commuters report delays, closures, and phantom arrivals in real time — updating recommendations for everyone on that corridor.',
    bg: '#E6F7F5',
    accent: '#0B7F75',
  },
  {
    eyebrow: '05 · Group bill splitter',
    title: 'Share a car, split the fare in-app.',
    body: 'Travelling with friends to VI or Lekki? Split a self-drive rental or shared ride directly so nobody chases transfers.',
    bg: '#ECFDF5',
    accent: '#0F7A52',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How is Hop different from Google Maps or existing transit apps?',
    a: 'Existing apps either lack informal danfo fare ranges or treat car rental as a completely separate world. Hop compares walking, BRT, danfo, ride-hailing, and self-drive rentals in one ranking — and explains the trade-off in plain English.',
  },
  {
    q: 'Why does Hop show a price range for buses and danfo?',
    a: 'Lagos bus fares shift with fuel, time of day, and demand. Rather than inventing a fake exact number, Hop displays a transparent range (e.g. About ₦300 to ₦600) and labels estimates honestly.',
  },
  {
    q: 'How does the self-drive car rental verification work?',
    a: 'Hop launches self-drive only. Renters upload a valid ID and driver’s licence before approval, pay a refundable deposit via Paystack, and both sides log pickup and return condition photos.',
  },
  {
    q: 'Can I list my own car on Hop?',
    a: 'Yes. Hop combines individual car owners with verified partner rental fleets so commuters have availability from day one while owners earn from idle cars.',
  },
];
