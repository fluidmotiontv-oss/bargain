export type CopyAngle = 
  | 'sovereign-philosopher'
  | 'deep-work-operator'
  | 'direct-response'
  | 'fluid-aesthetic'
  | 'dragon9-salesman';

export interface CopyAngleInfo {
  id: CopyAngle;
  name: string;
  tagline: string;
  vibe: string;
  bestFor: string;
}

export interface FeatureModule {
  id: string;
  number: string;
  title: string;
  tag: string;
  summary: string;
  benefit: string;
  deliverables: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'System' | 'Compatibility' | 'Access' | 'Guarantee';
}

export interface LandingCopy {
  hero: {
    badge: string;
    headline: string;
    headlineHighlight: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    proofNote: string;
  };
  manifesto: {
    badge: string;
    title: string;
    subtitle: string;
    paragraphs: string[];
    quote: string;
    quoteAuthor: string;
    splitHeading: string;
    splitDescription: string;
    splitMetrics: Array<{ label: string; value: string; desc: string }>;
  };
  clockSection: {
    badge: string;
    title: string;
    subtitle: string;
    apexExplanation: string;
  };
  features: {
    badge: string;
    title: string;
    subtitle: string;
    items: FeatureModule[];
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    regularPrice: number;
    salePrice: number;
    billingNote: string;
    includedChecklist: string[];
    guaranteeSummary: string;
    ctaText: string;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  guarantee: {
    title: string;
    description: string;
    badge: string;
  };
  footer: {
    tagline: string;
    legal: string;
  };
}

export interface D9ClockState {
  standardTimeStr: string;
  activeCycle: number; // 1 through 9
  cycleName: string;
  minutesInCycle: number; // 0 to 53
  secondsInMinute: number;
  totalCycleSecondsRemaining: number;
  isApex: boolean;
  apexRemainingMinutes: number;
  phase: 'Ascent' | 'Apex Focus' | 'Tide Dissolution' | 'Sovereign Rest';
  progressPercent: number;
}
