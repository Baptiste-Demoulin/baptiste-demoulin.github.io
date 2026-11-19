export interface SiteConfig {
  name: string;
  role: {
    fr: string;
    en: string;
  };
  headline: {
    fr: string;
    en: string;
  };
  availability: {
    status: 'open' | 'soon' | 'busy';
    fr: string;
    en: string;
    badgeFr: string;
    badgeEn: string;
    targetDate: string;
  };
  contact: {
    email: string;
    location: {
      fr: string;
      en: string;
    };
    linkedin: string;
    github: string;
  };
  cv: {
    fr: {
      path: string;
      filename: string;
    };
    en: {
      path: string;
      filename: string;
    };
  };
}

export const siteConfig: SiteConfig = {
  name: 'Baptiste Demoulin',
  role: {
    fr: 'Étudiant en Master Ingénieur Industriel — Automatisation',
    en: "Master's Student in Industrial Engineering — Automation",
  },
  headline: {
    fr: "Passionné par la modélisation des systèmes, l'automatisation industrielle, le contrôle commande et le prototypage mécatronique concret.",
    en: 'Passionate about system modeling, industrial automation, feedback control, and hands-on mechatronic prototyping.',
  },
  availability: {
    status: 'soon',
    badgeFr: 'Préparation de stage — Ingénieur Automaticien • Début 2028',
    badgeEn: 'Upcoming Internship — Automation Engineer • Early 2028',
    fr: 'À la recherche d’un stage de fin d’études en ingénierie de l’automatisation / systèmes embarqués pour début 2028. Ouvert aux échanges dès aujourd’hui.',
    en: 'Seeking a graduation internship in automation engineering / embedded systems starting early 2028. Open to discussions right now.',
    targetDate: '2028-02',
  },
  contact: {
    // Remplacer par votre véritable adresse e-mail
    email: 'baptiste.demoulin@example.com',
    location: {
      fr: 'Bruxelles / Namur, Belgique',
      en: 'Brussels / Namur, Belgium',
    },
    // Remplacer par votre URL LinkedIn
    linkedin: 'https://www.linkedin.com/in/baptiste-demoulin',
    // Remplacer par votre URL GitHub
    github: 'https://github.com/baptiste-demoulin',
  },
  cv: {
    fr: {
      path: '/cv/CV_Baptiste_Demoulin_FR.pdf',
      filename: 'CV_Baptiste_Demoulin_FR.pdf',
    },
    en: {
      path: '/cv/CV_Baptiste_Demoulin_EN.pdf',
      filename: 'CV_Baptiste_Demoulin_EN.pdf',
    },
  },
};
