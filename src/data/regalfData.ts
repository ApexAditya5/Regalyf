import type {
  ExperiencePillar,
  FounderProfile,
  HouseDetail,
  JourneyMilestone,
  MembershipTier,
  ReviewEntry,
  SessionEvent,
} from '../types';

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDWsj3pmX8dtPJKH8Qsm7oC4vRL4MGrch84mUYHJzJMEKe11y6lqC2RC3mfqMS20aX_XgVBOnalPrWvEqq2js0De0pqH9Rx8xJTB54o_DidUVoQ5k-IZL4PCw9R4xLfaXP6_cqMFr6Wj7q0RpCk4eRxkBlsN_1R24-aEA5eKtY8-OpkvuA0OYx-K91cvoucJ-_ZCAyUh0jiNdpEp3LWp6_UG2HJ7wiAK3NYD8RCxcdWBqIlum50L0llV-Fk';

export const ABOUT_LIBRARY_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCnanBP2FiFgwhRQNmmE9krlm1Kq64DnjSG7d1QlpjZM62_qFn4qmZxbXNVSxAySjTdxI7UreXPARM2TWu9-I4gddCDp67PQQ-hXtluYp0UpzuqolLbnVLBdMQYTRAnefKud05CwI3n2460-jCfl3O04lozFhp8OtdhMmCUFbcyFeDAN4Q9TEmeIVdp13PE6fjQoAijxJJ4qTC_KZnAFqmaGdxiC__97ocP5fq3Y9qZuYh6fbW9lkEegDLjQR9P';

export const HOUSE_IMAGES = {
  London: '/src/assets/images/house_london_1797818441610.jpg',
  'New York': '/src/assets/images/house_newyork_1797818440311.jpg',
  Singapore: '/src/assets/images/house_singapore_1797818440185.jpg',
} as const;

export const EXPERIENCE_PILLARS: ExperiencePillar[] = [
  {
    number: '01',
    icon: 'co_present',
    title: 'Learn Directly From Founders',
    description:
      'Candid working sessions with operators actively scaling companies—covering pricing, distribution, hiring, and capital allocation.',
  },
  {
    number: '02',
    icon: 'architecture',
    title: 'Work on Real Business Projects',
    description:
      'Move beyond theory by contributing to live commercial sprints, product launches, and market-entry initiatives.',
  },
  {
    number: '03',
    icon: 'trending_up',
    title: 'Develop Entrepreneurial Skills',
    description:
      'Sharpen strategic judgment, financial literacy, and executive communication through structured peer critique.',
  },
  {
    number: '04',
    icon: 'groups',
    title: 'Meet Ambitious Individuals',
    description:
      'Surround yourself with high-agency builders, engineers, and operators who hold the same standards you do.',
  },
  {
    number: '05',
    icon: 'handshake',
    title: 'Find Potential Business Partners',
    description:
      "Use The Founders' Match to discover vetted technical, commercial, and operational co-founders aligned with your thesis.",
  },
  {
    number: '06',
    icon: 'workspace_premium',
    title: 'Build Meaningful Relationships',
    description:
      'Forge durable professional alliances built on shared execution rather than transactional networking.',
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'queue',
    eyebrow: '01 · Consideration Queue',
    title: 'Founder Queue Registration',
    priceMonthly: '$250',
    priceAnnual: '$250',
    priceUnit: '/ one-time application',
    summary:
      'Secures your formal review and numbered position in the queue to visit, learn, and work alongside REGALF founders.',
    features: [
      'Official queue number & live status tracking',
      'Committee review of your entrepreneurial background',
      'Priority invitation when cohort seats open',
    ],
    ctaLabel: 'Enter the Queue',
    targetRoute: 'join',
    variant: 'light',
  },
  {
    id: 'founders-match',
    eyebrow: '02 · Co-Founder Network',
    badge: 'Most Popular',
    title: "Founders' Match Premium",
    priceMonthly: '$149',
    priceAnnual: '$119',
    priceUnit: '/ month',
    summary:
      "Full access to The Founders' Match ecosystem to inspect complete dossiers and initiate direct co-founder conversations.",
    features: [
      'Complete, unredacted founder profiles & portfolios',
      'Direct contact options & connection requests',
      'Express formal interest in prospective partners',
    ],
    ctaLabel: "Unlock Founders' Match",
    targetRoute: 'founders-match',
    variant: 'navy',
  },
  {
    id: 'exclusive',
    eyebrow: '03 · Private Patronage',
    title: 'Exclusive Opportunities',
    priceMonthly: 'By Invitation',
    priceAnnual: 'By Invitation',
    priceUnit: '/ annual patronage',
    summary:
      'For selected members invited into closed-door founder residencies, venture studio sprints, and private summits.',
    features: [
      'In-person working sessions with REGALF founders',
      'Direct participation in live venture builds',
      'Private dinners & cross-border founder salons',
    ],
    ctaLabel: 'Apply for Consideration',
    targetRoute: 'join',
    variant: 'outlined',
  },
];

export const PRIVATE_HOUSES: HouseDetail[] = [
  {
    city: 'London',
    neighborhood: 'Mayfair',
    address: '14 Mount Row, Mayfair, London W1K 3RN',
    image: HOUSE_IMAGES.London,
    alt: 'REGALF London private founders library in Mayfair with navy paneling and walnut tables',
    description:
      'Our founding house occupies three Georgian floors designed for quiet research, late-afternoon underwriting reviews, and small-table founder critiques.',
    rooms: ['The Walnut Reading Room', 'Mount Row Boardroom', 'Founders Study'],
    hours: 'Mon–Sat · 07:30–22:00 GMT',
  },
  {
    city: 'New York',
    neighborhood: 'SoHo',
    address: '82 Mercer Street, Floor 4, New York, NY 10012',
    image: HOUSE_IMAGES['New York'],
    alt: 'REGALF New York strategy studio in SoHo with cast iron columns and walnut conference table',
    description:
      'A cast-iron working loft built for product sprints, partner diligence sessions, and transatlantic operator dinners.',
    rooms: ['Mercer Strategy Loft', 'The Drafting Table', 'Partner Salon'],
    hours: 'Mon–Sat · 08:00–22:00 EST',
  },
  {
    city: 'Singapore',
    neighborhood: 'Club Street',
    address: '49 Club Street, Chinatown, Singapore 069426',
    image: HOUSE_IMAGES.Singapore,
    alt: 'REGALF Singapore lounge inside a restored heritage shophouse opening onto a quiet courtyard',
    description:
      'Set inside a restored heritage shophouse overlooking a shaded courtyard—serving founders scaling industrial, trade, and fintech businesses across Asia-Pacific.',
    rooms: ['Courtyard Lounge', 'Shophouse Briefing Room', 'Archive Desk'],
    hours: 'Mon–Sat · 08:00–21:30 SGT',
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    year: '2021',
    phase: 'Chapter I',
    title: 'Twelve Founders Around One Table',
    city: 'London',
    body: 'REGALF began without a deck, slogan, or open application. Twelve practicing founders met fortnightly in Mayfair to interrogate live pricing models, audit hiring mistakes, and hold one another accountable for execution.',
  },
  {
    year: '2022',
    phase: 'Chapter II',
    title: 'The Applied Venture Studio',
    city: 'London & New York',
    body: 'Cohort 01 formalized the working model: members were paired directly with operating companies on six-week commercial sprints before pitching or launching ventures of their own.',
  },
  {
    year: '2024',
    phase: 'Chapter III',
    title: "The Founders' Match Charter",
    city: 'London · New York · Singapore',
    body: 'Recognizing that enduring companies rarely begin alone, we codified a vetted co-founder dossier system grounded in real shipping history rather than pitch-deck optimism.',
  },
  {
    year: '2026',
    phase: 'Chapter IV',
    title: 'Cohort 04 & Three Permanent Houses',
    city: 'Global Fellowship',
    body: 'Today REGALF operates permanent private houses across three capitals with disciplined cohort caps—ensuring every member sits close enough to the table to be known by their work.',
  },
];

export const FOUNDER_PROFILES: FounderProfile[] = [
  {
    id: 'f-01',
    name: 'Alistair Brennan',
    initials: 'AB',
    role: 'Former VP Engineering · Distributed Systems',
    discipline: 'Technical',
    city: 'London',
    cohort: 'Cohort 02',
    stage: 'Seed Build',
    ventureName: 'Kestrel Clearing',
    thesis:
      'Building programmable treasury reconciliation infrastructure for mid-market European importers handling multi-currency supplier invoices.',
    trackRecord:
      'Led a 28-engineer settlement platform team from Series A to €14B annual volume processed.',
    seeking: 'Commercial co-founder with mid-market CFO or corporate banking distribution.',
    availability: 'Full-time · London or hybrid EU',
    email: 'a.brennan@regalf-member.org',
    handle: '@alistairbrennan',
  },
  {
    id: 'f-02',
    name: 'Nadia Al-Mansoor',
    initials: 'NA',
    role: 'Commercial Director · B2B Logistics',
    discipline: 'Commercial',
    city: 'Singapore',
    cohort: 'Cohort 03',
    stage: 'Idea & Thesis',
    ventureName: 'Harborline Freight',
    thesis:
      'Direct customs-compliance and container demurrage software tailored to regional cold-chain exporters between Southeast Asia and the Gulf.',
    trackRecord:
      'Grew enterprise logistics accounts from $1.8M to $19M ARR across six ports over four years.',
    seeking: 'Technical co-founder experienced in workflow automation and document extraction.',
    availability: 'Full-time · Singapore',
    email: 'n.almansoor@regalf-member.org',
    handle: '@nadia-almansoor',
  },
  {
    id: 'f-03',
    name: 'Tomasz Kowalczyk',
    initials: 'TK',
    role: 'Principal Product Designer · Industrial SaaS',
    discipline: 'Product',
    city: 'New York',
    cohort: 'Cohort 01',
    stage: 'Scaling',
    ventureName: 'Northbridge QA',
    thesis:
      'Shop-floor inspection tooling replacing paper traveler binders in aerospace and medical-device contract manufacturing.',
    trackRecord:
      'Founding designer on an industrial CAD tool acquired in 2023; shipped to 420 factory sites.',
    seeking: 'Operations partner or second co-founder to lead enterprise onboarding and QA partnerships.',
    availability: 'Full-time · New York',
    email: 't.kowalczyk@regalf-member.org',
    handle: '@tkowalczyk',
  },
  {
    id: 'f-04',
    name: 'Mei-Ling Tan',
    initials: 'MT',
    role: 'Chief Operating Officer · Climate Hardware',
    discipline: 'Operations',
    city: 'Singapore',
    cohort: 'Cohort 02',
    stage: 'Seed Build',
    ventureName: 'Solstice Cold Storage',
    thesis:
      'Modular phase-change thermal batteries cutting diesel generator use for urban grocery distribution hubs across tropical climates.',
    trackRecord:
      'Built supply chain and assembly operations for two commercial hardware lines across Malaysia and Vietnam.',
    seeking: 'Capital & commercial co-founder to structure asset-backed leasing for fleet customers.',
    availability: 'Full-time · Singapore',
    email: 'm.tan@regalf-member.org',
    handle: '@meilingtan',
  },
  {
    id: 'f-05',
    name: 'Henrik Solberg',
    initials: 'HS',
    role: 'Staff Machine Learning Engineer',
    discipline: 'Technical',
    city: 'London',
    cohort: 'Cohort 03',
    stage: 'Idea & Thesis',
    ventureName: 'Vellum Underwriting',
    thesis:
      'Auditable claims triage and specialty risk memo generation built directly around Lloyd’s syndicate binder rules.',
    trackRecord:
      'Shipped production document intelligence models processing 1.2M legal contracts annually.',
    seeking: 'Insurance domain co-founder with specialty underwriting or broker network.',
    availability: 'Full-time · London',
    email: 'h.solberg@regalf-member.org',
    handle: '@henriksolberg',
  },
  {
    id: 'f-06',
    name: 'Camille Deschamps',
    initials: 'CD',
    role: 'Former Partner · Growth Equity',
    discipline: 'Capital',
    city: 'New York',
    cohort: 'Cohort 02',
    stage: 'Scaling',
    ventureName: 'Alder Healthcare Roll-Up',
    thesis:
      'Acquiring and modernizing independent diagnostic imaging clinics across the US Northeast with unified scheduling software.',
    trackRecord:
      'Closed $180M across seven healthcare services transactions with hands-on post-merger integration.',
    seeking: 'Technical product co-founder to lead internal clinical operations tooling.',
    availability: 'Full-time · New York',
    email: 'c.deschamps@regalf-member.org',
    handle: '@camilledeschamps',
  },
];

export const INITIAL_REVIEWS: ReviewEntry[] = [
  {
    id: 'r-01',
    author: 'Priya Subramanian',
    role: 'Co-Founder & CEO',
    company: 'Veridian Compliance',
    city: 'London',
    cohort: 'Cohort 01',
    outcome: 'Co-Founder Matched',
    before: 'Spent nine months taking lukewarm coffee meetings trying to find a technical partner.',
    change:
      "Through The Founders' Match, I worked alongside my eventual co-founder on a real regulatory sprint inside the Mayfair house before committing equity.",
    quote:
      'REGALF replaces performative networking with proof of work. You learn how someone thinks under deadline long before you incorporate together.',
  },
  {
    id: 'r-02',
    author: 'Daniel Okonkwo',
    role: 'Managing Director',
    company: 'Bramwell Supply',
    city: 'New York',
    cohort: 'Cohort 02',
    outcome: 'Venture Launched',
    before: 'Had strong domain insight in industrial distribution but zero structured feedback loop.',
    change:
      'Our pricing model was dismantled and rebuilt across three Tuesday walnut-table critiques—turning an early pilot into our first four annual contracts within five months.',
    quote:
      'Every conversation is grounded in operating numbers. No applause lines, no vanity metrics—just disciplined founders making each other sharper.',
  },
  {
    id: 'r-03',
    author: 'Kenji Watanabe',
    role: 'Co-Founder & CTO',
    company: 'Meridian Freight Systems',
    city: 'Singapore',
    cohort: 'Cohort 02',
    outcome: 'Strategy & Growth',
    before: 'Struggled to translate deep technical capability into enterprise buyer urgency.',
    change:
      'Working directly alongside two commercial operators from the Club Street house compressed our sales cycle from six months down to seven weeks.',
    quote:
      'The house feels calm, serious, and focused. Two hours inside REGALF routinely saves us two months of avoidable mistakes.',
  },
  {
    id: 'r-04',
    author: 'Claire Beaumont',
    role: 'Founder',
    company: 'Sable Studio Analytics',
    city: 'London',
    cohort: 'Cohort 03',
    outcome: 'Venture Launched',
    before: 'Transitioning from consulting into building a recurring software business.',
    change:
      'Participated in a Cohort 03 commercial sprint that validated our first paid design partners before we raised outside capital.',
    quote:
      'Most communities celebrate announcements. REGALF celebrates what holds up under scrutiny a year later.',
  },
  {
    id: 'r-05',
    author: 'Gabriel Morales',
    role: 'Co-Founder & COO',
    company: 'Harborstone Energy',
    city: 'New York',
    cohort: 'Cohort 01',
    outcome: 'Co-Founder Matched',
    before: 'Looking for a fellow operator who understood both capital discipline and physical deployments.',
    change:
      'Met my partner at a closed-door SoHo dinner hosted for energy infrastructure builders; we closed our first utility pilot nine weeks later.',
    quote:
      'The bar at the door is the entire reason the room works. Every peer I met has earned their seat through actual output.',
  },
  {
    id: 'r-06',
    author: 'Rachel Lim',
    role: 'Head of Product',
    company: 'Talisman Pay',
    city: 'Singapore',
    cohort: 'Cohort 03',
    outcome: 'Strategy & Growth',
    before: 'Needed candid outside judgment before entering two new Southeast Asian corridors.',
    change:
      'Two peer reviews at Club Street surfaced compliance bottlenecks that prevented a costly quarter-long rollout delay.',
    quote:
      'I joined expecting good connections and stayed because the intellectual rigor is unmatched anywhere else in the region.',
  },
];

export const UPCOMING_SESSIONS: SessionEvent[] = [
  {
    id: 's-01',
    date: 'Thu, 14 Jan 2027',
    time: '18:30 GMT',
    city: 'London',
    format: 'Working Critique',
    title: 'Enterprise Pricing Tear-Down: Annual Contracts & Floors',
    host: 'Alistair Brennan & Cohort 02 Operators',
    seatsLeft: 4,
  },
  {
    id: 's-02',
    date: 'Tue, 19 Jan 2027',
    time: '19:00 EST',
    city: 'New York',
    format: 'Private Dinner',
    title: 'Co-Founder Matching Salon: Technical & Commercial Pairs',
    host: 'Camille Deschamps',
    seatsLeft: 6,
  },
  {
    id: 's-03',
    date: 'Wed, 27 Jan 2027',
    time: '18:00 SGT',
    city: 'Singapore',
    format: 'Live Sprint Briefing',
    title: 'Cross-Border Expansion & Regulatory Readiness in APAC',
    host: 'Nadia Al-Mansoor',
    seatsLeft: 5,
  },
  {
    id: 's-04',
    date: 'Thu, 04 Feb 2027',
    time: '17:30 GMT',
    city: 'London',
    format: 'Operator Session',
    title: 'Capital Allocation From First Revenue to Series A',
    host: 'Priya Subramanian',
    seatsLeft: 8,
  },
];
