export interface Venture {
  id: string;
  name: string;
  legalName: string;
  role: string;
  sector: string;
  shortSector: string;
  description: string;
  areasOfFocus: string[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export interface ExpertiseArea {
  title: string;
  summary: string;
  detail: string;
  exampleLabel: string;
  linkHref?: string;
  linkText?: string;
}

export interface SpeakingTopic {
  title: string;
  audience: string;
  description: string;
}

export interface PastEngagement {
  id: string;
  title: string;
  organiser: string;
  summary: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export interface MediaItem {
  id: string;
  src: string;
  title: string;
  category: 'Speaking' | 'Business' | 'Dubai & GITEX' | 'Community';
  location: string;
  description: string;
  objectPosition: string;
}

export const siteData = {
  personal: {
    fullName: 'Muneer KH',
    heroHeading: 'Entrepreneur and business leader in manufacturing and technology',
    heroDescription:
      'I lead NEOM Panels, an engineered wood panel business, and oversee finance at Infinio Technology Solutions. Through DAOZ AI Labs and my workshops, I help business owners and teams explore how AI can support their day-to-day work.',
    footerBio:
      'Muneer KH is the Managing Director of NEOM Panels, Chief Financial Officer of Infinio Technology Solutions, Director at DAOZ AI Labs, and Founder of Flexon Sports Foundation.',
    heroPortrait: '/Imgs/Muneer_Hero_Premium.png',
    studioPortrait: '/Imgs/Muneer5.jpg',
    aboutPhoto: '/photos/muneer-class.jpg',
    speakingPhoto: '/photos/muneer-msme.jpg',
    teamPhoto: '/photos/muneer-ciasl.jpg',
    dubaiPhoto: '/Imgs/Muneer2.jpg',
  },

  navigation: [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Ventures', href: '/ventures' },
    { name: 'Expertise', href: '/expertise' },
    { name: 'Speaking', href: '/thought-leadership' },
    { name: 'Gallery', href: '/media' },
    { name: 'Contact', href: '/contact' },
  ],

  socialLinks: {
    linkedin: 'https://linkedin.com/in/muneer-kh',
    facebook: 'https://www.facebook.com/muneer.kh.975562',
    whatsapp: 'https://wa.me/919745450618',
    whatsappDisplay: '+91 97454 50618',
    email: 'mailto:muneerkh786@gmail.com',
    emailAddress: 'muneerkh786@gmail.com',
  },

  trustBadges: [
    'NEOM Panels',
    'Infinio Technology Solutions',
    'DAOZ AI Labs',
    'Flexon Sports Foundation',
    'KSUM',
    'BNI',
    'GITEX GLOBAL 2025',
  ],

  ventures: [
    {
      id: 'neom-panels',
      name: 'NEOM Panels',
      legalName: 'Neom Panels Private Limited',
      role: 'Managing Director',
      sector: 'Engineered Wood Manufacturing',
      shortSector: 'Manufacturing',
      description:
        'Leads an engineered wood panel business serving the furniture, interiors, and construction sectors, with a focus on production quality and dealer relationships.',
      areasOfFocus: [
        'Manufacturing operations',
        'Product quality',
        'B2B distribution',
      ],
      ctaLabel: 'Explore NEOM Panels',
      image: '/carosel/1.png',
      imageAlt: 'NEOM Panels',
      objectPosition: 'center 25%',
    },
    {
      id: 'infinio-tech',
      name: 'Infinio Technology Solutions',
      legalName: 'Infinio Technology Solutions',
      role: 'Chief Financial Officer',
      sector: 'Technology Services',
      shortSector: 'Technology Services',
      description:
        'Oversees finance at Infinio, which works with organisations on software development, training programmes, and marketing and creative services.',
      areasOfFocus: [
        'Financial planning',
        'Supporting business growth',
      ],
      ctaLabel: 'Explore Infinio Technology Solutions',
      image: '/photos/muneer-ciasl.jpg',
      imageAlt: 'Muneer KH with the Infinio Technology Solutions team at the CIASL office',
      objectPosition: 'center 30%',
    },
    {
      id: 'daoz-ai',
      name: 'DAOZ AI Labs',
      legalName: 'DAOZ AI Labs',
      role: 'Director',
      sector: 'Applied AI & Analytics',
      shortSector: 'Applied AI',
      description:
        'Works on AI and analytics initiatives that help businesses automate routine work and use data to make better decisions.',
      areasOfFocus: [
        'AI adoption',
        'Workflow automation',
        'Business analytics',
      ],
      ctaLabel: 'Explore DAOZ AI Labs',
      image: '/photos/muneer-msme.jpg',
      imageAlt: 'Muneer KH leading an AI session at the MSME Clinic',
      objectPosition: '58% 25%',
    },
    {
      id: 'flexon-sports',
      name: 'Flexon Sports Foundation',
      legalName: 'Flexon Sports Foundation',
      role: 'Founder',
      sector: 'Youth Sports & Community',
      shortSector: 'Youth Sports',
      description:
        'Founded a community sports initiative that creates opportunities for young people to participate in sport and develop teamwork and leadership skills.',
      areasOfFocus: [
        'Youth participation',
        'Sports programmes',
        'Community engagement',
      ],
      ctaLabel: 'Explore Flexon Sports Foundation',
      image: '/photos/bni.jpg',
      imageAlt: 'Muneer KH at a community and business gathering',
      objectPosition: 'center 22%',
    },
  ] as Venture[],

  expertise: [
    {
      title: 'Manufacturing & Operations',
      summary:
        'Manufacturing operations, product quality, supplier coordination, and dealer relationships.',
      detail:
        'At NEOM Panels, my work centres on running engineered wood panel production, maintaining consistent product quality, coordinating with suppliers, and building reliable B2B dealer relationships across furniture, interiors, and construction markets.',
      exampleLabel: 'Example: NEOM Panels',
    },
    {
      title: 'Finance & Business Growth',
      summary:
        'Financial planning and decision-making as a technology company grows.',
      detail:
        'As Chief Financial Officer at Infinio Technology Solutions, I bring financial planning, budgeting discipline, and commercial oversight to decisions across software development, training programmes, and marketing and creative services.',
      exampleLabel: 'Example: Infinio Technology Solutions',
    },
    {
      title: 'AI for Small Businesses',
      summary:
        'Identifying routine tasks where AI and automation can help, and using analytics to make business information easier to act on.',
      detail:
        'Through DAOZ AI Labs and workshops such as the MSME Clinic under the RAMP initiative, I help business owners evaluate practical AI tools, automate repetitive operational work, and turn everyday business data into clear decisions.',
      exampleLabel: 'Example: DAOZ AI Labs & MSME Clinic',
    },
    {
      title: 'Speaking & Workshops',
      summary:
        'Sessions for business owners, founders, and corporate teams on AI, digital presence, and business growth.',
      detail:
        'I run practical talks and workshops—including the MSME Clinic under the RAMP initiative and the Super SBI 2.0 Engagement Programme—focused on steps participants can apply directly inside their own organisations.',
      exampleLabel: 'Example: MSME Clinic & Super SBI 2.0',
      linkHref: '/thought-leadership',
      linkText: 'View Speaking & Workshops',
    },
  ] as ExpertiseArea[],

  speaking: {
    homeBody:
      'I speak to business owners, founders, and corporate teams about practical AI adoption, business growth, and manufacturing operations.',
    pageIntro:
      'I run talks and workshops for business owners, founders, and corporate teams. My sessions draw on my work in manufacturing, finance, and technology and focus on what participants can use in their own organisations.',
    topics: [
      {
        title: 'Practical AI for MSMEs',
        audience: 'For small-business owners and operations teams.',
        description:
          'Participants learn how to identify a routine task worth testing with AI and decide whether the result is useful enough to adopt.',
      },
      {
        title: 'Digital Presence & Customer Journeys',
        audience: 'For business owners and customer-facing teams.',
        description:
          'Participants map how customers find, evaluate, and contact a business and identify where the experience can be improved.',
      },
      {
        title: 'Growing a Manufacturing Business',
        audience: 'For manufacturing entrepreneurs and managers.',
        description:
          'Participants examine how to maintain product quality, manage costs, and build dealer relationships as operations grow.',
      },
    ] as SpeakingTopic[],
    pastEngagements: [
      {
        id: 'msme-clinic',
        title: 'MSME Clinic | AI for MSMEs',
        organiser: 'Department of Industries & Commerce, Government of Kerala',
        summary:
          'A session on practical applications of AI for MSMEs under the RAMP initiative.',
        image: '/photos/muneer-msme.jpg',
        imageAlt: 'Muneer KH speaking at the MSME Clinic on AI for MSMEs',
        objectPosition: '60% 22%',
      },
      {
        id: 'super-sbi',
        title: 'Super SBI 2.0 Engagement Programme',
        organiser: 'State Bank of India (RBO-5)',
        summary:
          'A session on digital presence, customer journeys, and business growth.',
        image: '/photos/muneer-class.jpg',
        imageAlt: 'Muneer KH presenting at the Super SBI 2.0 Engagement Programme',
        objectPosition: 'center 20%',
      },
    ] as PastEngagement[],
  },

  media: [
    {
      id: 'msme-ai',
      src: '/photos/muneer-msme.jpg',
      title: 'MSME Clinic | AI for MSMEs',
      category: 'Speaking',
      location: 'Department of Industries & Commerce, Government of Kerala',
      description:
        'Muneer KH leading a session on practical applications of AI for MSMEs under the RAMP initiative.',
      objectPosition: '60% 22%',
    },
    {
      id: 'sbi-session',
      src: '/photos/muneer-class.jpg',
      title: 'Super SBI 2.0 Engagement Programme',
      category: 'Speaking',
      location: 'State Bank of India (RBO-5)',
      description:
        'Muneer KH presenting on digital presence, customer journeys, and business growth.',
      objectPosition: 'center 20%',
    },
    {
      id: 'gitex-2025',
      src: '/Imgs/Muneer3.jpg',
      title: 'GITEX GLOBAL 2025',
      category: 'Dubai & GITEX',
      location: 'Dubai World Trade Centre, UAE',
      description:
        'Muneer KH attending GITEX GLOBAL 2025 in Dubai.',
      objectPosition: '66% 18%',
    },
    {
      id: 'ciasl-team',
      src: '/photos/muneer-ciasl.jpg',
      title: 'Infinio Technology Solutions Team',
      category: 'Business',
      location: 'CIASL Office, Kochi',
      description:
        'Muneer KH with the Infinio Technology Solutions team at the CIASL office.',
      objectPosition: 'center 25%',
    },
    {
      id: 'ksum-visit',
      src: '/photos/muneer-ksum.jpg',
      title: 'Kerala Startup Mission (KSUM)',
      category: 'Business',
      location: 'KSUM Campus, Kerala',
      description:
        'Muneer KH during a visit to the Kerala Startup Mission campus.',
      objectPosition: 'center 25%',
    },
    {
      id: 'bni-chapter',
      src: '/photos/bni.jpg',
      title: 'BNI Chapter Meeting',
      category: 'Business',
      location: 'BNI',
      description:
        'Muneer KH attending a BNI chapter meeting with fellow business owners.',
      objectPosition: 'center 22%',
    },
    {
      id: 'msme-clinic-panel',
      src: '/photos/gp-msme-panel.jpg',
      title: 'MSME Clinic (RAMP Initiative)',
      category: 'Speaking',
      location: 'Kerala, India',
      description:
        'Muneer KH with fellow organisers at the MSME Clinic under the RAMP initiative.',
      objectPosition: 'center 22%',
    },
    {
      id: 'campus-cohort',
      src: '/photos/gp-campus-cohort.jpg',
      title: 'Workshop & Training Cohort',
      category: 'Speaking',
      location: 'India',
      description:
        'Muneer KH with participants following a training and mentorship session.',
      objectPosition: 'center 35%',
    },
    {
      id: 'nvig-visit',
      src: '/photos/gp-nvig-visit.jpg',
      title: 'NVIG IT Solutions Office Visit',
      category: 'Business',
      location: 'Bengaluru, India',
      description:
        'Muneer KH with the team at NVIG IT Solutions.',
      objectPosition: 'center 22%',
    },
    {
      id: 'boardroom-session',
      src: '/photos/gp-boardroom.jpg',
      title: 'Executive Strategy Session',
      category: 'Business',
      location: 'Office',
      description:
        'Muneer KH during a business planning and operations meeting.',
      objectPosition: 'center 25%',
    },
    {
      id: 'one-bkc-mumbai',
      src: '/photos/gp-one-bkc.jpg',
      title: 'One BKC Business Visit',
      category: 'Business',
      location: 'Mumbai, India',
      description:
        'Muneer KH with associates at One BKC in Mumbai.',
      objectPosition: 'center 22%',
    },
    {
      id: 'workstation-session',
      src: '/photos/gp-workstation.jpg',
      title: 'Operations & Planning',
      category: 'Business',
      location: 'Office',
      description:
        'Muneer KH working on business operations and technology reviews.',
      objectPosition: 'center 20%',
    },
    {
      id: 'gitex-floor',
      src: '/photos/gitex.jpg',
      title: 'GITEX GLOBAL 2025 Exhibition Floor',
      category: 'Dubai & GITEX',
      location: 'Dubai, UAE',
      description:
        'Muneer KH visiting technology exhibits at GITEX GLOBAL 2025 in Dubai.',
      objectPosition: 'center 25%',
    },
    {
      id: 'dubai-marina',
      src: '/Imgs/Muneer2.jpg',
      title: 'Dubai Marina',
      category: 'Dubai & GITEX',
      location: 'Dubai Marina, UAE',
      description:
        'Muneer KH in Dubai Marina during a business trip to the UAE.',
      objectPosition: '64% 18%',
    },
    {
      id: 'burj-khalifa',
      src: '/photos/wa-portrait.jpg',
      title: 'Downtown Dubai',
      category: 'Dubai & GITEX',
      location: 'Downtown Dubai, UAE',
      description:
        'Muneer KH in Downtown Dubai during a visit to the UAE.',
      objectPosition: 'center 22%',
    },
    {
      id: 'dubai-creek',
      src: '/photos/muneer-dubai.jpg',
      title: 'Dubai Waterfront',
      category: 'Dubai & GITEX',
      location: 'Dubai, UAE',
      description:
        'Muneer KH at the Dubai waterfront.',
      objectPosition: 'center 22%',
    },
    {
      id: 'desai-meet',
      src: '/photos/muneer-desai.jpg',
      title: 'Industry Event',
      category: 'Community',
      location: 'India',
      description:
        'Muneer KH at an industry gathering.',
      objectPosition: 'center 25%',
    },
    {
      id: 'studio-portrait',
      src: '/Imgs/Muneer_Hero_Premium.png',
      title: 'Portrait',
      category: 'Business',
      location: 'Official Portrait',
      description:
        'Portrait of Muneer KH.',
      objectPosition: 'center 15%',
    },
  ] as MediaItem[],
};
