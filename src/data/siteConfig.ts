export interface SiteConfig {
  /**
   * Mode "Work in Progress" pour la section Projets :
   * - true  : affiche une page "En cours de développement" sur /projects/ et masque les fiches projets
   * - false : remet immédiatement en ligne la page Projets complète et toutes les fiches détaillées
   */
  projectsWip: boolean;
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
    locations: {
      fr: string;
      en: string;
    };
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
  projectsWip: true,
  name: 'Baptiste Demoulin',
  role: {
    fr: 'Étudiant en Master Ingénieur Industriel — Automatisation',
    en: "Master's Student in Industrial Engineering — Automation",
  },
  headline: {
    fr: "J'aime faire le pont entre le code et le matériel, surtout quand il s'agit de robotique mobile et de machine learning. Formé entre l'ECAM Bruxelles et l'Université Laval, je cherche aujourd'hui un stage en Amérique du Nord pour début 2028.",
    en: 'I enjoy bridging the gap between software and hardware, especially when it comes to mobile robotics and machine learning. Trained between ECAM Brussels and Université Laval, I am currently looking for an internship in North America starting early 2028.',
  },
  availability: {
    status: 'soon',
    badgeFr: 'Préparation de stage — Ingénieur Automaticien • Début 2028',
    badgeEn: 'Upcoming Internship — Automation Engineer • Early 2028',
    fr: 'À la recherche d’un stage de fin d’études en ingénierie de l’automatisation / électromécanique pour début 2028. Ouvert aux opportunités en Belgique, au Canada et aux États-Unis (USA).',
    en: 'Seeking a graduation internship in automation / electromechanical engineering starting early 2028. Open to opportunities across Belgium, Canada, and the United States (USA).',
    targetDate: '2028-02',
    locations: {
      fr: 'Belgique, Canada, USA',
      en: 'Belgium, Canada, USA',
    },
  },
  contact: {
    email: 'demobap@gmail.com',
    location: {
      fr: 'Bruxelles / Namur, Belgique',
      en: 'Brussels / Namur, Belgium',
    },
    linkedin: 'https://www.linkedin.com/in/baptiste-demoulin-b16999329/',
    github: 'https://github.com/Baptiste-Demoulin',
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
