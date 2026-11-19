export interface EducationItem {
  period: string;
  degree: {
    fr: string;
    en: string;
  };
  institution: string;
  location: string;
  description: {
    fr: string;
    en: string;
  };
  honors?: {
    fr: string;
    en: string;
  };
}

export interface ExperienceItem {
  period: string;
  role: {
    fr: string;
    en: string;
  };
  company: string;
  location: string;
  description: {
    fr: string[];
    en: string[];
  };
  skills: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  credentialId?: string;
}

export interface LanguageItem {
  language: {
    fr: string;
    en: string;
  };
  level: {
    fr: string;
    en: string;
  };
  details?: {
    fr: string;
    en: string;
  };
}

export interface SkillCategory {
  title: {
    fr: string;
    en: string;
  };
  skills: {
    name: string;
    level?: string;
  }[];
}

export const educationData: EducationItem[] = [
  {
    period: '2026 — 2028',
    degree: {
      fr: 'Master Ingénieur Industriel — Spécialisation Automatisation',
      en: 'Master of Science in Industrial Engineering — Automation Track',
    },
    institution: 'ECAM Bruxelles',
    location: 'Bruxelles, Belgique',
    description: {
      fr: 'Approfondissement en commande multivariable, automates programmables, régulation industrielle avancée, réseaux de terrain et robotique.',
      en: 'Advanced study in multivariable control, PLCs, industrial process regulation, fieldbuses, and robotics.',
    },
  },
  {
    period: 'Automne 2026',
    degree: {
      fr: 'Échange Universitaire — Génie Électrique & Génie Informatique',
      en: 'Academic Exchange — Electrical & Computer Engineering',
    },
    institution: 'Université Laval',
    location: 'Québec (QC), Canada',
    description: {
      fr: 'Programme d’immersion académique orienté systèmes embarqués temps réel, traitement de signal et vision numérique.',
      en: 'Exchange semester focused on real-time embedded systems, digital signal processing, and computer vision.',
    },
  },
  {
    period: '2023 — 2026',
    degree: {
      fr: 'Bachelier Ingénieur Industriel — Option Électromécanique',
      en: 'Bachelor of Science in Industrial Engineering — Electromechanics Track',
    },
    institution: 'ECAM Bruxelles',
    location: 'Bruxelles, Belgique',
    honors: {
      fr: 'Mention Grande Distinction',
      en: 'Graduated with High Honors (Grande Distinction)',
    },
    description: {
      fr: 'Fondations solides en mécanique, électricité industrielle, électronique de puissance, thermodynamique et automatique.',
      en: 'Strong foundations in mechanics, industrial power, electronics, thermodynamics, and classical control systems.',
    },
  },
];

export const experienceData: ExperienceItem[] = [
  {
    period: 'Avril 2026 — Mai 2026',
    role: {
      fr: 'Stagiaire Ingénieur en Automatisation',
      en: 'Automation Engineering Intern',
    },
    company: 'Acemal S.A.',
    location: 'Nivelles, Belgique',
    description: {
      fr: [
        'Étude et conception de schémas électriques pour des lignes de production industrielle sur mesure.',
        'Implantation et câblage d’armoires de commande automatisées et tests de continuité.',
        'Participation à la programmation d’automates industriels et à la mise en service sur site.',
      ],
      en: [
        'Electrical schematic design and review for custom industrial production lines.',
        'Layout planning, wiring of automated control cabinets, and electrical continuity testing.',
        'Hands-on support for industrial PLC programming and on-site commissioning.',
      ],
    },
    skills: [
      'Automates Industriels',
      'Schémas Électriques',
      'Armoires de commande',
      'Sécurité machine',
    ],
  },
  {
    period: 'Depuis Mai 2024',
    role: {
      fr: 'Commissaire de Piste & Responsable Sécurité',
      en: 'Track Marshal & Safety Officer',
    },
    company: 'JMKarting',
    location: 'Floreffe, Belgique',
    description: {
      fr: [
        'Supervision opérationnelle des sessions de course et application stricte des protocoles de sécurité.',
        'Gestion des incidents sous pression et intervention rapide en piste.',
        'Contrôle technique sommaire et coordination avec le poste de chronométrage.',
      ],
      en: [
        'Real-time operational supervision of track sessions and rigorous safety protocol enforcement.',
        'Incident handling and rapid response under high pressure.',
        'Basic technical inspection and telemetry/timing coordination.',
      ],
    },
    skills: [
      'Gestion du stress',
      'Protocoles de sécurité',
      'Coordination opérationnelle',
    ],
  },
  {
    period: 'Étés 2024, 2025 & 2026',
    role: {
      fr: 'Collaborateur de Laboratoire Saisonnier',
      en: 'Seasonal Laboratory Assistant',
    },
    company: 'Croix-Rouge de Belgique — Service du Sang',
    location: 'Namur, Belgique',
    description: {
      fr: [
        'Réception, enregistrement rigoureux et conditionnement d’échantillons sanguins selon des normes d’hygiène et de traçabilité strictes.',
        'Respect scrupuleux des protocoles ISO et des procédures opératoires normalisées (SOP).',
      ],
      en: [
        'Intake, meticulous cataloging, and sterile handling of blood samples adhering to strict traceability standards.',
        'Rigorous application of ISO quality guidelines and standard operating procedures (SOP).',
      ],
    },
    skills: [
      'Rigueur & Traçabilité',
      'Normes ISO / SOP',
      'Travail en milieu contrôlé',
    ],
  },
];

export const certificationsData: CertificationItem[] = [
  {
    name: 'CSWA — Certified SolidWorks Associate',
    issuer: 'Dassault Systèmes',
    year: '2025',
  },
  {
    name: 'Brevet Européen de Télépilote de Drone OPEN A1/A3',
    issuer: 'DGTA / EASA',
    year: '2024',
  },
];

export const languagesData: LanguageItem[] = [
  {
    language: {
      fr: 'Français',
      en: 'French',
    },
    level: {
      fr: 'Langue maternelle',
      en: 'Native speaker',
    },
  },
  {
    language: {
      fr: 'Anglais',
      en: 'English',
    },
    level: {
      fr: 'Courant / Bilingue',
      en: 'Fluent / Bilingual',
    },
    details: {
      fr: 'Immersion d’un an au Canada, échange académique anglophone/francophone à l’Université Laval.',
      en: '1-year complete immersion in Canada, academic exchange at Université Laval.',
    },
  },
];

export const skillCategoriesData: SkillCategory[] = [
  {
    title: {
      fr: 'Automatisation & Régulation',
      en: 'Automation & Control Systems',
    },
    skills: [
      { name: 'Automates Programmables (PLC / Siemens)' },
      { name: 'Régulation PID & Boucles d’asservissement' },
      { name: 'Grafcet / SFC & Ladder' },
      { name: 'Schémas électriques industriels' },
      { name: 'Capteurs industriels & Actionneurs' },
    ],
  },
  {
    title: {
      fr: 'Programmation & Traitement',
      en: 'Programming & Data/Vision',
    },
    skills: [
      { name: 'Python (NumPy, SciPy)' },
      { name: 'C / C++ Embarqué' },
      { name: 'MATLAB & Simulink' },
      { name: 'OpenCV & Traitement d’image' },
      { name: 'Git & Versioning' },
    ],
  },
  {
    title: {
      fr: 'Conception CAO & Prototypage',
      en: 'CAD Design & Rapid Prototyping',
    },
    skills: [
      { name: 'Dassault SolidWorks (Certifié CSWA)' },
      { name: 'Autodesk Fusion 360' },
      { name: 'Impression 3D FDM & Tranchage' },
      { name: 'Soudure CMS / Traversant & Câblage' },
      { name: 'Intégration mécatronique' },
    ],
  },
];
