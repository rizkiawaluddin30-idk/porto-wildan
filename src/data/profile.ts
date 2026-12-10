export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  ongoing?: boolean;
  logo: string;
  logoAlt: string;
  summary: string;
  highlights?: string[];
}

export interface CompetencyPillar {
  title: string;
  items: string[];
}

export interface CertificationItem {
  code: string;
  name: string;
  level: string;
  issuer: string;
  certificateNo: string;
  issued: string;
  validUntil: string;
  status: string;
  image: string;
}

export interface PublicationItem {
  title: string;
  venue: string;
  year: string;
  url?: string;
}

export const profile = {
  name: 'Wildan Musyafa Hadzami',
  credentials: ['CTT', 'CPTT'],
  avatar: './images/wildan-profile.jpg',
  location: 'Jakarta, Indonesia',
  status: 'Assurance VE at PwC Indonesia (EU&R)',
  headline: 'Final-Year Accounting Student · Financial Audit & Indonesian Taxation',
  bio: [
    "Hi, I'm Wildan, a final-year Accounting student and a Financial Audit and Taxation enthusiast. During my academic journey at Universitas Brawijaya, I was involved in the Tax Center FEB UB, particularly in R&D activities, where I enjoyed exploring, learning, and keeping up with the latest developments in taxation.",
    "I have gained hands-on experience as a Tax Volunteer at KPP Singosari and as an intern in the Audit & Assurance Division at RSM Indonesia. Currently, I'm working as an Assurance VE at PwC Indonesia, within the Energy, Utilities & Resources (EU&R) practice, where I continue to learn, gain new experiences, and develop my skills in assurance services.",
  ],
  academic: [
    {
      label: 'University',
      value: 'Universitas Brawijaya',
      detail: 'Faculty of Economics and Business — Accounting',
    },
    {
      label: 'Organization',
      value: 'Tax Center FEB UB',
      detail: 'Research & Development (R&D)',
    },
    {
      label: 'Practice Focus',
      value: 'Energy, Utilities & Resources',
      detail: 'Assurance Services (EU&R)',
    },
  ],
  experiences: [
    {
      company: 'PwC Indonesia',
      role: 'Assurance VE — Energy, Utilities & Resources (EU&R)',
      period: 'Dec 2026 – Present',
      ongoing: true,
      logo: './images/logo-pwc.png',
      logoAlt: 'PwC Indonesia logo',
      summary:
        'Performed assurance procedures and audit fieldwork for clients in the Energy, Utilities & Resources (EU&R) industry, including audit documentation, substantive testing, and internal control testing tailored to industry-specific operations and transactions.',
      highlights: [
        'Performed assurance procedures and audit fieldwork for clients in the Energy, Utilities & Resources (EU&R) industry.',
        'Prepared audit documentation and executed substantive testing and internal control testing tailored to industry-specific operations and transactions.',
      ],
    },
    {
      company: 'RSM Indonesia',
      role: 'Audit & Assurance Intern',
      period: 'Dec 2025 – Apr 2026',
      logo: './images/logo-rsm.png',
      logoAlt: 'RSM Indonesia logo',
      summary:
        'Supported audit engagements by performing audit fieldwork, preparing working papers, conducting substantive and internal control testing, and participating in inventory observations.',
      highlights: [
        'Supported audit engagements by performing audit fieldwork and preparing structured audit working papers.',
        'Conducted substantive testing, internal control testing, and participated in client inventory observations.',
      ],
    },
    {
      company: 'KPP Singosari',
      role: 'Tax Volunteer',
      period: 'Jan 2025 – Jul 2025',
      logo: './images/logo-kpp.png',
      logoAlt: 'KPP Singosari (DJP) logo',
      summary:
        'Assisted individual taxpayers (WP Orang Pribadi) across various taxpayer categories with the preparation and filing of their Annual Income Tax Returns (SPT Tahunan).',
      highlights: [
        'Assisted individual taxpayers (WP Orang Pribadi) across various taxpayer categories in preparing and filing Annual Income Tax Returns (SPT Tahunan).',
      ],
    },
  ] as ExperienceItem[],
  competencies: [
    {
      title: 'Audit & Assurance',
      items: [
        'Audit Risk Assessment',
        'Financial Audit Procedures',
        'Audit Planning',
      ],
    },
    {
      title: 'Taxation & Accounting',
      items: [
        'Indonesian Taxation',
        'Indonesian Tax Planning & Analysis',
        'Accounting Procedures & Analytics',
      ],
    },
  ] as CompetencyPillar[],
  certifications: [
    {
      code: 'CTT',
      name: 'Certified Tax Technician',
      level: 'Brevet A&B (Teknisi Perpajakan Madya)',
      issuer: 'ATPI — Indonesian Tax Technician Association',
      certificateNo: '692000.347.5.018.686.2025',
      issued: 'Aug 2025',
      validUntil: 'Aug 2030',
      status: 'Active',
      image: './images/cert-ctt.jpg',
    },
    {
      code: 'CPTT',
      name: 'Certified Professional Tax Technician',
      level: 'Level VI Brevet C (Teknisi Perpajakan Ahli)',
      issuer: 'ATPI — Indonesian Tax Technician Association',
      certificateNo: '692000.347.6.001.008.2025',
      issued: 'Oct 2025',
      validUntil: 'Oct 2030',
      status: 'Active',
      image: './images/cert-cptt.jpg',
    },
  ] as CertificationItem[],
  publications: [] as PublicationItem[],
  contact: {
    email: 'wildanhadzami20@gmail.com',
    linkedin: 'https://www.linkedin.com/in/wildan-musyafa-hadzami-857b2b384',
    instagram: 'https://www.instagram.com/wildan_hadzami/',
    website: 'https://porto-wildan-rizki-awaluddins-projects.vercel.app',
  },
};
