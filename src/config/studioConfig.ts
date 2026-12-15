export interface TrainingProgram {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  focusTags: string[]
  image: string
  imageAlt: string
  featured?: boolean
}

export interface FacilityFeature {
  id: string
  code: string
  title: string
  description: string
}

export interface FacilitySlide {
  id: string
  title: string
  zoneLabel: string
  caption: string
  image: string
  alt: string
}

export interface MembershipPlan {
  id: string
  name: 'Monthly' | 'Quarterly' | 'Annual'
  durationLabel: string
  priceDisplay: string
  description: string
  features: string[]
  featured?: boolean
  ctaLabel: string
}

export interface TrainerProfile {
  id: string
  name: string
  specialization: string
  qualifications: string
  bio: string
  image: string
}

export interface GalleryPhoto {
  id: string
  src: string
  alt: string
  title: string
  category: string
  spanClass: string
}

export interface Testimonial {
  id: string
  name: string
  quote: string
  source: string
}

export interface FaqEntry {
  id: string
  question: string
  answer: string
}

export interface StudioConfig {
  demoMode: boolean
  demoBannerText: string
  businessName: string
  brandMark: string
  brandSubLabel: string
  category: string
  branding: {
    colors: {
      primaryBg: string
      secondaryBg: string
      elevatedSurface: string
      accent: string
      primaryText: string
      secondaryText: string
      border: string
    }
    fonts: {
      display: string
      body: string
    }
  }
  contact: {
    phoneDisplay: string
    phoneHref: string
    whatsappRaw: string
    addressLine: string
    landmark: string
    cityStateCountry: string
    fullAddress: string
    googleMapsUrl: string
    operatingHoursNote: string
    operatingHoursVerified: boolean
    isProvisional: boolean
  }
  social: {
    instagram: string
    youtube: string
  }
  hero: {
    eyebrow: string
    headlineLine1: string
    headlineLine2: string
    headlineHighlight: string
    supportingStatement: string
    description: string
    primaryCta: string
    secondaryCta: string
    image: string
    imageAlt: string
  }
  marqueeItems: string[]
  about: {
    headingLine1: string
    headingLine2: string
    description: string
    secondaryNote: string
    image: string
    imageAlt: string
    highlights: { label: string; detail: string }[]
  }
  programs: {
    provisionalNote: string
    items: TrainingProgram[]
  }
  facilities: {
    provisionalNote: string
    features: FacilityFeature[]
    slides: FacilitySlide[]
  }
  membership: {
    headingLine1: string
    headingLine2: string
    subcopy: string
    plans: MembershipPlan[]
  }
  trainers: {
    isVerified: boolean
    items: TrainerProfile[]
  }
  gallery: {
    conceptNotice: string
    items: GalleryPhoto[]
  }
  testimonials: {
    isVerified: boolean
    items: Testimonial[]
  }
  faqs: FaqEntry[]
  seo: {
    siteUrl: string
    title: string
    description: string
    keywords: string[]
    allowIndexing: boolean
  }
  visibility: {
    showMarquee: boolean
    showAbout: boolean
    showPrograms: boolean
    showFacilities: boolean
    showMembership: boolean
    showTrainers: boolean
    showBmiCalculator: boolean
    showGallery: boolean
    showTestimonials: boolean
    showFinalCta: boolean
    showFaq: boolean
    showStickyMobileBar: boolean
  }
}

const isDemo = (import.meta.env.VITE_DEMO_MODE ?? 'true') !== 'false'
const phoneDisplay = import.meta.env.VITE_STUDIO_PHONE || '+91 77022 97173'
const whatsappRaw = (import.meta.env.VITE_WHATSAPP_NUMBER || '917702297173').replace(/[^\d]/g, '')
const siteUrl = import.meta.env.VITE_SITE_URL || 'https://deadlift-fitness-studio.vercel.app'

export const studioConfig: StudioConfig = {
  demoMode: isDemo,
  demoBannerText:
    'Unofficial website concept prepared for Deadlift Fitness Studio (Safilguda, Malkajgiri). Services, hours, pricing, and imagery await owner confirmation.',
  businessName: 'Deadlift Fitness Studio',
  brandMark: 'DEADLIFT',
  brandSubLabel: 'FITNESS STUDIO',
  category: 'Gym and Fitness Studio',
  branding: {
    colors: {
      primaryBg: '#080808',
      secondaryBg: '#101010',
      elevatedSurface: '#181818',
      accent: '#D4FF00',
      primaryText: '#F5F5F0',
      secondaryText: '#A3A3A3',
      border: '#272727',
    },
    fonts: {
      display: 'Anton',
      body: 'Manrope',
    },
  },
  contact: {
    phoneDisplay,
    phoneHref: `tel:+${whatsappRaw}`,
    whatsappRaw,
    addressLine: 'Safilguda, Malkajgiri',
    landmark: 'Above Lucid Diagnostic',
    cityStateCountry: 'Hyderabad, Telangana, India',
    fullAddress: 'Above Lucid Diagnostic, Safilguda, Malkajgiri, Hyderabad, Telangana, India',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Lucid+Diagnostic+Safilguda+Malkajgiri+Hyderabad',
    operatingHoursNote: 'Operating hours pending owner verification — enquire via call or WhatsApp.',
    operatingHoursVerified: false,
    isProvisional: true,
  },
  social: {
    instagram: '',
    youtube: '',
  },
  hero: {
    eyebrow: 'DEADLIFT FITNESS STUDIO — HYDERABAD',
    headlineLine1: 'BUILT TO',
    headlineLine2: 'BREAK',
    headlineHighlight: 'LIMITS.',
    supportingStatement: 'YOUR BODY. YOUR RULES. YOUR LEGACY.',
    description:
      'Discover a stronger version of yourself. Train with purpose, build confidence and make every workout count.',
    primaryCta: 'EXPLORE MEMBERSHIP',
    secondaryCta: 'DISCOVER THE STUDIO',
    image: '/images/hero-barbell.jpg',
    imageAlt: 'Athlete lifting a heavy loaded barbell under dramatic dark studio lighting (concept photography)',
  },
  marqueeItems: [
    'STRENGTH',
    'DISCIPLINE',
    'CONSISTENCY',
    'PERFORMANCE',
    'TRANSFORMATION',
  ],
  about: {
    headingLine1: 'MORE THAN',
    headingLine2: 'JUST A GYM.',
    description:
      'Deadlift Fitness Studio in Safilguda, Malkajgiri is conceived as a focused strength and conditioning space for first-time lifters, working professionals, students, and experienced athletes alike. Every zone is structured around purposeful training without distractions.',
    secondaryNote:
      'Whether you are stepping under a barbell for the first time or pushing progressive overload, consistent coaching habits and disciplined fundamentals come first.',
    image: '/images/about-weights.jpg',
    imageAlt: 'Dramatic dark lighting across aligned commercial dumbbells (concept photography)',
    highlights: [
      {
        label: 'Focused Training Floor',
        detail: 'Purpose-built layout for barbell strength, free weights, and conditioning.',
      },
      {
        label: 'Beginner to Experienced',
        detail: 'Welcoming environment designed for clear progression at every level.',
      },
      {
        label: 'Central Safilguda Access',
        detail: 'Positioned above Lucid Diagnostic for easy neighbourhood commutes.',
      },
    ],
  },
  programs: {
    provisionalNote:
      'Provisional training categories prepared for owner confirmation prior to final publication.',
    items: [
      {
        id: 'strength-training',
        number: '01',
        title: 'STRENGTH TRAINING',
        subtitle: 'Foundational Barbell & Compound Lifts',
        description:
          'Progressive squat, hinge, press, and pull programming built around safe mechanics and measurable load progression.',
        focusTags: ['Barbell Mechanics', 'Progressive Overload'],
        image: '/images/strength-plates.jpg',
        imageAlt: 'Close-up of heavy cast-iron barbell weight plates and steel collar (concept photography)',
        featured: true,
      },
      {
        id: 'functional-fitness',
        number: '02',
        title: 'FUNCTIONAL FITNESS',
        subtitle: 'Athletic Carry, Core & Mobility',
        description:
          'Multi-planar kettlebell, suspension, and conditioning sessions built to support real-world stamina and joint resilience.',
        focusTags: ['Kettlebells', 'Core Stability'],
        image: '/images/functional-kettlebell.jpg',
        imageAlt: 'Cast-iron kettlebells lined along a dark gym floor (concept photography)',
      },
      {
        id: 'cardio-training',
        number: '03',
        title: 'CARDIO TRAINING',
        subtitle: 'Endurance & Metabolic Conditioning',
        description:
          'Structured aerobic intervals and steady-state conditioning designed to improve cardiovascular capacity and work output.',
        focusTags: ['Stamina', 'Interval Pacing'],
        image: '/images/cardio-treadmill.jpg',
        imageAlt: 'Motion shot of treadmill running session in gym (concept photography)',
      },
      {
        id: 'personal-training',
        number: '04',
        title: 'PERSONAL TRAINING',
        subtitle: 'One-to-One Coaching Enquiries',
        description:
          'Dedicated session guidance tailored to technique refinement, accountability, and individualized weekly pacing.',
        focusTags: ['Form Cues', 'Custom Splits'],
        image: '/images/personal-trx.jpg',
        imageAlt: 'Athlete performing suspension strap training in studio lighting (concept photography)',
      },
      {
        id: 'weight-management',
        number: '05',
        title: 'WEIGHT MANAGEMENT',
        subtitle: 'Sustainable Conditioning & Habits',
        description:
          'Balanced resistance work paired with steady movement targets to support healthy body composition over time.',
        focusTags: ['Consistency', 'Metabolic Work'],
        image: '/images/weight-barbell-bw.jpg',
        imageAlt: 'High-contrast monochrome photo of athlete gripping barbell across shoulders (concept photography)',
      },
      {
        id: 'muscle-building',
        number: '06',
        title: 'MUSCLE BUILDING',
        subtitle: 'Hypertrophy & Volume Splits',
        description:
          'Targeted upper/lower and push/pull/legs resistance work using free weights and controlled tempo execution.',
        focusTags: ['Hypertrophy', 'Free Weights'],
        image: '/images/muscle-rack.jpg',
        imageAlt: 'Moody spotlight across heavy black dumbbell rack (concept photography)',
        featured: true,
      },
    ],
  },
  facilities: {
    provisionalNote:
      'Provisional facility overview pending owner verification. Concept imagery shown does not depict actual studio equipment.',
    features: [
      {
        id: 'strength-eq',
        code: 'ZONE 01',
        title: 'Strength Training Equipment',
        description: 'Dedicated racks, Olympic bars, and plate-loaded stations for structured lifts.',
      },
      {
        id: 'free-weights',
        code: 'ZONE 02',
        title: 'Free Weights Floor',
        description: 'Full run of dumbbells, barbells, and adjustable benches for compound and isolation work.',
      },
      {
        id: 'cardio-machines',
        code: 'ZONE 03',
        title: 'Cardio Conditioning',
        description: 'Treadmills and aerobic stations supporting warm-ups and interval blocks.',
      },
      {
        id: 'functional-zone',
        code: 'ZONE 04',
        title: 'Functional Training Zone',
        description: 'Open turf/mat space for kettlebells, mobility drills, and core conditioning.',
      },
      {
        id: 'pt-support',
        code: 'ZONE 05',
        title: 'Personal Training Support',
        description: 'Structured coaching guidance available on enquiry for beginners and lifters.',
      },
      {
        id: 'changing-rooms',
        code: 'ZONE 06',
        title: 'Changing Facilities',
        description: 'Clean, convenient member prep and storage essentials (details to be verified).',
      },
    ],
    slides: [
      {
        id: 'slide-1',
        title: 'Strength & Deadlift Platform',
        zoneLabel: 'ZONE 01 · BARBELL FLOOR',
        caption: 'Concept visual illustrating dedicated heavy barbell training atmosphere.',
        image: '/images/facility-barbell-floor.jpg',
        alt: 'Loaded barbell plates on dark gym rubber flooring (concept image)',
      },
      {
        id: 'slide-2',
        title: 'Free Weights & Dumbbell Bay',
        zoneLabel: 'ZONE 02 · FREE WEIGHTS',
        caption: 'Concept visual illustrating organized commercial dumbbell progression.',
        image: '/images/facility-dumbbells.jpg',
        alt: 'Commercial rubber dumbbells arranged on multi-tier gym rack (concept image)',
      },
      {
        id: 'slide-3',
        title: 'Functional & Kettlebell Area',
        zoneLabel: 'ZONE 03 · FUNCTIONAL',
        caption: 'Concept visual illustrating cast-iron kettlebells on protective mat flooring.',
        image: '/images/facility-kettlebell-20kg.jpg',
        alt: 'Heavy 20kg cast-iron kettlebell on interlocking black gym floor (concept image)',
      },
      {
        id: 'slide-4',
        title: 'Cardio & Endurance Line',
        zoneLabel: 'ZONE 04 · CONDITIONING',
        caption: 'Concept visual illustrating dedicated treadmill and stamina zone.',
        image: '/images/cardio-treadmill.jpg',
        alt: 'Active treadmill cardio conditioning session (concept image)',
      },
    ],
  },
  membership: {
    headingLine1: 'INVEST IN',
    headingLine2: 'YOURSELF.',
    subcopy:
      'Transparent membership durations tailored to your training commitment. Final fee schedules are shared directly upon enquiry until verified by studio management.',
    plans: [
      {
        id: 'monthly',
        name: 'Monthly',
        durationLabel: '01 MONTH ACCESS',
        priceDisplay: 'ENQUIRE FOR PRICING',
        description: 'Flexible month-to-month access ideal for starting your routine or short stays in Safilguda.',
        features: [
          'Full training floor & free weights access',
          'Strength & cardio zones included',
          'Flexible monthly renewal',
        ],
        ctaLabel: 'ENQUIRE MONTHLY',
      },
      {
        id: 'quarterly',
        name: 'Quarterly',
        durationLabel: '03 MONTHS COMMITMENT',
        priceDisplay: 'ENQUIRE FOR PRICING',
        description: 'Built for establishing measurable strength progression and consistent 12-week habits.',
        features: [
          'Full training floor & functional zone access',
          'Structured 12-week consistency rhythm',
          'Enquire about orientation support',
        ],
        featured: true,
        ctaLabel: 'ENQUIRE QUARTERLY',
      },
      {
        id: 'annual',
        name: 'Annual',
        durationLabel: '12 MONTHS COMMITMENT',
        priceDisplay: 'ENQUIRE FOR PRICING',
        description: 'Designed for dedicated year-round training and long-term athletic lifestyle goals.',
        features: [
          'Full year-round studio floor access',
          'Strength, cardio & functional zones',
          'Enquire for long-term plan details',
        ],
        ctaLabel: 'ENQUIRE ANNUAL',
      },
    ],
  },
  trainers: {
    isVerified: false,
    items: [],
  },
  gallery: {
    conceptNotice:
      'Licensed concept fitness photography shown for demonstration. Replace with verified interior photographs of Deadlift Fitness Studio (Safilguda) prior to public launch.',
    items: [
      {
        id: 'gal-1',
        src: '/images/hero-barbell.jpg',
        alt: 'Athlete performing heavy barbell squat under dramatic overhead gym lighting (concept image)',
        title: 'Heavy Barbell Focus',
        category: 'Strength Floor',
        spanClass: 'md:col-span-7 md:row-span-2',
      },
      {
        id: 'gal-2',
        src: '/images/about-weights.jpg',
        alt: 'Rim-lit dumbbell rack in dark training room (concept image)',
        title: 'Precision Free Weights',
        category: 'Equipment',
        spanClass: 'md:col-span-5',
      },
      {
        id: 'gal-3',
        src: '/images/functional-kettlebell.jpg',
        alt: 'Row of cast-iron kettlebells on dark gym mat (concept image)',
        title: 'Functional Conditioning',
        category: 'Turf & Tools',
        spanClass: 'md:col-span-5',
      },
      {
        id: 'gal-4',
        src: '/images/weight-barbell-bw.jpg',
        alt: 'Monochrome close-up of athlete holding steel barbell across upper back (concept image)',
        title: 'Built For Grit',
        category: 'Atmosphere',
        spanClass: 'md:col-span-4',
      },
      {
        id: 'gal-5',
        src: '/images/muscle-rack.jpg',
        alt: 'Heavy dumbbells racked under warm gym lighting (concept image)',
        title: 'Progressive Iron',
        category: 'Free Weights',
        spanClass: 'md:col-span-4',
      },
      {
        id: 'gal-6',
        src: '/images/personal-trx.jpg',
        alt: 'Athlete training with suspension straps in gym (concept image)',
        title: 'Guided Training',
        category: 'Coaching',
        spanClass: 'md:col-span-4',
      },
    ],
  },
  testimonials: {
    isVerified: false,
    items: [],
  },
  faqs: [
    {
      id: 'faq-1',
      question: 'What membership options are available?',
      answer:
        'Provisional membership structures include Monthly, Quarterly, and Annual options. Please submit an enquiry or contact the studio directly to confirm current plans and fees.',
    },
    {
      id: 'faq-2',
      question: 'Is the gym suitable for beginners?',
      answer:
        'Yes—the studio concept is designed to welcome beginners alongside experienced lifters. Contact the team directly to discuss beginner orientation and guidance options.',
    },
    {
      id: 'faq-3',
      question: 'Is personal training available?',
      answer:
        'Personal training availability, trainer schedules, and one-to-one coaching rates are subject to owner confirmation. Reach out via the enquiry form or phone to check availability.',
    },
    {
      id: 'faq-4',
      question: 'What are the gym timings?',
      answer:
        'Operating hours (morning and evening batches, plus Sunday timings) are pending verification from the studio owner. Please call or message +91 77022 97173 to confirm current timings.',
    },
    {
      id: 'faq-5',
      question: 'Where is the studio located?',
      answer:
        'Deadlift Fitness Studio is located in Safilguda, Malkajgiri, Hyderabad, Telangana (Above Lucid Diagnostic). Use the Google Maps Directions button in the Contact section to navigate.',
    },
    {
      id: 'faq-6',
      question: 'How can I enquire about membership?',
      answer:
        'Use the Membership Enquiry form on this page (or click Join Now) to format a WhatsApp enquiry message, or call +91 77022 97173 directly.',
    },
    {
      id: 'faq-7',
      question: 'Are trial sessions available?',
      answer:
        'Trial pass availability and walk-in visit policies vary by studio management. Please contact Deadlift Fitness Studio directly to ask about visiting or trying a session.',
    },
  ],
  seo: {
    siteUrl,
    title: 'Deadlift Fitness Studio | Gym & Strength Training in Safilguda, Malkajgiri, Hyderabad',
    description:
      'Deadlift Fitness Studio in Safilguda, Malkajgiri, Hyderabad (Above Lucid Diagnostic). Explore strength training, functional fitness, and membership enquiries.',
    keywords: [
      'Gym in Safilguda',
      'Fitness studio in Malkajgiri',
      'Gym in Hyderabad',
      'Fitness training in Safilguda',
      'Strength training in Malkajgiri',
    ],
    allowIndexing: !isDemo,
  },
  visibility: {
    showMarquee: true,
    showAbout: true,
    showPrograms: true,
    showFacilities: true,
    showMembership: true,
    showTrainers: false,
    showBmiCalculator: true,
    showGallery: true,
    showTestimonials: false,
    showFinalCta: true,
    showFaq: true,
    showStickyMobileBar: true,
  },
}
