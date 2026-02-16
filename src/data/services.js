import { Zap, Search, Lightbulb, Plug, Fan, Bell, Settings, ShieldCheck } from 'lucide-react';

export const servicesData = [
  {
    slug: 'switchboard-upgrades',
    title: 'Switchboard Upgrades',
    icon: Zap,
    shortDescription: 'Bring your home up to modern safety standards',
    coreMessage: {
      heading: 'Your switchboard protects your family.',
      subheading: 'Many older switchboards offer zero electrocution protection. Modern safety switches cut power instantly.',
      question: 'Not sure if your home is protected?',
    },
    mainSection: {
      content: [
        "Most established homes were wired before modern standards existed. Upgrading brings your home up to current protection standards so faults disconnect safely instead of becoming a risk.",
        "Did you know current standards require Type A RCDs? This isn't about adding gadgets. It's about making sure the system protecting you actually works."
      ],
      imagePlaceholder: "Placeholder: Modern switchboard with safety switches"
    },
    secondBlock: {
      title: 'Asbestos Safety',
      content: "Many older boards use asbestos backing - a hazard on its own. Often we can remove this safely as part of the upgrade without needing separate contractors."
    },
    cta: 'Think your switchboard might be outdated?'
  },
  {
    slug: 'fault-finding',
    title: 'Fault Finding',
    icon: Search,
    shortDescription: 'Find the real cause of ongoing electrical issues',
    coreMessage: {
      heading: 'Electrical problems don’t fix themselves.',
      subheading: 'Something keeping tripping? Flickering lights? Guessing wastes time and money.',
      question: 'Want it sorted properly?',
    },
    mainSection: {
      content: [
        "The fault is tested and traced to the source so the actual cause is repaired, not just the symptom.",
        "You’ll know what failed, why it failed, and what it takes to fix it before anything goes ahead."
      ],
      imagePlaceholder: "Placeholder: Electrician using multimeter"
    },
    secondBlock: {
      title: 'Hidden Issues',
      content: "Sometimes it's simple. Sometimes it's hidden wiring or old moisture damage. Either way, you get a clear explanation and only the work required."
    },
    cta: 'Got something electrical playing up?'
  },
  {
    slug: 'lighting-upgrades',
    title: 'Lighting Upgrades',
    icon: Lightbulb,
    shortDescription: 'Make your home comfortable and practical at night',
    coreMessage: {
      heading: 'Practical lighting that suits your home.',
      subheading: 'From LED downlights to feature pendants, the goal is clean lighting that works.',
      question: 'Planning an upgrade?',
    },
    mainSection: {
      content: [
        "Lighting upgrades can be as simple as swapping fittings or installing new layouts.",
        "We assess what works with existing wiring to minimize damage and cost while maximizing impact."
      ],
      imagePlaceholder: "Placeholder: Modern LED downlights in living room"
    },
    secondBlock: {
      title: 'Clean & Tidy',
      content: "No one wants to clean up after a tradie. Floors and furniture are protected, and everything is left spotless."
    },
    cta: 'Need lighting installed or replaced?'
  },
  {
    slug: 'power-points',
    title: 'Power Points',
    icon: Plug,
    shortDescription: 'Add outlets where you actually need them',
    coreMessage: {
      heading: 'Stop running extension leads.',
      subheading: 'Adding or relocating power points makes everyday life easier and safer.',
      question: 'Want it in a better spot?',
    },
    mainSection: {
      content: [
        "Power points can be installed where you actually use appliances, or upgraded to modern styles with USB charging.",
        "Installed neatly so it looks original to the home."
      ],
      imagePlaceholder: "Placeholder: New double power point with USB"
    },
    cta: 'Need a power point where it makes sense?'
  },
  {
    slug: 'ceiling-fans',
    title: 'Ceiling Fans',
    icon: Fan,
    shortDescription: 'Safe compliant cooling that works properly',
    coreMessage: {
      heading: 'Cooling that runs smooth and quiet.',
      subheading: 'Correct placement makes the difference between a fan you rely on and one you never use.',
      question: 'Want a fan that actually cools?',
    },
    mainSection: {
      content: [
        "A fan can often replace an existing light or be positioned for better airflow.",
        "We ensure proper structural support and balance so it runs silently for years."
      ],
      imagePlaceholder: "Placeholder: Modern ceiling fan in bedroom"
    },
    cta: 'Thinking about adding a fan?'
  },
  {
    slug: 'smoke-alarms',
    title: 'Smoke Alarms',
    icon: Bell, // Using Bell as generic alert icon
    shortDescription: 'Meet current safety requirements',
    coreMessage: {
      heading: 'Don’t wait until it’s too late.',
      subheading: 'Current standards require photoelectric alarms replaced every 10 years.',
      question: 'Time to update them?',
    },
    mainSection: {
      content: [
        "Alarms must be interconnected - one goes off, they all go off. This buys you critical time.",
        "We can achieve this with hardwiring or quality RF interconnection in existing homes."
      ],
      imagePlaceholder: "Placeholder: Photoelectric smoke alarm"
    },
    cta: 'Need your smoke alarms updated?'
  },
  {
    slug: 'appliance-installation',
    title: 'Appliance Installation',
    icon: Settings,
    shortDescription: 'Safe connection of hard wired appliances',
    coreMessage: {
      heading: 'Protect your warranty and safety.',
      subheading: 'Hardwired appliances need correct installation to be safe and compliant.',
      question: 'Bought a new oven or cooktop?',
    },
    mainSection: {
      content: [
        "Ovens and cooktops require specific circuit protection. We check the supply before connection.",
        "Installed, tested, and verified working before we leave."
      ],
      imagePlaceholder: "Placeholder: Oven installation"
    },
    cta: 'Need an appliance installed?'
  },
  {
    slug: 'surge-protection',
    title: 'Surge Protection',
    icon: ShieldCheck,
    shortDescription: 'Protect electronics from voltage damage',
    coreMessage: {
      heading: 'Save your electronics from spikes.',
      subheading: 'Modern homes utilize sensitive equipment not built for dirty power.',
      question: 'Want to protect everything at once?',
    },
    mainSection: {
      content: [
        "A surge protection device at the switchboard protects the entire home, not just one outlet.",
        "It sits silently protecting your appliances from grid spikes and storms."
      ],
      imagePlaceholder: "Placeholder: Surge protector in switchboard"
    },
    cta: 'Want to protect your home electronics?'
  }
];
