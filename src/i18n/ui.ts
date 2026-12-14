export const languages = {
  fr: 'FR',
  en: 'EN',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'en';

export const ui = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.projects': 'Projets',
    'nav.cv': 'Parcours',
    'nav.contact': 'Contact',
    'nav.skipToContent': 'Aller au contenu principal',
    'nav.menu': 'Menu',
    'nav.close': 'Fermer',
    'nav.mainAria': 'Navigation principale',
    'nav.langSwitchAria': 'Sélecteur de langue',

    // Actions & Boutons
    'action.viewProjects': 'Voir les projets',
    'action.viewCv': 'Consulter le parcours',
    'action.downloadCv': 'Télécharger le CV (PDF)',
    'action.downloadCvShort': 'Télécharger CV (PDF)',
    'action.copyEmail': "Copier l'adresse",
    'action.emailCopied': 'Adresse e-mail copiée !',
    'action.sendEmailTo': 'Envoyer un e-mail à',
    'action.backToProjects': '← Retour à tous les projets',
    'action.allCategories': 'Tous les projets',
    'action.viewDetails': 'Consulter le carnet technique',
    'action.githubRepo': 'Dépôt GitHub',
    'action.visitSite': 'Voir le site',

    // Page Accueil
    'home.heroBadge':
      'Préparation de stage — Ingénieur Automaticien • Début 2028',
    'home.hero.bioBeforeLink':
      "J'aime faire le pont entre le code et le matériel, surtout quand il s'agit de robotique mobile et de machine learning. Formé entre l'ECAM Bruxelles et l'Université Laval, je cherche aujourd'hui un stage en Amérique du Nord pour début 2028. Si vous voulez voir ce que je construis en dehors des cours, passez faire un tour sur mes ",
    'home.hero.bioLinkText': 'projets personnels',
    'home.hero.institution': 'Établissement :',
    'home.hero.institutionVal': 'ECAM Bruxelles',
    'home.hero.availability': 'Disponibilité :',
    'home.hero.availabilityVal': 'Début 2028 (Stage)',
    'home.hero.location': 'Mobilité :',
    'home.hero.locationVal': 'Belgique, Canada, USA',
    'home.featuredTitle': 'Projets Phares & Réalisations',
    'home.featuredSubtitle':
      'Sélection de projets illustrant l’intégration CAO, le contrôle-commande et le prototypage concret.',
    'home.skillsTitle': 'Pôles de Compétences Clés',
    'home.skillsSubtitle':
      'Compétences appliquées aux systèmes industriels automatisés et au contrôle-commande.',
    'home.skills.sectionTitle': 'Compétences d’Ingénierie Appliquée',
    'home.skills.certBadge': 'Officielles',
    'home.skills.langBadge': 'Pratique',
    'home.skills.viewCvLink':
      'Consulter le parcours complet et les expériences en détail →',
    'home.viewAllProjects': 'Explorer tous les projets',
    'home.ctaQuestion': 'Un projet d’ingénierie ou une opportunité de stage ?',
    'home.ctaContactBtn': 'Accéder à la page contact',
    'home.ctaLinkedinBtn': 'Profil LinkedIn',

    // Page Projets
    'projects.eyebrow': 'Projets d’Ingénierie',
    'projects.title': 'Projets d’Ingénierie & Carnet Technique',
    'projects.subtitle':
      'Documentation méthodique de réalisations en automatisation, robotique, CAO et régulation.',
    'projects.filterLabel': 'Filtrer par catégorie :',
    'projects.category.all': 'Tous',
    'projects.category.embedded': 'Systèmes Embarqués',
    'projects.category.automation': 'Automatisation',
    'projects.category.robotics': 'Robotique & IA',
    'projects.category.mechanical': 'CAO & Prototypage',
    'projects.status.completed': 'Terminé',
    'projects.status.in-progress': 'En cours',
    'projects.status.prototype': 'Prototype fonctionnel',
    'projects.featuredBadge': 'Phare',
    'projects.wip.metaTitle': 'Projets (En développement)',
    'projects.wip.metaDescription':
      'La page Projets de Baptiste Demoulin est actuellement en cours de développement.',
    'projects.wip.badge': 'Work in Progress • En développement',
    'projects.wip.title': 'Page Projets en cours de développement',
    'projects.wip.description':
      'La documentation technique et la mise en ligne des projets d’ingénierie (automatisation, systèmes embarqués, robotique et CAO) sont actuellement en cours de finalisation.',
    'projects.wip.note':
      'En attendant l’ouverture complète du carnet technique, vous pouvez consulter mon parcours académique et mes expériences professionnelles, ou explorer mes dépôts sur GitHub.',
    'projects.wip.ctaCv': 'Consulter le parcours',
    'projects.wip.ctaGithub': 'Voir le profil GitHub',
    'projects.wip.upcomingLabel': 'Domaines documentés prochainement :',

    // Page Détail Projet
    'project.tagsAria': 'Tags techniques',
    'project.meta.role': 'Rôle technique',
    'project.meta.date': 'Période / Date',
    'project.meta.status': 'Statut du projet',
    'project.meta.category': 'Discipline',
    'project.meta.stack': 'Stack & Outils clés',
    'project.meta.specSheetTitle': 'Fiche Technique Spécifique',
    'project.meta.repoLabel': 'Dépôt open-source :',
    'project.backToTop': 'Haut de page ↑',
    'project.tocTitle': 'Table des matières',

    // Page CV
    'cv.title': 'Parcours Académique & Expériences',
    'cv.subtitle':
      'Cursus d’ingénieur industriel, stages pratiques en milieu industriel et compétences techniques.',
    'cv.educationTitle': 'Formation Académique',
    'cv.experienceTitle': 'Expériences Professionnelles & Pratiques',
    'cv.certificationsTitle': 'Certifications & Brevets',
    'cv.languagesTitle': 'Compétences Linguistiques',
    'cv.skillsTitle': 'Compétences Techniques & Outils',
    'cv.pdfFormatNotice': 'Format PDF',

    // Page Contact
    'contact.title': 'Contact & Échanges',
    'contact.subtitle':
      'Ouvert aux échanges techniques et aux propositions de stage de fin d’études en automatisation pour début 2028.',
    'contact.availabilityBoxTitle': 'Recherche active de stage — Début 2028',
    'contact.emailLabel': 'Courrier électronique',
    'contact.emailNotice':
      'Pour toute demande professionnelle, échange technique ou proposition de stage :',
    'contact.locationLabel': 'Localisation géographique',
    'contact.networkLabel': 'Réseaux & Dépôts de code',
    'contact.linkedinDesc': 'Profil professionnel',
    'contact.githubDesc': 'Dépôts & Code source',
    'contact.availabilityBadge': 'Disponibilité',
    'contact.statusPeriod': 'Période :',
    'contact.statusPeriodVal': 'Début 2028',
    'contact.statusLocation': 'Localisation :',
    'contact.cvNotice':
      'Consultez ou conservez une version imprimable de mon CV au format PDF.',

    // Mobile Menu & Global
    'mobile.role': 'Ingénieur Automaticien',
    'mobile.langLabel': 'Langue :',

    // Footer & 404
    'footer.role': 'Ingénieur Industriel en Automatisation',
    'footer.rights': 'Tous droits réservés.',
    'footer.externalLinksAria': 'Liens externes de contact',
    'footer.githubAria': 'Profil GitHub de Baptiste Demoulin',
    'footer.linkedinAria': 'Profil LinkedIn de Baptiste Demoulin',
    'footer.emailAria': 'Envoyer un e-mail à Baptiste Demoulin',
    'notFound.title': 'Page non trouvée (404)',
    'notFound.description':
      'La page ou la note technique demandée n’existe pas ou a été déplacée.',
    'notFound.backHome': 'Retourner à l’accueil',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.cv': 'Resume',
    'nav.contact': 'Contact',
    'nav.skipToContent': 'Skip to main content',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.mainAria': 'Main navigation',
    'nav.langSwitchAria': 'Language selector',

    // Actions & Buttons
    'action.viewProjects': 'Explore Projects',
    'action.viewCv': 'View Resume',
    'action.downloadCv': 'Download Resume (PDF)',
    'action.downloadCvShort': 'Download Resume (PDF)',
    'action.copyEmail': 'Copy email address',
    'action.emailCopied': 'Email address copied!',
    'action.sendEmailTo': 'Send an email to',
    'action.backToProjects': '← Back to all projects',
    'action.allCategories': 'All projects',
    'action.viewDetails': 'View technical spec',
    'action.githubRepo': 'GitHub repository',
    'action.visitSite': 'Visit website',

    // Home Page
    'home.heroBadge': 'Upcoming Internship — Automation Engineer • Early 2028',
    'home.hero.bioBeforeLink':
      'I enjoy bridging the gap between software and hardware, especially when it comes to mobile robotics and machine learning. Trained between ECAM Brussels and Université Laval, I am currently looking for an internship in North America starting early 2028. If you want to see what I build outside of class, check out my ',
    'home.hero.bioLinkText': 'personal projects',
    'home.hero.institution': 'Institution:',
    'home.hero.institutionVal': 'ECAM Brussels',
    'home.hero.availability': 'Availability:',
    'home.hero.availabilityVal': 'Early 2028 (Internship)',
    'home.hero.location': 'Mobility:',
    'home.hero.locationVal': 'Belgium, Canada, USA',
    'home.featuredTitle': 'Featured Engineering Projects',
    'home.featuredSubtitle':
      'Selected work highlighting CAD modeling, industrial control, and hands-on prototyping.',
    'home.skillsTitle': 'Core Engineering Domains',
    'home.skillsSubtitle':
      'Applied skill set in automated industrial processes and electromechanics.',
    'home.skills.sectionTitle': 'Applied Engineering Skills',
    'home.skills.certBadge': 'Official',
    'home.skills.langBadge': 'Proficiency',
    'home.skills.viewCvLink':
      'Explore full academic background and field experience →',
    'home.viewAllProjects': 'View all engineering projects',
    'home.ctaQuestion': 'An engineering challenge or internship opening?',
    'home.ctaContactBtn': 'Go to contact page',
    'home.ctaLinkedinBtn': 'LinkedIn Profile',

    // Projects Page
    'projects.eyebrow': 'Engineering Projects',
    'projects.title': 'Engineering Projects & Technical Logbook',
    'projects.subtitle':
      'Rigorous documentation of automation systems, electromechanics, robotics, and CAD design.',
    'projects.filterLabel': 'Filter by domain:',
    'projects.category.all': 'All',
    'projects.category.embedded': 'Embedded Systems',
    'projects.category.automation': 'Automation',
    'projects.category.robotics': 'Robotics & AI',
    'projects.category.mechanical': 'CAD & Prototyping',
    'projects.status.completed': 'Completed',
    'projects.status.in-progress': 'In progress',
    'projects.status.prototype': 'Functional prototype',
    'projects.featuredBadge': 'Featured',
    'projects.wip.metaTitle': 'Projects (Work in Progress)',
    'projects.wip.metaDescription':
      'Baptiste Demoulin’s Engineering Projects page is currently a work in progress.',
    'projects.wip.badge': 'Work in Progress',
    'projects.wip.title': 'Projects Page — Work in Progress',
    'projects.wip.description':
      'The engineering case studies and technical documentation (automation, embedded systems, robotics, and CAD) are currently being finalized and will be published soon.',
    'projects.wip.note':
      'In the meantime, feel free to review my academic background and industrial experience, or explore my repositories on GitHub.',
    'projects.wip.ctaCv': 'View Resume',
    'projects.wip.ctaGithub': 'View GitHub Profile',
    'projects.wip.upcomingLabel': 'Upcoming domains:',

    // Project Detail Page
    'project.tagsAria': 'Technical tags',
    'project.meta.role': 'Engineering Role',
    'project.meta.date': 'Timeline',
    'project.meta.status': 'Project Status',
    'project.meta.category': 'Domain',
    'project.meta.stack': 'Key Stack & Tools',
    'project.meta.specSheetTitle': 'Technical Specifications',
    'project.meta.repoLabel': 'Open-source repository:',
    'project.backToTop': 'Back to top ↑',
    'project.tocTitle': 'Technical Outline',

    // CV Page
    'cv.title': 'Academic Background & Experience',
    'cv.subtitle':
      'Industrial engineering curriculum, hands-on industrial internships, and professional competencies.',
    'cv.educationTitle': 'Education',
    'cv.experienceTitle': 'Professional & Field Experience',
    'cv.certificationsTitle': 'Certifications & Licenses',
    'cv.languagesTitle': 'Languages',
    'cv.skillsTitle': 'Technical Skills & Tools',
    'cv.pdfFormatNotice': 'PDF Format',

    // Contact Page
    'contact.title': 'Contact & Inquiries',
    'contact.subtitle':
      'Open to technical discussions and graduation internship opportunities in automation starting early 2028.',
    'contact.availabilityBoxTitle': 'Internship Availability — Early 2028',
    'contact.emailLabel': 'Direct Email',
    'contact.emailNotice':
      'For professional inquiries, technical discussions, or internship opportunities:',
    'contact.locationLabel': 'Location',
    'contact.networkLabel': 'Networks & Code Repositories',
    'contact.linkedinDesc': 'Professional profile',
    'contact.githubDesc': 'Repositories & Source code',
    'contact.availabilityBadge': 'Availability',
    'contact.statusPeriod': 'Timeline:',
    'contact.statusPeriodVal': 'Early 2028',
    'contact.statusLocation': 'Location:',
    'contact.cvNotice':
      'View or save a printable version of my resume in PDF format.',

    // Mobile Menu & Global
    'mobile.role': 'Automation Engineer',
    'mobile.langLabel': 'Language:',

    // Footer & 404
    'footer.role': 'Industrial Automation Engineer',
    'footer.rights': 'All rights reserved.',
    'footer.externalLinksAria': 'External contact links',
    'footer.githubAria': 'Baptiste Demoulin GitHub profile',
    'footer.linkedinAria': 'Baptiste Demoulin LinkedIn profile',
    'footer.emailAria': 'Send an email to Baptiste Demoulin',
    'notFound.title': 'Page Not Found (404)',
    'notFound.description':
      'The technical resource or page you requested does not exist or has been moved.',
    'notFound.backHome': 'Return to homepage',
  },
} as const;
