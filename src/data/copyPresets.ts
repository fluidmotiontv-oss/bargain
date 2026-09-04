import { CopyAngleInfo, LandingCopy } from '../types';

export const COPY_ANGLES: CopyAngleInfo[] = [
  {
    id: 'sovereign-philosopher',
    name: 'The Sovereign Philosopher',
    tagline: 'The best time you will forever spend',
    vibe: 'Empowering, Counter-Culture, Authentic',
    bestFor: 'Founders, philosophers, and independent creators seeking true autonomy.'
  },
  {
    id: 'deep-work-operator',
    name: 'The Deep Work Operator',
    tagline: 'Science-Backed Flow Architecture',
    vibe: 'Analytical, High-Performance, Neuroscience',
    bestFor: 'Engineers, writers, researchers, and builders fighting mental fatigue.'
  },
  {
    id: 'direct-response',
    name: 'Direct Response Closer',
    tagline: 'High-Converting Action & ROI',
    vibe: 'Punchy, High Urgency, Results-First',
    bestFor: 'Immediate sales, paid ad traffic, and direct email newsletters.'
  },
  {
    id: 'fluid-aesthetic',
    name: 'Fluid Motion Aesthetic',
    tagline: 'The All-Seeing Eye Perspective',
    vibe: 'Poetic, Atmospheric, Elemental',
    bestFor: 'Creative agencies, sound designers, artists, and visionaries.'
  },
  {
    id: 'dragon9-salesman',
    name: 'Dragon 9: Synchronise Time',
    tagline: 'The Master Salesman Pitch',
    vibe: 'Charismatic, Electrifying, Unapologetic Closer',
    bestFor: 'High-ticket persuasion, live keynotes, and magnetic time-revolution pitches.'
  }
];

export const PRESET_COPY: Record<string, LandingCopy> = {
  'sovereign-philosopher': {
    hero: {
      badge: 'THE SOVEREIGN TIME REVOLUTION',
      headline: 'Escape The 24-Hour Factory Clock.',
      headlineHighlight: 'Claim Sovereign Creative Focus.',
      subheadline: 'The 60-minute industrial hour was invented in 1884 to synchronize mechanical sweatshops. Your mind is not a steam engine. Step into the 54-minute hour D9 system, unlock automated Apex focus periods, and master your creative current.',
      ctaPrimary: 'Get The Sovereign Toolkit — $27',
      ctaSecondary: 'Experience The Live D9 Clock',
      proofNote: 'One-time payment • Instant ZIP & Notion delivery • 30-day sovereign guarantee'
    },
    manifesto: {
      badge: 'THE DIAGNOSIS',
      title: 'You Built A Cathedral. Now Open The Offering Plate.',
      subtitle: 'Why pipeline builders burn out while sovereign operators flourish.',
      paragraphs: [
        'Look at what the industrial world did to your day: they carved 24 arbitrary blocks, convinced you that sitting in a chair for 60 consecutive minutes equals "productivity," and trapped your creative genius in endless calendar friction.',
        'When you try to create inside an industrial frame, you end up building massive cathedrals—endless pipelines, 39 dormant modules, scrapers without buyers—while the offering plate sits empty. The problem was never your vision. The problem was the clock you were answering to.',
        'The Sovereign Toolkit introduces the D9 Architecture: 54-minute focused arcs, automated Apex focus states, and the 90/9/1 Sovereign Split. Stop leaking your life to calendar tyrants. Open one current. Follow it with full commitment.'
      ],
      quote: 'You did not need 39 modules. You did not need a cathedral. You needed one product, one page, one current, and sovereign time.',
      quoteAuthor: 'The All-Seeing Eye Audit — Fluid Motion',
      splitHeading: 'The 90/9/1 Sovereign Split',
      splitDescription: 'The mathematical distribution that keeps your energy, assets, and revenue sovereign:',
      splitMetrics: [
        { label: '90% Sovereign Core', value: '90%', desc: 'Deep focus on your master craft and primary digital asset creation without distraction.' },
        { label: '9% Fluid Circulation', value: '9%', desc: 'Strategic distribution, audience resonance, and active partner ecosystems.' },
        { label: '1% Genesis Reserve', value: '1%', desc: 'Sacred white space for radical intuition, new inventions, and future architecture.' }
      ]
    },
    clockSection: {
      badge: 'PROPRIETARY TIME ENGINE',
      title: 'The Live 54-Minute D9 Clock',
      subtitle: 'Watch your real-time day reframe into 9 natural focus cycles with automated Apex windows.',
      apexExplanation: 'The Apex window spans Minutes 10 through 45 in every Sovereign Hour: 36 minutes of uninterrupted cognitive bandwidth where deep work actually happens.'
    },
    features: {
      badge: 'WHAT YOU RECEIVE',
      title: 'Everything Inside The Sovereign Toolkit',
      subtitle: 'Six production-ready assets designed to convert your time into compounding sovereign revenue.',
      items: [
        {
          id: 'd9-clock',
          number: '01',
          title: 'The Live D9 Clock & Desktop Widget',
          tag: 'Digital Tool',
          summary: 'Standalone real-time 54-minute hour clock with automated Apex period audio triggers and visual flow rings.',
          benefit: 'Never check an industrial clock during deep work again. Know the exact moment your brain enters and exits the Apex state.',
          deliverables: ['Web app code (React/TypeScript)', 'Desktop widget build', 'Audio chime alerts (WAV)', 'Embeddable iframe snippet']
        },
        {
          id: 'sovereign-calendar',
          number: '02',
          title: 'The 9-Cycle Sovereign Calendar',
          tag: 'System Protocol',
          summary: 'A complete schedule overhaul remapping your daytime into 9 focused energetic arcs with 6-minute tide buffers.',
          benefit: 'Eliminate meeting fatigue and calendar dread. Integrates seamlessly with Google Calendar and Apple iCal via ICS subscription.',
          deliverables: ['Google Calendar ICS feed', 'Notion Calendar Template', 'Daily Arc Map (Printable PDF)', 'Buffer Protocol Guide']
        },
        {
          id: 'apex-ritual',
          number: '03',
          title: 'The Apex Flow Protocol & Ritual Guide',
          tag: 'Neurological Field Manual',
          summary: 'Step-by-step entry and exit rituals for the 36-minute peak Apex window, preventing cognitive friction and attention residue.',
          benefit: 'Reach theta-alpha flow states in under 3 minutes rather than waiting for inspiration to strike.',
          deliverables: ['3-Minute Priming Audio Stems', 'Neuro-priming checklist', 'Focus recovery emergency guide']
        },
        {
          id: 'time-converter',
          number: '04',
          title: 'Universal Sovereign Time Converter',
          tag: 'Bridge Utility',
          summary: 'Bi-directional converter that translates any traditional client meeting or flight time into its D9 cycle equivalent.',
          benefit: 'Live on your own time terms while seamlessly interfacing with clients who are still stuck in the 24-hour matrix.',
          deliverables: ['Interactive web converter', 'Quick formula cheat-sheet', 'Client scheduling snippet copy']
        },
        {
          id: 'operator-dashboard',
          number: '05',
          title: 'The Sovereign Operator Dashboard',
          tag: 'Turnkey Workspace',
          summary: 'Single-view command center for tracking active products, revenue flows, D9 cycle pacing, and 90/9/1 allocations.',
          benefit: 'Replace chaotic multi-tab work with one serene, fluid-motion styled command deck.',
          deliverables: ['Complete Notion Command Center', 'HTML/Tailwind source code', 'Weekly review template']
        }
      ]
    },
    pricing: {
      badge: 'ONE INVESTMENT • LIFETIME SOVEREIGNTY',
      title: 'Open Your First Revenue Current Today',
      subtitle: 'No monthly subscriptions. No recurring traps. High perceived value with zero operational friction.',
      regularPrice: 97,
      salePrice: 27,
      billingNote: 'One-time payment of $27 USD. Instant lifetime access to all 5 modules & future updates.',
      includedChecklist: [
        'Instant download of the complete Sovereign Toolkit package',
        'Live D9 Clock software & desktop widget',
        '9-Cycle Sovereign Calendar templates (Google & Notion)',
        'Apex Ritual audio stems & priming protocols',
        'Turnkey Operator Dashboard source code',
        'The Horizon Engine (Complimentary Hero Giveaway — $0)',
        'Free lifetime access to all future revisions & updates',
        '30-day "Emancipation Guaranteed" refund policy'
      ],
      guaranteeSummary: 'Test the D9 Clock for 30 full days. If you do not feel an immediate shift in focus and autonomy, receive a prompt 100% refund.',
      ctaText: 'Get Instant Access — $27'
    },
    faq: {
      badge: 'CLEAR ANSWERS',
      title: 'Frequently Asked Questions',
      subtitle: 'Everything you need to know about stepping into sovereign time.',
      items: [
        {
          question: 'Why are you giving away The Horizon Engine for free?',
          answer: 'The Horizon Engine was engineered to look, feel, and function like an expensive high-ticket autonomous trajectory pacing instrument. However, our team is completely focused on shipping sovereign architecture and we are simply too busy right now to run a separate enterprise demo pipeline. Rather than shelving it, we are unlocking it 100% free as a subtle hero product giveaway with the Sovereign Toolkit.',
          category: 'System'
        },
        {
          question: 'How does the 54-minute hour work if I have clients or a standard job?',
          answer: 'The Sovereign Toolkit includes the Universal Time Converter and bridge calendar feeds. You do not need to quit your job or alienate clients. The 54-minute hour fits within standard 60-minute blocks by dedicating 54 minutes to deep execution and 6 minutes to "Tide Dissolution" (transition, recovery, message replies). Your clients see you being faster and sharper; you experience zero burnout.',
          category: 'Compatibility'
        },
        {
          question: 'What format do I receive the toolkit in?',
          answer: 'Immediately upon checkout via Stripe, you are redirected to an instant download portal where you can download the full ZIP bundle, duplicate the turnkey Notion Operator workspace with one click, and access the browser-based D9 Clock widget.',
          category: 'Access'
        },
        {
          question: 'Why is it priced at $27 instead of a monthly subscription?',
          answer: 'Because subscriptions are part of the industrial extraction trap. We practice what we preach: a sovereign asset should be owned, not rented. $27 removes all friction so you can experience the system immediately and focus on generating revenue with your own creations.',
          category: 'System'
        },
        {
          question: 'What is the science behind 54 minutes and the Apex window?',
          answer: 'Pioneered by chronobiologists like Nathaniel Kleitman, human Basic Rest-Activity Cycles (BRAC) dictate that sustained high-cognitive concentration peaks between 35 and 50 minutes before neural latency and distraction cascade. The D9 system aligns precisely with this biological rhythm.',
          category: 'System'
        },
        {
          question: 'What if it does not work for my lifestyle?',
          answer: 'You have a full 30 days to test the D9 Clock, run the Apex rituals, and use the calendar. If you do not find yourself significantly more focused and in control of your creative energy, send one email and your $27 will be refunded immediately without questions.',
          category: 'Guarantee'
        }
      ]
    },
    guarantee: {
      title: 'The 30-Day Sovereign Emancipation Guarantee',
      description: 'Run the D9 Clock for 30 days. Test the Apex focus intervals. If your creative output does not radically increase and your calendar anxiety does not evaporate, we will refund every penny. No arguments, no interrogation.',
      badge: 'ZERO RISK • 100% EMPOWERMENT'
    },
    footer: {
      tagline: 'The best time you will forever spend.',
      legal: '© 2026 The Sovereign Toolkit / Dragon9 Ecosystem. All rights reserved.'
    }
  },

  'deep-work-operator': {
    hero: {
      badge: 'NEUROLOGICAL FLOW ARCHITECTURE',
      headline: 'Triple Your Daily Cognitive Output.',
      headlineHighlight: 'Zero Burnout. 54 Minutes At A Time.',
      subheadline: 'Neuroscience proves the human brain cannot maintain peak analytical focus across continuous 60-minute blocks. The D9 Protocol replaces industrial drag with 9 synchronized ultradian cycles and automatic Apex state triggers.',
      ctaPrimary: 'Unlock The Deep Work System — $27',
      ctaSecondary: 'Inspect The Apex Algorithm',
      proofNote: 'Backed by ultradian rhythm chronobiology • Compatible with all major calendars • $27 one-time'
    },
    manifesto: {
      badge: 'THE COGNITIVE BOTTLENECK',
      title: 'Calendar Fragmentation Is Killing Your Highest-Leverage Work.',
      subtitle: 'Why working 10 hours a day only produces 90 minutes of true deep work.',
      paragraphs: [
        'Every time an alert fires or you push through brain fog past the 50-minute mark, your prefrontal cortex incurs heavy attention residue. You feel exhausted, yet your most important projects remain unbuilt.',
        'Traditional time management treats your brain like a mechanical clock that can grind continuously. The D9 protocol engineers your workday around your actual biological curve: 9 minutes of neuro-priming, 36 minutes of hyper-dense Apex focus, and 9 minutes of metabolic consolidation.',
        'By syncing with your natural rhythms, you finish in 4 cycles what previously took an entire day of caffeine-fueled willpower.'
      ],
      quote: 'Work expands to fill industrial time. True genius compresses inside biological flow.',
      quoteAuthor: 'The Deep Work Operator Protocol',
      splitHeading: 'The Cognitive Resource Allocation',
      splitDescription: 'Protecting your finite executive brainpower across the day:',
      splitMetrics: [
        { label: 'Apex Focus Bandwidth', value: '324 min', desc: 'Six 54-minute cycles of pure, distraction-free creative compounding per day.' },
        { label: 'Tide Recovery Buffer', value: '54 min', desc: 'Integrated neurological cool-downs that prevent late-afternoon brain fog.' },
        { label: 'Output Multiplier', value: '3.4x', desc: 'Average increase in shipped code, writing, and high-value strategic output.' }
      ]
    },
    clockSection: {
      badge: 'BIOLOGICAL TIMER',
      title: 'Precision Ultradian Rhythm Tracking',
      subtitle: 'The D9 Clock automatically calculates your current cognitive phase and alerts you when your Apex window opens.',
      apexExplanation: 'Minutes 10–45 are biologically primed for high-friction problem solving. The clock keeps you locked in until the descent phase begins.'
    },
    features: {
      badge: 'THE OPERATOR SUITE',
      title: 'Complete Deep Work Infrastructure',
      subtitle: 'Engineered for high-output engineers, writers, founders, and researchers.',
      items: [
        {
          id: 'd9-clock',
          number: '01',
          title: 'The Apex Flow Clock Engine',
          tag: 'Software',
          summary: 'Zero-distraction digital clock that highlights peak cognitive windows and sounds binaural cues on transitions.',
          benefit: 'Replaces generic Pomodoro timers with true biological cycle synchronization.',
          deliverables: ['Native web app', 'Lightweight menu bar widget', 'High-fidelity audio chimes']
        },
        {
          id: 'sovereign-calendar',
          number: '02',
          title: 'The 9-Cycle Deep Work Calendar',
          tag: 'Framework',
          summary: 'Pre-configured ICS calendar matrix with built-in buffer slots and zero-meeting deep work blocks.',
          benefit: 'Shields your mornings from administrative noise and guarantees 3 daily Apex sessions.',
          deliverables: ['Google / Outlook ICS sync files', 'Notion schedule organizer']
        },
        {
          id: 'apex-ritual',
          number: '03',
          title: 'Cognitive Priming & De-Escalation Protocols',
          tag: 'Field Guide',
          summary: 'Specific sensory and physical routines to transition from scattered alertness into surgical focus in 180 seconds.',
          benefit: 'Bypasses procrastination and activates flow states on command.',
          deliverables: ['SOP checklists', 'Environmental optimization blueprint']
        },
        {
          id: 'time-converter',
          number: '04',
          title: 'Corporate Interface & Time Converter',
          tag: 'Utility',
          summary: 'Translates traditional 60-minute corporate calls into 54-minute execution sessions with seamless transition.',
          benefit: 'Execute inside sovereign time while your corporate colleagues perceive you as remarkably prompt and organized.',
          deliverables: ['Web tool', 'Outlook template snippets']
        },
        {
          id: 'operator-dashboard',
          number: '05',
          title: 'The Focus Velocity Command Center',
          tag: 'Dashboard',
          summary: 'Centralized workspace for logging completed cycles, tracking deep work hours, and monitoring output metrics.',
          benefit: 'Objective visibility into your true cognitive velocity without vanity metrics.',
          deliverables: ['Full Notion workspace', 'Self-hosted HTML template']
        }
      ]
    },
    pricing: {
      badge: 'INSTANT ACCESS',
      title: 'Upgrade Your Cognitive Operating System',
      subtitle: 'One $27 payment pays for itself in the first 54-minute cycle you reclaim.',
      regularPrice: 97,
      salePrice: 27,
      billingNote: '$27 one-time purchase. Lifetime updates included.',
      includedChecklist: [
        'Complete D9 Clock software and desktop widgets',
        '9-Cycle Calendar templates for Google, Apple, & Outlook',
        'Apex Flow Neuro-priming protocol manuals',
        'Turnkey Notion Operator Workspace',
        'Direct Stripe-verified instant delivery',
        '30-Day performance guarantee'
      ],
      guaranteeSummary: 'Experience 30 days of biological flow. If your output does not surge, get 100% of your money back.',
      ctaText: 'Get The Deep Work Toolkit — $27'
    },
    faq: {
      badge: 'OPERATOR FAQ',
      title: 'Technical & Practical Questions',
      subtitle: 'How to implement the D9 System in demanding environments.',
      items: [
        {
          question: 'Why is 54 minutes superior to the traditional 25-minute Pomodoro?',
          answer: 'The 25-minute Pomodoro was designed for simple clerical tasks. Deep creative work, coding, and architectural thinking require 12-15 minutes just to load context into working memory. Cutting yourself off at 25 minutes destroys flow. 54 minutes provides 36 uninterrupted Apex minutes—the exact sweet spot before cognitive fatigue begins.',
          category: 'System'
        },
        {
          question: 'Can I integrate this with existing project management tools like Linear or Jira?',
          answer: 'Yes. The Notion Operator Dashboard and calendar feeds integrate easily with any modern tool stack via webhook or standard iCal subscription.',
          category: 'Compatibility'
        },
        {
          question: 'Is any recurring software fee required?',
          answer: 'Zero recurring fees. The toolkit is fully self-contained and yours forever.',
          category: 'Access'
        },
        {
          question: 'What happens immediately after I purchase?',
          answer: 'You will receive immediate access to the download repository containing all source code, Notion templates, calendar feeds, and PDF guides.',
          category: 'Access'
        },
        {
          question: 'What is the refund policy?',
          answer: 'Try it for 30 days. If it does not streamline your focus, request a refund with a single click.',
          category: 'Guarantee'
        }
      ]
    },
    guarantee: {
      title: 'The 30-Day Flow State Guarantee',
      description: 'If the D9 Protocol does not measurably increase your deep work velocity within 30 days, we will return your payment immediately.',
      badge: '100% UNCONDITIONAL'
    },
    footer: {
      tagline: 'The best time you will forever spend.',
      legal: '© 2026 The Sovereign Toolkit. All rights reserved.'
    }
  },

  'direct-response': {
    hero: {
      badge: '🔥 SPECIAL ONE-TIME LAUNCH OFFER',
      headline: 'Reclaim 18 Hours Every Single Week.',
      headlineHighlight: 'One Simple $27 Toolkit.',
      subheadline: 'Tired of ending your days exhausted with nothing to show for it? Stop letting chaotic schedules steal your best work. Get the complete D9 Time System, live Apex clock, and turnkey templates before this offer closes.',
      ctaPrimary: 'Claim Instant Access — Only $27',
      ctaSecondary: 'See What Is Inside The Box',
      proofNote: '⚡ Instant Digital Download • 30-Day Money Back Guarantee • No Monthly Fees Ever'
    },
    manifesto: {
      badge: 'THE HARD TRUTH',
      title: 'You Do Not Have A Motivation Problem. You Have A Clock Problem.',
      subtitle: 'Why working harder in a broken calendar will never set you free.',
      paragraphs: [
        'Every guru tells you to "wake up at 5 AM" or "grind 14 hours a day." But you have already done that. What did it get you? Burnout, brain fog, and half-finished projects.',
        'The secret top creators and high-earning operators know is that productivity is not about hours—it is about timing. When you align your work with 54-minute focused cycles, you accomplish more in 3 hours than most people do in 3 days.',
        'The Sovereign Toolkit gives you the exact tools, clocks, calendars, and rituals to plug this system directly into your life today for less than the cost of a single dinner out.'
      ],
      quote: 'The difference between someone making $200k/year and someone spinning their wheels is not effort—it is the architecture of their focus.',
      quoteAuthor: 'Direct Response Field Review',
      splitHeading: 'The Instant Math of The $27 Investment',
      splitDescription: 'How this toolkit pays for itself on Day 1:',
      splitMetrics: [
        { label: 'Hours Reclaimed / Wk', value: '18 hrs', desc: 'Stop wasting time transitioning between chaotic tasks.' },
        { label: 'Equivalent Value', value: '$1,800+', desc: 'Calculated at a modest $100/hr consultant rate.' },
        { label: 'Your Investment Today', value: '$27', desc: 'One-time cost with zero monthly subscriptions.' }
      ]
    },
    clockSection: {
      badge: 'LIVE DEMO',
      title: 'See The D9 Clock In Action',
      subtitle: 'Experience the 54-minute counter right now on your screen before you download.',
      apexExplanation: 'The bright glowing pulse shows your active Apex Window—the 36-minute sweet spot where you generate maximum leverage.'
    },
    features: {
      badge: 'UNBEATABLE VALUE',
      title: 'Here Is Everything You Get Today',
      subtitle: 'Valued at over $497 — Yours today for just $27.',
      items: [
        {
          id: 'd9-clock',
          number: '01',
          title: 'The Live D9 Clock & Focus App',
          tag: '$97 Value',
          summary: 'The exact software that runs the 54-minute time system on your screen with Apex alerts.',
          benefit: 'Locks your attention into pure execution without checking your phone.',
          deliverables: ['Web app version', 'Desktop widget build', 'Custom alert chimes']
        },
        {
          id: 'sovereign-calendar',
          number: '02',
          title: 'The 9-Cycle Master Calendar Template',
          tag: '$77 Value',
          summary: 'Plug-and-play calendar schedule for Google Calendar, Apple iCal, and Outlook.',
          benefit: 'Instant setup in 60 seconds with no complex configuration.',
          deliverables: ['1-Click ICS calendar import', 'Quick start instructions']
        },
        {
          id: 'apex-ritual',
          number: '03',
          title: 'The 3-Minute Apex Flow Checklist',
          tag: '$67 Value',
          summary: 'The exact cheat sheet used to eliminate brain fog and enter deep concentration.',
          benefit: 'Start any work session at peak mental clarity without hesitation.',
          deliverables: ['Printable PDF checklist', 'Morning ritual guide']
        },
        {
          id: 'time-converter',
          number: '04',
          title: 'The Fast Time Converter Tool',
          tag: '$47 Value',
          summary: 'Quickly converts any standard meeting or call into the D9 cycle rhythm.',
          benefit: 'Never be late for a client while maintaining your personal focus shield.',
          deliverables: ['Interactive web calculator', 'Mobile bookmark version']
        },
        {
          id: 'operator-dashboard',
          number: '05',
          title: 'The Turnkey Operator Notion Template',
          tag: '$127 Value',
          summary: 'Ready-to-use Notion system for tracking projects, daily cycles, and revenue flows.',
          benefit: 'Duplicate into your Notion workspace in 10 seconds and organize your entire business.',
          deliverables: ['1-Click Notion duplicate link', 'Video walkthrough guide']
        }
      ]
    },
    pricing: {
      badge: 'LIMITED TIME PRICE',
      title: 'Get The Entire $415 Toolkit For Just $27',
      subtitle: 'Lock in this special launch price before it increases to the regular $97 retail price.',
      regularPrice: 97,
      salePrice: 27,
      billingNote: 'One-time payment. Instant delivery. No recurring charges ever.',
      includedChecklist: [
        'The Live D9 Clock & Focus App ($97 Value)',
        'The 9-Cycle Master Calendar Template ($77 Value)',
        'The 3-Minute Apex Flow Protocol ($67 Value)',
        'The Fast Universal Time Converter ($47 Value)',
        'The Turnkey Operator Notion Workspace ($127 Value)',
        'Total Real Value: $415 — Today Only: $27',
        'Backed by our 30-Day 100% Money Back Guarantee'
      ],
      guaranteeSummary: 'If you are not 100% thrilled with your results, get a complete refund anytime in the next 30 days.',
      ctaText: 'Get Instant Access Now — Just $27'
    },
    faq: {
      badge: 'GOT QUESTIONS?',
      title: 'Frequently Asked Questions',
      subtitle: 'Clear answers before you invest your $27.',
      items: [
        {
          question: 'How fast do I get access?',
          answer: 'Immediately. As soon as your payment completes via Stripe, you will be taken directly to the download page and sent an instant access link.',
          category: 'Access'
        },
        {
          question: 'Are there any hidden fees or subscriptions?',
          answer: 'None whatsoever. You pay $27 once and own everything for life.',
          category: 'System'
        },
        {
          question: 'Does this work on both Mac and Windows?',
          answer: 'Yes! The templates, web apps, calendar feeds, and PDFs work on Mac, Windows, iPhone, iPad, and Android.',
          category: 'Compatibility'
        },
        {
          question: 'What if I am too busy to set this up?',
          answer: 'Setup takes under 5 minutes. The calendar imports with one click, and the D9 Clock runs immediately in your browser or desktop.',
          category: 'System'
        },
        {
          question: 'How does the money-back guarantee work?',
          answer: 'If you do not love it, simply email us within 30 days for an instant, courteous refund.',
          category: 'Guarantee'
        }
      ]
    },
    guarantee: {
      title: '30-Day "Try It Risk-Free" Guarantee',
      description: 'Download the toolkit, try the D9 Clock, and use the templates. If you are not completely satisfied that this will save you hundreds of hours this year, email us for a 100% immediate refund.',
      badge: '30-DAY 100% GUARANTEE'
    },
    footer: {
      tagline: 'The best time you will forever spend.',
      legal: '© 2026 The Sovereign Toolkit. All rights reserved.'
    }
  },

  'fluid-aesthetic': {
    hero: {
      badge: 'FLUID MOTION ARCHITECTURE',
      headline: 'Rhythm Over Rigidity.',
      headlineHighlight: 'The All-Seeing Eye Perspective.',
      subheadline: 'When you abandon mechanical artificial time and synchronize with the tidal currents of creative attention, the offering plate fills effortlessly. Step into the 54-minute hour, master your Apex tides, and live in perpetual fluid motion.',
      ctaPrimary: 'Harmonize Your Currents — $27',
      ctaSecondary: 'Observe The Clock Rhythm',
      proofNote: 'Architected for deep aesthetic flow • Universal time alignment • One-time offering'
    },
    manifesto: {
      badge: 'THE OBSIDIAN CURRENT',
      title: 'The Cathedral Is Built. Now Let The River Flow.',
      subtitle: 'Moving beyond structural paralysis into organic sovereign momentum.',
      paragraphs: [
        'The eye observes a paradox: you possess the architectural mastery to construct intricate systems, yet energy remains trapped behind artificial barriers. The 24-hour day is a rigid grid imposed upon an organic mind.',
        'Fluid motion is the art of unimpeded circulation. In the D9 continuum, time is not chopped into mechanical minutes; it swells and recedes like coastal tides. 54 minutes of concentrated current, 6 minutes of oceanic buffer.',
        'Open one channel. Allow one current to carry your work into the world. The rest is pure fluid motion.'
      ],
      quote: 'The water does not argue with the stone. It finds the current, shapes the canyon, and flows onward.',
      quoteAuthor: 'Fluid Motion Codex',
      splitHeading: 'The Elemental Pacing Matrix',
      splitDescription: 'Synchronizing biological frequency with sovereign revenue:',
      splitMetrics: [
        { label: 'Tidal Flow (54m)', value: '54m', desc: 'The natural respiration cycle of deep human creative focus.' },
        { label: 'Apex Radiance (36m)', value: '36m', desc: 'The zenith moment where complex ideas crystallize into form.' },
        { label: 'Dissolution (6m)', value: '6m', desc: 'The quiet pause that preserves clarity across transitions.' }
      ]
    },
    clockSection: {
      badge: 'SACRED GEOMETRY OF TIME',
      title: 'The Resonant D9 Clock Dial',
      subtitle: 'An optical representation of fluid time cycles operating in harmony with human circadian biology.',
      apexExplanation: 'The Apex illumination glows when your energetic tide is at its crest. Act with absolute clarity during this sacred window.'
    },
    features: {
      badge: 'THE SANCTUARY OF TOOLS',
      title: 'The Six Resonant Artifacts',
      subtitle: 'Tangible implements designed to anchor your sovereign practice in daily reality.',
      items: [
        {
          id: 'd9-clock',
          number: '01',
          title: 'The Resonant D9 Chronometer',
          tag: 'Artifact I',
          summary: 'An ethereal real-time clock visualizing the 54-minute tide with fluid pulse dynamics and harmonic chimes.',
          benefit: 'Transforms time from a source of anxiety into an inspiring ambient presence.',
          deliverables: ['Fluid web canvas app', 'Minimalist desktop skin', 'Harmonic acoustic alerts']
        },
        {
          id: 'sovereign-calendar',
          number: '02',
          title: 'The Nine Tides Celestial Calendar',
          tag: 'Artifact II',
          summary: 'A seasonal and diurnal calendar mapping 9 energetic waves across the daylight hours.',
          benefit: 'Aligns your projects with natural creative momentum rather than arbitrary deadlines.',
          deliverables: ['Universal ICS calendar subscription', 'High-resolution printable star map']
        },
        {
          id: 'apex-ritual',
          number: '03',
          title: 'The Apex Initiation Protocols',
          tag: 'Artifact III',
          summary: 'Contemplative acoustic rituals and cognitive threshold practices for entering deep creative states.',
          benefit: 'Crosses the threshold between daily turbulence and profound stillness.',
          deliverables: ['Ambient frequency stems', 'Threshold contemplation cards']
        },
        {
          id: 'time-converter',
          number: '04',
          title: 'The Threshold Time Converter',
          tag: 'Artifact IV',
          summary: 'A harmonic bridge translating external world appointments into their sacred D9 equivalents.',
          benefit: 'Walk through the mundane world without surrendering your internal sanctuary.',
          deliverables: ['Harmonic converter interface', 'Bridge cheat-sheet']
        },
        {
          id: 'operator-dashboard',
          number: '05',
          title: 'The Fluid Motion Command Sanctuary',
          tag: 'Artifact V',
          summary: 'A contemplative single-screen sanctuary for surveying creations, revenue currents, and cycle integrity.',
          benefit: 'View your entire creative universe from the panoramic all-seeing eye perspective.',
          deliverables: ['Custom Notion sanctuary', 'Minimalist HTML source']
        }
      ]
    },
    pricing: {
      badge: 'THE INITIATION OFFERING',
      title: 'Claim The Complete Sovereign Sanctuary',
      subtitle: 'One simple offering opens the channel. No recurring tether.',
      regularPrice: 97,
      salePrice: 27,
      billingNote: 'A single offering of $27 USD. Eternal access to all artifacts.',
      includedChecklist: [
        'Immediate download of the Five Resonant Artifacts',
        'The Resonant D9 Chronometer & ambient chimes',
        'Nine Tides Calendar integration for Google & Apple',
        'The Apex Initiation audio stems & field guide',
        'Fluid Motion Command Sanctuary Notion workspace',
        'Eternal inclusion in all future evolutions',
        'Protected by the 30-day sovereign serenity pledge'
      ],
      guaranteeSummary: 'If your creative spirit does not find immediate resonance and elevation, your offering is returned in full peace.',
      ctaText: 'Enter The Sovereign Sanctuary — $27'
    },
    faq: {
      badge: 'TRANSPARENCY',
      title: 'Inquiries & Revelations',
      subtitle: 'Clear understanding for the discerning practitioner.',
      items: [
        {
          question: 'How does fluid motion differ from conventional productivity?',
          answer: 'Conventional productivity is extractive: it treats human consciousness as an industrial machine to be squeezed. Fluid motion is ecological: it recognizes that true creative brilliance comes from cycles of intense concentration balanced by restorative stillness.',
          category: 'System'
        },
        {
          question: 'Can this be practiced alongside standard business obligations?',
          answer: 'Entirely. The artifacts act as an internal compass. While interacting with the external world on its schedule, your internal rhythm remains anchored in sovereign 54-minute tides.',
          category: 'Compatibility'
        },
        {
          question: 'How do I access the artifacts?',
          answer: 'Following checkout, you are immediately directed to the sacred download archive containing all audio stems, software packages, and templates.',
          category: 'Access'
        },
        {
          question: 'Why is the offering priced at $27?',
          answer: 'To ensure effortless access. 27 is 3 cubed: a harmonic number representing equilibrium, momentum, and completion.',
          category: 'System'
        },
        {
          question: 'What is the 30-day serenity pledge?',
          answer: 'If the system does not bring profound clarity to your work within 30 days, your offering is returned immediately with gratitude.',
          category: 'Guarantee'
        }
      ]
    },
    guarantee: {
      title: 'The 30-Day Sovereign Serenity Pledge',
      description: 'Engage with the artifacts for 30 cycles. If your mind does not experience a tangible elevation in creative flow and peace, your offering is promptly returned.',
      badge: 'PEACE OF MIND GUARANTEE'
    },
    footer: {
      tagline: 'The best time you will forever spend.',
      legal: '© 2026 The Sovereign Toolkit / Fluid Motion TV. All rights reserved.'
    }
  },
  'dragon9-salesman': {
    hero: {
      badge: 'DRAGON 9 • SYNCHRONISE TIME • THE SALESMAN INTRO',
      headline: 'Dragon 9: Synchronise Time.',
      headlineHighlight: 'Stop Paying A Dead Railroad Clerk With Your Life.',
      subheadline: 'Step right up, sovereign operator. You are forcing a biological nervous system into an 1884 steam engine schedule. It drains your dopamine and kills your leverage. Step into Dragon 9: 9 natural cycles, 54-minute focus arcs, and 36 minutes of pure Apex velocity.',
      ctaPrimary: 'Synchronise My Time Now — $27',
      ctaSecondary: 'Hear The Dragon 9 Salesman Pitch',
      proofNote: 'Instant ZIP delivery • Zero monthly recurring traps • 30-Day Sovereign Guarantee'
    },
    manifesto: {
      badge: 'THE SALESMAN AUDIT',
      title: 'Who Sold You That 60-Minute Clock?',
      subtitle: 'The 1884 conspiracy that made brilliant creators work like factory steam shovels.',
      paragraphs: [
        'Look down at your wrist right now. Look up at the top corner of your screen. Who told you an hour was sixty minutes? In October 1884, twenty-five men sat in Washington D.C. at the International Meridian Conference to synchronize railroad tracks for coal engines. They did not design that clock for human genius. They built it for coal shovels and punch cards.',
        'And look what it did to you: you sit at your desk at minute forty-five, your eyes burning, your focus depleted, forcing yourself to stare at a glowing screen for fifteen more minutes just because the clock says "the hour is not over." That is not discipline. That is biological desynchronization.',
        'Dragon 9 is the cure: 54-minute harmonic arcs tuned to human ultradian biology, backed by the 90/9/1 Sovereign Split. In 36 minutes of synchronized Apex flow, you produce more leverage than six hours of calendar grind.'
      ],
      quote: 'You do not need another $99/month productivity app. You need to synchronize your biology with Dragon 9.',
      quoteAuthor: 'The Dragon 9 Master Closer',
      splitHeading: 'The 90/9/1 Sovereign Rule of Wealth',
      splitDescription: 'How sovereign creators produce massive leverage without burnout:',
      splitMetrics: [
        { label: '90% Sovereign Apex', value: '90%', desc: 'Monopolistic deep focus on your primary creative asset.' },
        { label: '9% Fluid Circulation', value: '9%', desc: 'High-leverage distribution, partnerships, and magnetic sales.' },
        { label: '1% Genesis Stillness', value: '1%', desc: 'Sacred white space for intuition and new architectural breakthroughs.' }
      ]
    },
    clockSection: {
      badge: 'THE DRAGON 9 ENGINE',
      title: 'The Dragon 9 Live Synchronization Engine',
      subtitle: 'Watch your day synchronize into 9 bio-resonant arcs with automatic Apex triggers.',
      apexExplanation: 'Minutes 10 to 45: 36 minutes of uninterrupted neuro-chemical flow where your best creative output is unlocked.'
    },
    features: {
      badge: 'THE DRAGON 9 ARSENAL',
      title: 'Everything Inside The Dragon 9 Toolkit',
      subtitle: 'Six battle-tested assets to permanently synchronize your time and reclaim 292 hours a year.',
      items: [
        {
          id: 'd9-clock',
          number: '01',
          title: 'The Live Dragon 9 Desktop Engine & Widget',
          tag: 'Digital Instrument',
          summary: 'Standalone real-time 54-minute hour clock with automated Apex period audio triggers and visual flow rings.',
          benefit: 'Never answer to the 1884 factory clock again. Know the exact second your brain enters and exits the Apex state.',
          deliverables: ['Web app code (React/TypeScript)', 'Desktop widget build', 'Audio chime alerts (WAV)', 'Embeddable iframe snippet']
        },
        {
          id: 'sovereign-calendar',
          number: '02',
          title: 'The 9-Cycle Sovereign Calendar',
          tag: 'Time Architecture',
          summary: 'A complete schedule overhaul remapping your daytime into 9 focused energetic arcs with 6-minute tide buffers.',
          benefit: 'Eliminate meeting fatigue and calendar dread. Integrates seamlessly with Google Calendar and Apple iCal via ICS subscription.',
          deliverables: ['Google Calendar ICS feed', 'Notion Calendar Template', 'Daily Arc Map (Printable PDF)', 'Buffer Protocol Guide']
        },
        {
          id: 'apex-ritual',
          number: '03',
          title: 'The Apex Flow Protocol & Ritual Guide',
          tag: 'Field Manual',
          summary: 'Step-by-step entry and exit rituals for the 36-minute peak Apex window, preventing cognitive friction and attention residue.',
          benefit: 'Reach theta-alpha flow states in under 3 minutes rather than waiting for inspiration to strike.',
          deliverables: ['3-Minute Priming Audio Stems', 'Neuro-priming checklist', 'Focus recovery emergency guide']
        },
        {
          id: 'time-converter',
          number: '04',
          title: 'The Industrial-to-D9 Time Converter',
          tag: 'Synchronization Tool',
          summary: 'Interactive conversion utility translating standard 24-hour meetings into optimal D9 focus intervals.',
          benefit: 'Coordinate effortlessly with team members stuck in the standard 60-minute industrial world.',
          deliverables: ['Interactive Web Tool', 'CLI terminal script (Node.js)', 'Quick reference conversion card (PDF)']
        },
        {
          id: 'revenue-system',
          number: '05',
          title: 'The 90/9/1 Sovereign Revenue Framework',
          tag: 'Economic Blueprint',
          summary: 'The operational blueprint that powers single-operator micro-SaaS and digital sovereignty.',
          benefit: 'Stop building endless dormant modules. Learn to direct 90% of your energy into one high-leverage revenue asset.',
          deliverables: ['Revenue Architecture Notion Board', 'Pricing & packaging matrix', 'Client boundary scripts']
        },
        {
          id: 'sovereign-dashboard',
          number: '06',
          title: 'The Sovereign Notion Operating System',
          tag: 'Turnkey Workspace',
          summary: 'Production-ready Notion workspace pre-configured with the 9-Cycle daily tracker and Apex focus logs.',
          benefit: 'Deploy your entire sovereign life in under 60 seconds with our one-click Notion template duplicate link.',
          deliverables: ['Notion Template (1-Click Install)', 'Obsidian Markdown vault export', 'Setup walkthrough video']
        }
      ]
    },
    pricing: {
      badge: 'THE NO-BRAINER OFFER',
      title: 'Synchronise Your Time. Own Your Life.',
      subtitle: 'One single payment of twenty-seven dollars. No recurring traps. No monthly subscriptions.',
      regularPrice: 197,
      salePrice: 27,
      billingNote: 'One-time payment of $27 USD. Instant lifetime access to all 6 modules & future updates.',
      includedChecklist: [
        'Instant download of the complete Dragon 9 toolkit',
        'Live Dragon 9 Desktop Engine & Widget',
        '9-Cycle Sovereign Calendar (Google & Notion)',
        'Apex Ritual Protocols & Neuro-priming audio stems',
        'Industrial-to-D9 Time Converter',
        'Lotus Piano & 432 Hz Frequency Healer',
        'The Horizon Engine (Complimentary Hero Giveaway — $0)',
        '30-day zero-risk sovereign money-back guarantee'
      ],
      guaranteeSummary: 'If Dragon 9 does not reclaim at least 10 hours of wasted focus in your first week, email us for an instant, no-questions-asked refund.',
      ctaText: 'Synchronise My Time Now — $27'
    },
    faq: {
      badge: 'OBJECTIONS ANSWERED',
      title: 'Questions The Salesman Loves To Answer',
      subtitle: 'Everything you need to know before joining the sovereign time revolution.',
      items: [
        {
          question: 'Why twenty-seven dollars instead of a monthly subscription?',
          answer: 'Because subscriptions are another form of industrial entrapment designed to extract value perpetually. Sovereign operators believe in one-time, high-value transactions between free individuals.',
          category: 'System'
        },
        {
          question: 'What if my boss or clients are on standard time?',
          answer: 'Dragon 9 includes the Industrial-to-D9 Time Converter and Google Calendar bridge. You work internally on your 54-minute bio-rhythm while effortlessly presenting standard timestamps to the outside world.',
          category: 'Compatibility'
        },
        {
          question: 'What happens immediately after I pay $27?',
          answer: 'You are redirected instantly to your private download vault containing the full source code, Notion templates, desktop widgets, audio stems, and guides. You also receive an immediate confirmation email with backup download links.',
          category: 'Access'
        },
        {
          question: 'Is there a money-back guarantee?',
          answer: 'Yes. Try Dragon 9 for 30 full days. If it does not fundamentally transform your daily output and eliminate afternoon brain fog, simply email us for a full 100% refund.',
          category: 'Guarantee'
        }
      ]
    },
    guarantee: {
      title: 'The 30-Day Zero-Risk Sovereign Pledge',
      description: 'Test Dragon 9 for 30 cycles. If you don\'t gain back at least 20 hours of focused creative clarity, keep the toolkit and get every penny back.',
      badge: '100% RISK-FREE'
    },
    footer: {
      tagline: 'Dragon 9: Synchronise Time. The best time you will forever spend.',
      legal: '© 2026 Dragon 9 / Fluid Motion TV. All rights reserved.'
    }
  }
};
