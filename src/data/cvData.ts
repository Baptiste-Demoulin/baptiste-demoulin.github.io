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
  skills?: string[];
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
      fr: 'Master en Sciences de l’ingénieur industriel — Orientation Automatisation',
      en: 'Master of Science in Industrial Engineering — Automation Track',
    },
    institution: 'ECAM Brussels Engineering School',
    location: 'Bruxelles, Belgique',
    description: {
      fr: 'Formation avancée en commande industrielle, régulation des processus, automates programmables, électronique de puissance et robotique.',
      en: 'Advanced coursework in industrial process control, PLC programming, power electronics, regulation systems, and robotics.',
    },
  },
  {
    period: 'Automne 2026',
    degree: {
      fr: 'Maîtrise en génie électrique — Échange académique d’un quadrimestre',
      en: 'Academic Exchange Program — Electrical Engineering',
    },
    institution: 'Université Laval',
    location: 'Québec (QC), Canada',
    description: {
      fr: 'Cours suivis : Commande industrielle, Électronique de puissance, Apprentissage automatique, Algèbre linéaire, Opérations et logistique.',
      en: 'Coursework: Industrial Control Systems, Power Electronics, Machine Learning, Linear Algebra, Operations & Logistics.',
    },
  },
  {
    period: '2023 — 2026',
    degree: {
      fr: 'Bachelier en Sciences de l’ingénieur industriel — Option Électromécanique',
      en: 'Bachelor of Science in Industrial Engineering — Electromechanics Track',
    },
    institution: 'ECAM Brussels Engineering School',
    location: 'Bruxelles, Belgique',
    honors: {
      fr: 'Mention Grande Distinction',
      en: 'Graduated with Highest Honors (Grande Distinction)',
    },
    description: {
      fr: 'Fondations rigoureuses en mécanique, électricité industrielle, thermodynamique, automatique et science des matériaux.',
      en: 'Strong foundations in mechanical systems, industrial electricity, thermodynamics, control engineering, and materials science.',
    },
  },
  {
    period: '2022 — 2023',
    degree: {
      fr: 'Année d’immersion linguistique & technique (Grade 12)',
      en: 'Academic & Technical Exchange (Grade 12) — Full Immersion',
    },
    institution: 'MBSS – Mt. Boucherie Secondary School',
    location: 'Kelowna, BC, Canada',
    description: {
      fr: 'Formation pratique en atelier : usinage conventionnel (tournage, fraisage), lecture de plans et modélisation CAO. Maîtrise bilingue de l’anglais en milieu académique et technique (niveau C2).',
      en: 'Hands-on workshop training: conventional machining (lathe, mill), blueprint reading, and CAD design. Achieved full bilingual proficiency in academic, technical, and everyday environments (CEFR C2 level).',
    },
  },
];

export const experienceData: ExperienceItem[] = [
  {
    period: 'Avril — Mai 2026',
    role: {
      fr: 'Stagiaire Ingénieur en Automatisation',
      en: 'Automation Engineering Intern',
    },
    company: 'Acemal S.A.',
    location: 'Nivelles, Belgique',
    description: {
      fr: [
        'Intégration des processus d’automatisation et de pilotage de lignes industrielles.',
        'Mise en plan de schémas électriques et réalisation de coffrets électriques de contrôle de lignes automatisées.',
      ],
      en: [
        'Analyzed industrial production line workflows and integrated automated sequence control logic.',
        'Designed and updated electrical schematics; assembled, wired, and tested industrial control panels.',
      ],
    },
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
        'Application stricte des normes de sécurité et gestion rapide des interventions sur le circuit.',
        'Encadrement et briefing des pilotes, coordination des sessions de roulage et régulation du flux client.',
      ],
      en: [
        'Enforced strict racetrack safety regulations, managed incident response, and directed rapid emergency interventions.',
        'Conducted pilot safety briefings, managed customer flows, and coordinated race session scheduling.',
      ],
    },
  },
  {
    period: 'Étés 2024, 2025 & 2026',
    role: {
      fr: 'Aide de Laboratoire (Emploi Saisonnier)',
      en: 'Laboratory Technician Assistant (Seasonal)',
    },
    company: 'Croix-Rouge de Belgique — Service du Sang',
    location: 'Namur, Belgique',
    description: {
      fr: [
        'Réception, identification et tri des échantillons sanguins selon les protocoles stricts de traçabilité.',
        'Chargement, surveillance et entretien de premier niveau des automates d’analyse et des centrifugeuses ; décontamination des postes.',
      ],
      en: [
        'Received, cataloged, and sorted biological samples while maintaining strict traceability and cold chain protocols.',
        'Loaded, operated, and performed basic preventive maintenance on automated clinical analyzers and industrial centrifuges.',
      ],
    },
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
      fr: 'Bilingue / Niveau C2',
      en: 'Bilingual / CEFR C2 Level',
    },
    details: {
      fr: 'Échange académique d’un an en immersion complète à la high school MBSS à Kelowna (BC, Canada). Pratique quotidienne et technique.',
      en: '1-year academic immersion program at MBSS high school in Kelowna (BC, Canada). Fluency in academic and technical environments.',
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
      { name: 'MATLAB & Simulink' },
      { name: 'C / C++ Embarqué' },
      { name: 'OpenCV & Traitement d’image' },
      { name: 'SQL & Git' },
    ],
  },
  {
    title: {
      fr: 'Conception CAO & Prototypage',
      en: 'CAD Design & Prototyping',
    },
    skills: [
      { name: 'Dassault SolidWorks (Certifié CSWA)' },
      { name: 'Autodesk Fusion 360' },
      { name: 'Impression 3D FDM & Tranchage' },
      { name: 'Usinage conventionnel (Tournage / Fraisage)' },
      { name: 'Câblage & Soudure électronique' },
    ],
  },
];
