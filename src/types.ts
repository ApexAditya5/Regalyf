export type RoutePath =
  | 'home'
  | 'journey'
  | 'founders-match'
  | 'reviews'
  | 'join'
  | 'signin'
  | 'signup'
  | 'dashboard';

export type JoinIntent = 'cofounder' | 'application';

export interface MemberAccount {
  id: string;
  fullName: string;
  email: string;
  password: string;
  createdAt: string;
  accountType: 'basic' | 'cofounder' | 'applicant';
}

export type HouseCity = 'London' | 'New York' | 'Singapore';

export type MembershipPathway =
  | 'queue'
  | 'founders-match'
  | 'exclusive';

export type FounderDiscipline =
  | 'Technical'
  | 'Commercial'
  | 'Product'
  | 'Operations'
  | 'Capital';

export interface ExperiencePillar {
  number: string;
  icon: string;
  title: string;
  description: string;
}

export interface MembershipTier {
  id: MembershipPathway;
  eyebrow: string;
  badge?: string;
  title: string;
  priceMonthly: string;
  priceAnnual: string;
  priceUnit: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  targetRoute: RoutePath;
  variant: 'light' | 'navy' | 'outlined';
}

export interface FounderProfile {
  id: string;
  name: string;
  initials: string;
  role: string;
  discipline: FounderDiscipline;
  city: HouseCity;
  cohort: string;
  stage: 'Idea & Thesis' | 'Seed Build' | 'Scaling';
  ventureName: string;
  thesis: string;
  trackRecord: string;
  seeking: string;
  availability: string;
  email: string;
  handle: string;
}

export interface JourneyMilestone {
  year: string;
  phase: string;
  title: string;
  city: string;
  body: string;
}

export interface HouseDetail {
  city: HouseCity;
  neighborhood: string;
  address: string;
  image: string;
  alt: string;
  description: string;
  rooms: string[];
  hours: string;
}

export interface ReviewEntry {
  id: string;
  author: string;
  role: string;
  company: string;
  city: HouseCity;
  cohort: string;
  outcome: 'Co-Founder Matched' | 'Venture Launched' | 'Strategy & Growth';
  before: string;
  change: string;
  quote: string;
}

export interface SessionEvent {
  id: string;
  date: string;
  time: string;
  city: HouseCity;
  format: string;
  title: string;
  host: string;
  seatsLeft: number;
}

export interface ApplicationRecord {
  queueNumber: string;
  submittedAt: string;
  pathway: MembershipPathway;
  preferredCity: HouseCity;
  fullName: string;
  email: string;
  currentRole: string;
  website: string;
  background: string;
  objective: string;
  status: 'Under Committee Review' | 'Interview Scheduled' | 'Accepted Member';
}

export interface RoomBooking {
  id: string;
  city: HouseCity;
  room: string;
  date: string;
  slot: string;
  purpose: string;
}

export type InfoModalType = 'privacy' | 'terms' | 'instagram' | 'linkedin' | null;
