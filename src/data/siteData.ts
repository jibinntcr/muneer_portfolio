export interface Venture {
  id: string;
  name: string;
  legalName: string;
  role: string;
  sector: string;
  shortSector: string;
  description: string;
  vision: string;
  mission: string;
  focusPoints: string[];
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export interface ExpertiseCategory {
  category: string;
  shortDesc: string;
  items: {
    title: string;
    description: string;
  }[];
}

export interface SpeakingTopic {
  title: string;
  desc: string;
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
    greeting: "Hello, I'm Muneer KH",
    headline: 'Building Businesses. Empowering Industries.',
    subtitle: 'Entrepreneur, Business Builder & Industry Advocate',
    heroIntro:
      'Leading multi-sector growth across engineered wood manufacturing, enterprise software, and applied artificial intelligence—building resilient organisations across India and the UAE.',
    bioShort:
      'Entrepreneur, Managing Director at NEOM Panels, CFO at Infinio Technology Solutions, Director at DAOZ AI Labs, and Founder of Flexon Sports Foundation.',
    philosophyQuote:
      'Success is not only about what you build, but the strength of the industries and people you empower along the way.',
    legacyQuote:
      'The real measure of an enterprise is not just its revenue—it is the reliability of its systems, the opportunities it creates, and the trust it earns.',
    aboutManifesto:
      'Entrepreneurship is about turning operational complexity into lasting value—connecting industrial fundamentals with modern technology, financial discipline, and people-first leadership.',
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

  stats: [
    { value: '4+', label: 'Active Ventures' },
    { value: '10+', label: 'Years Leadership' },
    { value: '17+', label: 'Core Capabilities' },
    { value: 'IN & UAE', label: 'Operating Footprint' },
  ],

  trustBadges: [
    'NEOM Panels',
    'Infinio Technology',
    'DAOZ AI Labs',
    'Flexon Sports',
    'KSUM',
    'BNI',
    'GITEX Global',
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
        'Engineered wood panel solutions serving India’s evolving construction, furniture, interior, and industrial sectors.',
      vision:
        'To build one of India’s most trusted and respected panel brands through quality, reliability, innovation, and customer-centricity.',
      mission:
        'To deliver superior panel products that empower builders, designers, and manufacturers, while establishing benchmark standards of durability and ecological responsibility in modern interiors.',
      focusPoints: [
        'State-of-the-art production and quality assurance standards.',
        'Sustainable raw material sourcing and waste reduction techniques.',
        'Nationwide sales, distribution networks, and strategic B2B channel partnerships.',
        'Continuous product development matching modern architectural demands.',
      ],
      image: '/carosel/1.png',
      imageAlt: 'NEOM Panels',
      objectPosition: 'center 25%',
    },
    {
      id: 'infinio-tech',
      name: 'Infinio Technology Solutions',
      legalName: 'Infinio Technology Solutions',
      role: 'Chief Financial Officer',
      sector: 'Enterprise Technology & Software',
      shortSector: 'Enterprise Tech',
      description:
        'A technology company helping organisations embrace digital transformation through software, automation, and intelligent business solutions.',
      vision:
        'To become a preferred technology catalyst that drives growth, efficiency, and intelligence in enterprises globally.',
      mission:
        'To design and deploy enterprise-grade digital systems, custom business software, and integrations that optimize resources, streamline operations, and prepare businesses for future challenges.',
      focusPoints: [
        'Custom enterprise application development and workflow automation.',
        'Robust software integration, database management, and cloud hosting.',
        'Financial systems oversight, pricing models, scaling strategy, and operations.',
        'Empowering small and medium enterprises (SMEs) with cost-effective modern technologies.',
      ],
      image: '/photos/muneer-ciasl.jpg',
      imageAlt: 'Muneer KH with Infinio Technology Solutions team at CIASL Office',
      objectPosition: 'center 30%',
    },
    {
      id: 'daoz-ai',
      name: 'DAOZ AI Labs',
      legalName: 'DAOZ AI Labs',
      role: 'Director',
      sector: 'Artificial Intelligence & Analytics',
      shortSector: 'AI & Analytics',
      description:
        'Artificial intelligence, business intelligence, and emerging technology initiatives that help businesses improve decision-making, efficiency, and competitiveness.',
      vision:
        'To democratize intelligent data processing and predictive systems for real-world business challenges.',
      mission:
        'To construct accessible, secure, and robust AI frameworks that translate complex operational data into actionable strategic insights.',
      focusPoints: [
        'Practical AI integration for operational efficiency and inventory management.',
        'Business intelligence dashboards, predictive metrics, and reporting automation.',
        'Training, workshops, and consulting for business leaders adopting AI systems.',
        'Ethics and security in deploying machine learning algorithms in enterprise operations.',
      ],
      image: '/photos/muneer-msme.jpg',
      imageAlt: 'Muneer KH speaking on Artificial Intelligence for MSMEs',
      objectPosition: '58% 25%',
    },
    {
      id: 'flexon-sports',
      name: 'Flexon Sports Foundation',
      legalName: 'Flexon Sports Foundation',
      role: 'Founder',
      sector: 'Sports & Community Development',
      shortSector: 'Sports & Youth',
      description:
        'A sports and community initiative supporting youth development, leadership, discipline, wellness, and social engagement.',
      vision:
        "To build accessible sports infrastructures and nurturing systems that produce tomorrow's leaders, both on and off the court.",
      mission:
        'To use active sports, structured physical training, and fair athletic competition to instill key life values like integrity, teamwork, and resilience in young minds.',
      focusPoints: [
        'Hosting tournaments, academy programs, and regular fitness initiatives.',
        'Building local community sports centers and open-play fields.',
        'Sponsoring promising young athletes from underprivileged backgrounds.',
        'Developing leadership training modules integrated within team sport curricula.',
      ],
      image: '/photos/bni.jpg',
      imageAlt: 'Muneer KH with community and business leaders',
      objectPosition: 'center 22%',
    },
  ] as Venture[],

  timeline: [
    {
      period: 'Foundation',
      role: 'Operations & Commercial Strategy',
      title: 'Building Ground-Level Business Discipline',
      description:
        'Built deep hands-on expertise in business operations, financial planning, and B2B market development—learning firsthand how supply chains, teams, and customer trust drive sustainable growth.',
    },
    {
      period: 'Expansion',
      role: 'Managing Director & Tech CFO',
      title: 'Scaling Manufacturing & Enterprise Software',
      description:
        'Stepped into executive leadership across both physical industry and digital enterprise—spearheading engineered wood manufacturing at NEOM Panels while steering financial strategy and scale at Infinio Technology Solutions.',
    },
    {
      period: 'Present',
      role: 'Director • Founder • Industry Advocate',
      title: 'Applied AI, MSME Growth & Community Leadership',
      description:
        'Driving practical AI adoption through DAOZ AI Labs, conducting AI and digital growth clinics for MSMEs and banking teams, expanding cross-border partnerships between India and the UAE, and nurturing youth athletics via Flexon Sports Foundation.',
    },
  ],

  coreRealisations: [
    'Strong fundamentals build businesses that endure through every market cycle.',
    'Technology only creates value when it solves real operational problems for real teams.',
    'Lasting leadership is measured by the industries, partners, and communities you elevate.',
  ],

  entrepreneurRoles: [
    {
      title: 'Problem-Solvers',
      description: 'Addressing operational gaps with logic, quality engineering, and client-focused solutions.',
    },
    {
      title: 'Opportunity Creators',
      description: 'Opening channels for raw material partners, startup developers, and logistics systems.',
    },
    {
      title: 'Employers',
      description: 'Providing fair, growth-oriented workplaces that empower teams to refine their talents.',
    },
    {
      title: 'Innovators',
      description: 'Deploying cloud frameworks, analytics dashboards, and automation to streamline operations.',
    },
    {
      title: 'Community Builders',
      description: 'Creating sports facilities and athletic foundations to support local youth fitness.',
    },
  ],

  expertise: [
    {
      category: 'Business Building',
      shortDesc: 'End-to-end venture creation, corporate strategy, scaling, and executive governance.',
      items: [
        {
          title: 'Entrepreneurship',
          description: 'Navigating the full lifecycle from ideation and feasibility studies to resilient revenue generation.',
        },
        {
          title: 'Business Strategy',
          description: 'Developing corporate roadmaps, resource allocation plans, risk mitigation, and market positioning.',
        },
        {
          title: 'Business Development',
          description: 'Identifying market opportunities, crafting value propositions, and securing strategic partnerships.',
        },
        {
          title: 'Scaling & Growth',
          description: 'Managing structural, operational, and financial challenges when scaling from local to national reach.',
        },
        {
          title: 'Leadership & Governance',
          description: 'Aligning executive teams and maintaining transparent, ethical corporate governance frameworks.',
        },
      ],
    },
    {
      category: 'Industry & Operations',
      shortDesc: 'Manufacturing plant leadership, B2B dealer networks, supply chains, and lean operations.',
      items: [
        {
          title: 'Manufacturing Leadership',
          description: 'Overseeing industrial plant setups, machinery sourcing, quality assurance, and safety protocols.',
        },
        {
          title: 'B2B Sales & Distribution',
          description: 'Designing dealer networks, incentive structures, and long-term industrial client relationships.',
        },
        {
          title: 'Supply Chain & Logistics',
          description: 'Optimizing inventory levels, vendor selection, raw material sourcing, and distribution schedules.',
        },
        {
          title: 'Operational Strategy',
          description: 'Deploying lean methodologies to reduce waste, improve yield rates, and optimize plant costs.',
        },
      ],
    },
    {
      category: 'Technology & AI',
      shortDesc: 'Practical AI adoption, executive BI dashboards, cloud migration, and workflow automation.',
      items: [
        {
          title: 'AI for Business',
          description: 'Applying machine learning to forecast demand, streamline customer interactions, and optimize schedules.',
        },
        {
          title: 'Business Intelligence',
          description: 'Building real-time KPI dashboards and analytics pipelines for executive decision support.',
        },
        {
          title: 'Digital Transformation',
          description: 'Migrating legacy workflows to modern cloud infrastructures and collaborative web platforms.',
        },
        {
          title: 'Business Automation',
          description: 'Automating repetitive clerical workflows, invoicing, HR requests, and support operations.',
        },
      ],
    },
    {
      category: 'People & Ecosystems',
      shortDesc: 'High-trust networking, founder mentorship, keynote speaking, and community athletics.',
      items: [
        {
          title: 'Professional Networking',
          description: 'Cultivating genuine, high-trust business relationships through BNI and industry forums.',
        },
        {
          title: 'Mentorship',
          description: 'Guiding young founders, startup operators, and university graduates through early growth stages.',
        },
        {
          title: 'Public Speaking',
          description: 'Delivering practical talks on AI for MSMEs, digital growth, and entrepreneurship.',
        },
        {
          title: 'Community Building',
          description: 'Leading sports, wellness, and local ecosystem initiatives that develop future leaders.',
        },
      ],
    },
  ] as ExpertiseCategory[],

  thoughtLeadership: {
    intro:
      'Muneer shares practical knowledge and real-world lessons drawn from manufacturing, enterprise software, artificial intelligence, leadership, and community building.',
    topics: [
      {
        title: 'Artificial Intelligence for MSMEs & Businesses',
        desc: 'Demystifying AI and selecting practical, high-impact workflows for small and mid-sized businesses.',
      },
      {
        title: 'Entrepreneurship and Startup Growth',
        desc: 'Navigating early scaling phases, financial discipline, market capture, and corporate governance.',
      },
      {
        title: 'Manufacturing and Industrial Development',
        desc: 'Building sustainable supply chains, factory modernization, and quality assurance benchmarks.',
      },
      {
        title: 'Business Strategy and Scaling',
        desc: 'Moving from single-unit operations to multi-region networks while protecting margins and quality.',
      },
      {
        title: 'Digital Transformation & Online Presence',
        desc: 'Practical step-by-step roadmap for modernizing legacy business processes and digital marketing.',
      },
      {
        title: 'Leadership and Personal Growth',
        desc: 'Fostering ownership in executive and operational teams while leading change in traditional sectors.',
      },
      {
        title: 'Business Networking and Relationship Building',
        desc: 'Building high-trust corporate partnerships and referral networks that drive long-term growth.',
      },
      {
        title: 'Future Trends and Innovation',
        desc: 'Understanding the convergence of traditional industry, applied AI, and community development.',
      },
    ] as SpeakingTopic[],
    audiences: [
      'Entrepreneurs & Startup Founders',
      'MSME & SME Business Owners',
      'Manufacturing & Industrial Leaders',
      'Banking & Corporate Teams (e.g., SBI)',
      'University Students & Scholars',
      'Industry & Government Forums',
    ],
    formats: [
      { title: 'Keynote Addresses', desc: 'Opening and closing keynotes for industry conclaves and business summits.' },
      { title: 'MSME & AI Clinics', desc: 'Practical workshops tailored for regional enterprises adopting AI and digital tools.' },
      { title: 'Corporate Training', desc: 'Interactive sessions for banking, sales, and enterprise management teams.' },
      { title: 'Panel Discussions', desc: 'Candid dialogue on industrial scale, technology adoption, and leadership.' },
      { title: 'Founder Mentorship', desc: 'Structured mentoring cohorts for startups and university entrepreneurship cells.' },
      { title: 'Industry Roundtables', desc: 'Collaborative forums bridging manufacturing associations and public initiatives.' },
    ],
  },

  media: [
    {
      id: 'msme-ai',
      src: '/photos/muneer-msme.jpg',
      title: 'MSME Clinic — AI for MSMEs',
      category: 'Speaking',
      location: 'Dept. of Industries & Commerce, Govt. of Kerala',
      description: 'Delivering a dedicated session on Artificial Intelligence for MSMEs under the RAMP initiative.',
      objectPosition: '60% 22%',
    },
    {
      id: 'sbi-session',
      src: '/photos/muneer-class.jpg',
      title: 'Super SBI 2.0 Engagement Programme',
      category: 'Speaking',
      location: 'State Bank of India (RBO-5)',
      description: 'Conducting a practical session on digital presence, customer journeys, and business growth.',
      objectPosition: 'center 20%',
    },
    {
      id: 'ciasl-team',
      src: '/photos/muneer-ciasl.jpg',
      title: 'Infinio Technology Solutions Team',
      category: 'Business',
      location: 'CIASL Office, Kochi',
      description: 'With the Infinio Technology Solutions leadership and engineering team at the CIASL office.',
      objectPosition: 'center 25%',
    },
    {
      id: 'ksum-visit',
      src: '/photos/muneer-ksum.jpg',
      title: 'Kerala Startup Mission (KSUM)',
      category: 'Business',
      location: 'KSUM Campus, Kerala',
      description: 'Engaging with startup ecosystem builders and founders at Kerala Startup Mission.',
      objectPosition: 'center 25%',
    },
    {
      id: 'bni-chapter',
      src: '/photos/bni.jpg',
      title: 'BNI Business Networking',
      category: 'Business',
      location: 'BNI Chapter Meet',
      description: 'Building high-trust business partnerships and referral networks with fellow entrepreneurs.',
      objectPosition: 'center 22%',
    },
    {
      id: 'gitex-2025',
      src: '/Imgs/Muneer3.jpg',
      title: 'GITEX GLOBAL 2025',
      category: 'Dubai & GITEX',
      location: 'Dubai World Trade Centre, UAE',
      description: 'Representing ventures and exploring emerging AI and enterprise technologies at GITEX GLOBAL.',
      objectPosition: '66% 18%',
    },
    {
      id: 'gitex-floor',
      src: '/photos/gitex.jpg',
      title: 'Innovation Showcase at GITEX',
      category: 'Dubai & GITEX',
      location: 'Dubai, UAE',
      description: 'Exploring next-generation technology platforms and global enterprise trends in Dubai.',
      objectPosition: 'center 25%',
    },
    {
      id: 'dubai-marina',
      src: '/Imgs/Muneer2.jpg',
      title: 'Dubai Marina Business Meet',
      category: 'Dubai & GITEX',
      location: 'Dubai Marina, UAE',
      description: 'Cross-border business discussions and industry networking in Dubai.',
      objectPosition: '64% 18%',
    },
    {
      id: 'burj-khalifa',
      src: '/photos/wa-portrait.jpg',
      title: 'Evening in Downtown Dubai',
      category: 'Dubai & GITEX',
      location: 'Downtown Dubai, UAE',
      description: 'International business travel and partner engagements in the UAE.',
      objectPosition: 'center 22%',
    },
    {
      id: 'desai-meet',
      src: '/photos/muneer-desai.jpg',
      title: 'Industry Leadership Interaction',
      category: 'Community',
      location: 'Executive Meet',
      description: 'Exchanging perspectives on enterprise growth and industry collaboration.',
      objectPosition: 'center 25%',
    },
    {
      id: 'dubai-creek',
      src: '/photos/muneer-dubai.jpg',
      title: 'Dubai Waterfront',
      category: 'Dubai & GITEX',
      location: 'Dubai, UAE',
      description: 'Connecting with business associates during UAE market visits.',
      objectPosition: 'center 22%',
    },
    {
      id: 'studio-portrait',
      src: '/Imgs/Muneer_Hero_Premium.png',
      title: 'Executive Studio Portrait',
      category: 'Business',
      location: 'Official Archive',
      description: 'Official executive portrait of Muneer KH.',
      objectPosition: 'center 15%',
    },
  ] as MediaItem[],
};
