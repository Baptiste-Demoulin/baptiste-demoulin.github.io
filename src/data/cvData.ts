export interface LocalizedText {
  fr: string;
  en: string;
}

export interface EducationItem {
  period: LocalizedText;
  degree: LocalizedText;
  institution: string;
  location: LocalizedText;
  description: LocalizedText;
  honors?: LocalizedText;
}

export interface ExperienceItem {
  period: LocalizedText;
  role: LocalizedText;
  company: string | LocalizedText;
  location: LocalizedText;
  description: {
    fr: string[];
    en: string[];
  };
  skills?: string[];
}

export interface CertificationItem {
  name: LocalizedText;
  issuer: string;
  year: string;
  credentialId?: string;
}

export interface LanguageItem {
  language: LocalizedText;
  level: LocalizedText;
  details?: LocalizedText;
}

export interface SkillCategory {
  title: LocalizedText;
  skills: {
    name: LocalizedText;
    level?: string;
  }[];
}

export const educationData: EducationItem[] = [
  {
    period: {
      fr: '2026 — 2028',
      en: '2026 — 2028',
    },
    degree: {
      fr: 'Master en Sciences de l’ingénieur industriel — Orientation Automatisation',
      en: 'Master of Science in Industrial Engineering — Automation Track',
    },
    institution: 'ECAM Brussels Engineering School',
    location: {
      fr: 'Bruxelles, Belgique',
      en: 'Brussels, Belgium',
    },
    description: {
      fr: 'Formation avancée en commande industrielle, régulation des processus, automates programmables, électronique de puissance et robotique.',
      en: 'Advanced coursework in industrial process control, PLC programming, power electronics, regulation systems, and robotics.',
    },
  },
  {
    period: {
      fr: 'Automne 2026',
      en: 'Fall 2026',
    },
    degree: {
      fr: 'Maîtrise en génie électrique — Échange académique d’un quadrimestre',
      en: 'Academic Exchange Program — Electrical Engineering',
    },
    institution: 'Université Laval',
    location: {
      fr: 'Québec (QC), Canada',
      en: 'Quebec City (QC), Canada',
    },
    description: {
      fr: 'Cours suivis : Commande industrielle, Électronique de puissance, Apprentissage automatique, Algèbre linéaire, Opérations et logistique.',
      en: 'Coursework: Industrial Control Systems, Power Electronics, Machine Learning, Linear Algebra, Operations & Logistics.',
    },
  },
  {
    period: {
      fr: '2023 — 2026',
      en: '2023 — 2026',
    },
    degree: {
      fr: 'Bachelier en Sciences de l’ingénieur industriel — Option Électromécanique',
      en: 'Bachelor of Science in Industrial Engineering — Electromechanics Track',
    },
    institution: 'ECAM Brussels Engineering School',
    location: {
      fr: 'Bruxelles, Belgique',
      en: 'Brussels, Belgium',
    },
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
    period: {
      fr: '2022 — 2023',
      en: '2022 — 2023',
    },
    degree: {
      fr: 'Année d’immersion linguistique & technique (Grade 12)',
      en: 'Academic & Technical Exchange (Grade 12) — Full Immersion',
    },
    institution: 'MBSS – Mt. Boucherie Secondary School',
    location: {
      fr: 'Kelowna, BC, Canada',
      en: 'Kelowna, BC, Canada',
    },
    description: {
      fr: 'Formation pratique en atelier : usinage conventionnel (tournage, fraisage), lecture de plans et modélisation CAO. Maîtrise bilingue de l’anglais en milieu académique et technique (niveau C2).',
      en: 'Hands-on workshop training: conventional machining (lathe, mill), blueprint reading, and CAD design. Achieved full bilingual proficiency in academic, technical, and everyday environments (CEFR C2 level).',
    },
  },
];

export const experienceData: ExperienceItem[] = [
  {
    period: {
      fr: 'Avril — Mai 2026',
      en: 'April — May 2026',
    },
    role: {
      fr: 'Stagiaire Ingénieur en Automatisation',
      en: 'Automation Engineering Intern',
    },
    company: 'Acemal S.A.',
    location: {
      fr: 'Nivelles, Belgique',
      en: 'Nivelles, Belgium',
    },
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
    period: {
      fr: 'Depuis Mai 2024',
      en: 'May 2024 — Present',
    },
    role: {
      fr: 'Commissaire de Piste & Responsable Sécurité',
      en: 'Track Marshal & Safety Officer',
    },
    company: 'JMKarting',
    location: {
      fr: 'Floreffe, Belgique',
      en: 'Floreffe, Belgium',
    },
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
    period: {
      fr: 'Étés 2024, 2025 & 2026',
      en: 'Summers 2024, 2025 & 2026',
    },
    role: {
      fr: 'Aide de Laboratoire (Emploi Saisonnier)',
      en: 'Laboratory Technician Assistant (Seasonal)',
    },
    company: {
      fr: 'Croix-Rouge de Belgique — Service du Sang',
      en: 'Belgian Red Cross — Blood Service',
    },
    location: {
      fr: 'Namur, Belgique',
      en: 'Namur, Belgium',
    },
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
    name: {
      fr: 'CSWA — Certified SolidWorks Associate',
      en: 'CSWA — Certified SolidWorks Associate',
    },
    issuer: 'Dassault Systèmes',
    year: '2025',
  },
  {
    name: {
      fr: 'Brevet Européen de Télépilote de Drone OPEN A1/A3',
      en: 'European Drone Remote Pilot Certificate (OPEN A1/A3)',
    },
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
      {
        name: {
          fr: 'Automates Programmables (PLC : Siemens, Rockwell Automation Studio 5000)',
          en: 'PLCs (Siemens, Rockwell Automation Studio 5000)',
        },
      },
      {
        name: {
          fr: 'Régulation PID & Boucles d’asservissement',
          en: 'PID Control & Feedback Control Loops',
        },
      },
      {
        name: {
          fr: 'Grafcet / SFC & Ladder',
          en: 'GRAFCET / SFC & Ladder Logic',
        },
      },
      {
        name: {
          fr: 'Schémas électriques industriels',
          en: 'Industrial Electrical Schematics',
        },
      },
      {
        name: {
          fr: 'Capteurs industriels & Actionneurs',
          en: 'Industrial Sensors & Actuators',
        },
      },
    ],
  },
  {
    title: {
      fr: 'Programmation & Traitement',
      en: 'Programming & Data/Vision',
    },
    skills: [
      {
        name: {
          fr: 'Python (NumPy, SciPy)',
          en: 'Python (NumPy, SciPy)',
        },
      },
      {
        name: {
          fr: 'MATLAB & Simulink',
          en: 'MATLAB & Simulink',
        },
      },
      {
        name: {
          fr: 'C / C++ Embarqué',
          en: 'Embedded C / C++',
        },
      },
      {
        name: {
          fr: 'OpenCV & Traitement d’image',
          en: 'OpenCV & Image Processing',
        },
      },
      {
        name: {
          fr: 'SQL & Git',
          en: 'SQL & Git',
        },
      },
    ],
  },
  {
    title: {
      fr: 'Conception CAO & Prototypage',
      en: 'CAD Design & Prototyping',
    },
    skills: [
      {
        name: {
          fr: 'Dassault SolidWorks (Certifié CSWA)',
          en: 'Dassault SolidWorks (CSWA Certified)',
        },
      },
      {
        name: {
          fr: 'Autodesk Fusion 360',
          en: 'Autodesk Fusion 360',
        },
      },
      {
        name: {
          fr: 'Impression 3D FDM & Slicing',
          en: 'FDM 3D Printing & Slicing',
        },
      },
      {
        name: {
          fr: 'Usinage conventionnel (Tournage / Fraisage)',
          en: 'Conventional Machining (Turning / Milling)',
        },
      },
      {
        name: {
          fr: 'Câblage & Soudure électronique',
          en: 'Wiring & Electronics Soldering',
        },
      },
    ],
  },
];
