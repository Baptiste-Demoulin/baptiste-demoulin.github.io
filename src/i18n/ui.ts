export const languages = {
  fr: 'FR',
  en: 'EN',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'fr';

export const ui = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.projects': 'Projets',
    'nav.cv': 'Parcours / CV',
    'nav.contact': 'Contact',
    'nav.skipToContent': 'Aller au contenu principal',
    'nav.menu': 'Menu',
    'nav.close': 'Fermer',

    // Actions & Boutons
    'action.viewProjects': 'Voir les projets',
    'action.downloadCv': 'Télécharger le CV (PDF)',
    'action.downloadCvShort': 'Télécharger CV (PDF)',
    'action.copyEmail': "Copier l'adresse",
    'action.emailCopied': 'Adresse e-mail copiée !',
    'action.backToProjects': '← Retour à tous les projets',
    'action.allCategories': 'Tous les projets',
    'action.viewDetails': 'Consulter le carnet technique',
    'action.githubRepo': 'Dépôt GitHub',
    'action.visitSite': 'Voir le site',

    // Page Accueil
    'home.heroBadge':
      'Préparation de stage — Ingénieur Automaticien • Début 2028',
    'home.featuredTitle': 'Projets Phares & Réalisations',
    'home.featuredSubtitle':
      'Sélection de projets illustrant l’intégration CAO, le contrôle-commande et le prototypage concret.',
    'home.skillsTitle': 'Pôles de Compétences Clés',
    'home.skillsSubtitle':
      'Compétences appliquées aux systèmes industriels automatisés et aux architectures embarquées.',
    'home.viewAllProjects': 'Explorer tous les projets',

    // Page Projets
    'projects.title': 'Projets d’Ingénierie & Carnet Technique',
    'projects.subtitle':
      'Documentation méthodique de réalisations en automatisation, systèmes embarqués, robotique et CAO.',
    'projects.filterLabel': 'Filtrer par catégorie :',
    'projects.category.all': 'Tous',
    'projects.category.embedded': 'Systèmes Embarqués',
    'projects.category.automation': 'Automatisation',
    'projects.category.robotics': 'Robotique & IA',
    'projects.category.mechanical': 'CAO & Prototypage',
    'projects.status.completed': 'Terminé',
    'projects.status.in-progress': 'En cours',
    'projects.status.prototype': 'Prototype fonctionnel',

    // Page Détail Projet
    'project.meta.role': 'Rôle technique',
    'project.meta.date': 'Période / Date',
    'project.meta.status': 'Statut du projet',
    'project.meta.category': 'Discipline',
    'project.meta.stack': 'Stack & Composants clés',
    'project.tocTitle': 'Table des matières',

    // Page CV
    'cv.title': 'Parcours Académique & Expériences',
    'cv.subtitle':
      'Cursus d’ingénieur industriel, stages pratiques en milieu industriel et certifications reconnues.',
    'cv.educationTitle': 'Formation Académique',
    'cv.experienceTitle': 'Expériences Professionnelles & Pratiques',
    'cv.certificationsTitle': 'Certifications & Brevets',
    'cv.languagesTitle': 'Compétences Linguistiques',
    'cv.skillsTitle': 'Compétences Techniques & Outils',

    // Page Contact
    'contact.title': 'Contact & Échanges',
    'contact.subtitle':
      'Ouvert aux échanges techniques et aux propositions de stage de fin d’études en automatisation pour début 2028.',
    'contact.availabilityBoxTitle': 'Recherche active de stage — Début 2028',
    'contact.emailLabel': 'Courrier électronique',
    'contact.locationLabel': 'Localisation géographique',
    'contact.networkLabel': 'Réseaux & Dépôts de code',

    // Footer & 404
    'footer.role': 'Ingénieur Industriel en Automatisation',
    'footer.builtWith':
      'Site statique conçu avec Astro & Tailwind CSS — Zéro JavaScript intrusif.',
    'footer.rights': 'Tous droits réservés.',
    'notFound.title': 'Page non trouvée (404)',
    'notFound.description':
      'La page ou la note technique demandée n’existe pas ou a été déplacée.',
    'notFound.backHome': 'Retourner à l’accueil',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.cv': 'Resume / CV',
    'nav.contact': 'Contact',
    'nav.skipToContent': 'Skip to main content',
    'nav.menu': 'Menu',
    'nav.close': 'Close',

    // Actions & Buttons
    'action.viewProjects': 'Explore Projects',
    'action.downloadCv': 'Download Resume (PDF)',
    'action.downloadCvShort': 'Download Resume (PDF)',
    'action.copyEmail': 'Copy email address',
    'action.emailCopied': 'Email address copied!',
    'action.backToProjects': '← Back to all projects',
    'action.allCategories': 'All projects',
    'action.viewDetails': 'View technical spec',
    'action.githubRepo': 'GitHub repository',
    'action.visitSite': 'Visit website',

    // Home Page
    'home.heroBadge': 'Upcoming Internship — Automation Engineer • Early 2028',
    'home.featuredTitle': 'Featured Engineering Projects',
    'home.featuredSubtitle':
      'Selected work highlighting CAD modeling, closed-loop control, and hands-on prototyping.',
    'home.skillsTitle': 'Core Engineering Domains',
    'home.skillsSubtitle':
      'Applied skill set in automated industrial systems and embedded architectures.',
    'home.viewAllProjects': 'View all engineering projects',

    // Projects Page
    'projects.title': 'Engineering Projects & Technical Logbook',
    'projects.subtitle':
      'Rigorous documentation of automation systems, embedded electronics, robotics, and mechanical design.',
    'projects.filterLabel': 'Filter by domain:',
    'projects.category.all': 'All',
    'projects.category.embedded': 'Embedded Systems',
    'projects.category.automation': 'Automation',
    'projects.category.robotics': 'Robotics & AI',
    'projects.category.mechanical': 'CAD & Prototyping',
    'projects.status.completed': 'Completed',
    'projects.status.in-progress': 'In progress',
    'projects.status.prototype': 'Functional prototype',

    // Project Detail Page
    'project.meta.role': 'Engineering Role',
    'project.meta.date': 'Timeline',
    'project.meta.status': 'Project Status',
    'project.meta.category': 'Domain',
    'project.meta.stack': 'Key Stack & Components',
    'project.tocTitle': 'Technical Outline',

    // CV Page
    'cv.title': 'Academic Background & Experience',
    'cv.subtitle':
      'Industrial engineering curriculum, hands-on industrial internships, and professional certifications.',
    'cv.educationTitle': 'Education',
    'cv.experienceTitle': 'Professional & Field Experience',
    'cv.certificationsTitle': 'Certifications & Licenses',
    'cv.languagesTitle': 'Languages',
    'cv.skillsTitle': 'Technical Skills & Tools',

    // Contact Page
    'contact.title': 'Contact & Inquiries',
    'contact.subtitle':
      'Open to technical discussions and graduation internship opportunities in automation starting early 2028.',
    'contact.availabilityBoxTitle': 'Internship Availability — Early 2028',
    'contact.emailLabel': 'Direct Email',
    'contact.locationLabel': 'Location',
    'contact.networkLabel': 'Networks & Code Repositories',

    // Footer & 404
    'footer.role': 'Industrial Automation Engineer',
    'footer.builtWith':
      'Static website engineered with Astro & Tailwind CSS — Zero client bloat.',
    'footer.rights': 'All rights reserved.',
    'notFound.title': 'Page Not Found (404)',
    'notFound.description':
      'The technical resource or page you requested does not exist or has been moved.',
    'notFound.backHome': 'Return to homepage',
  },
} as const;
