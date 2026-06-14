export const translations = {
  es: {
    // Navigation
    navHome: "Inicio",
    navTemplates: "Plantillas",
    navEditor: "Edición",
    navDownload: "Descargar",
    
    // Header & Global Settings
    settingsTitle: "Configuración de la App",
    langLabel: "Idioma de la interfaz",
    themeLabel: "Tema de la aplicación",
    themeLight: "Modo Claro",
    themeDark: "Modo Oscuro",
    masterProfileTitle: "Datos del Perfil Maestro",
    masterProfileDesc: "Información básica que se usará como punto de partida para nuevos CVs.",
    premiumTitle: "Suscripción Premium",
    premiumDesc: "¡Desbloquea plantillas ilimitadas y análisis de CV por Inteligencia Artificial!",
    premiumBtn: "Mejorar a Pro por $4.99/mes",
    legalTitle: "Avisos Legales y Privacidad",
    legalDesc: "Tus datos se procesan 100% de forma local en tu navegador mediante localStorage. Ningún dato personal es transmitido a servidores externos, lo que garantiza total confidencialidad y compatibilidad con directrices de privacidad corporativas.",
    closeBtn: "Cerrar",
    saveBtn: "Guardar",
    
    // Dashboard
    welcomeUser: "¡Hola, {{name}}!",
    welcomeGuest: "¡Bienvenido a CV Builder Pro!",
    profileCompleteness: "Completitud de tu Perfil",
    completenessText: "Tu perfil está al {{percentage}}% completado. ¡Sigue así!",
    completenessTip: "Un perfil al 100% multiplica por 3 tus posibilidades de recibir llamadas.",
    dashboardTipsTitle: "Consejos Importantes para tu CV (Optimización ATS)",
    dashboardTips: [
      "Usa verbos de acción fuertes al iniciar tus logros (ej. 'lideré', 'implementé', 'diseñé').",
      "Cuantifica tus resultados: incluye porcentajes, números o montos de dinero (ej. 'aumenté ventas en un 15%').",
      "Mantén tu currículum en un máximo de 1 o 2 páginas para evitar fatigar al reclutador.",
      "Evita tablas anidadas y gráficos de barras de nivel de habilidades; los escáneres ATS no pueden leerlos correctamente.",
      "Asegúrate de que tu información de contacto esté actualizada y contenga tu LinkedIn profesional.",
      "Utiliza un correo electrónico profesional (ej. nombre.apellido@email.com) en lugar de uno informal."
    ],
    quickSummary: "Resumen de tu Información",
    summaryContact: "Datos de Contacto",
    summaryProfile: "Perfil Profesional",
    summaryExp: "Experiencia Laboral",
    summaryEdu: "Educación",
    summarySkills: "Habilidades",
    editShortcut: "Editar sección",
    sectionEmpty: "No completado aún. Haz clic para rellenar.",
    
    // Templates
    templatesTitle: "Catálogo de Plantillas Profesionales",
    templatesSubtitle: "Selecciona una plantilla optimizada para tu sector y perfil. Todas generan PDFs vectoriales legibles por sistemas ATS.",
    btnSelectTemplate: "Seleccionar plantilla",
    templateSelected: "¡Plantilla activa!",
    
    // Templates names & descriptions
    tMinimalist: "Minimalista",
    tMinimalistDesc: "Optimizado al 100% para ATS. Una sola columna, tipografía estándar limpia, máximo espacio en blanco para lectura rápida.",
    tModern: "Moderno",
    tModernDesc: "Diseño limpio con un sutil toque de color en títulos. Ideal para perfiles corporativos actuales.",
    tClassic: "Clásico / Cronológico",
    tClassicDesc: "Formato tradicional con serif. Perfecto para trayectorias de alta dirección, finanzas y leyes.",
    tFunctional: "Funcional (Habilidades)",
    tFunctionalDesc: "Prioriza competencias sobre fechas. Excelente para cambios de carrera o periodos de inactividad.",
    tHybrid: "Híbrido",
    tHybridDesc: "Combina lo mejor de la estructura cronológica con un apartado visual fuerte de competencias destacadas.",
    tCreative: "Creativo",
    tCreativeDesc: "Cabecera con fondo contrastado y mayor peso visual. Ideal para diseño, marketing y publicidad.",
    tEuropass: "Estilo Europass",
    tEuropassDesc: "Diseño estandarizado europeo con columnas de información estructurada y formato tradicional de la UE.",
    tTech: "Tecnológico / IT",
    tTechDesc: "Énfasis en herramientas de desarrollo, lenguajes de programación y badges de tecnología. Enlaces a repositorios.",
    tAcademic: "Académico / Sin Experiencia",
    tAcademicDesc: "Prioriza educación, proyectos estudiantiles, voluntariado y publicaciones sobre la experiencia corporativa.",
    tHighImpact: "Alto Impacto (US Style)",
    tHighImpactDesc: "Formato americano muy denso, sin foto, centrado al 100% en logros cuantificables y métricas de negocio.",

    // Core Builder Wizard
    wizardTitle: "Creador de Currículum",
    step1: "Contacto",
    step2: "Perfil",
    step3: "Experiencia",
    step4: "Educación",
    step5: "Habilidades",
    step6: "Estilo",
    
    prevBtn: "Anterior",
    nextBtn: "Siguiente",
    
    // Wizard step 1
    photoLabel: "Foto de Perfil (Solo visible en plantillas correspondientes)",
    photoHint: "Formatos PNG o JPG. Recorte circular o cuadrado ajustable.",
    nameLabel: "Nombre Completo",
    jobTitleLabel: "Título Profesional (ej. Desarrollador Web Senior)",
    phoneLabel: "Teléfono Móvil",
    emailLabel: "Email Profesional",
    linkedinLabel: "Enlace a LinkedIn",
    websiteLabel: "Sitio Web / Portafolio",
    
    // Wizard step 2
    summaryTitle: "Resumen Profesional",
    summaryDesc: "Escribe una descripción de 3 a 5 líneas destacando tus mayores fortalezas, años de experiencia y objetivo profesional. Evita lenguaje genérico.",
    summaryPlaceholder: "Desarrollador con más de 5 años de experiencia...",
    
    // Wizard step 3
    expTitle: "Experiencia Profesional",
    expDesc: "Añade tus puestos de trabajo más relevantes. Concéntrate en tus logros en lugar de tus tareas diarias.",
    addExpBtn: "+ Añadir Experiencia",
    companyLabel: "Empresa",
    roleLabel: "Cargo / Puesto",
    datesLabel: "Fechas (ej. 2020 - Presente)",
    achievementsLabel: "Logros y Funciones (Una viñeta por línea)",
    achievementsDesc: "Consejo: Usa la metodología PAR (Problema-Acción-Resultado). Ejemplo: 'Reduje el consumo de memoria en un 25% mediante la optimización de queries'.",
    achievementsPlaceholder: "- Logro principal cuantificado\n- Acción relevante y herramienta utilizada",
    
    // Wizard step 4
    eduTitle: "Educación y Formación",
    eduDesc: "Añade tus títulos académicos relevantes, certificaciones y cursos importantes.",
    addEduBtn: "+ Añadir Educación",
    degreeLabel: "Grado / Título",
    institutionLabel: "Institución / Universidad",
    
    // Wizard step 5
    skillsTitle: "Habilidades y Competencias",
    skillsDesc: "Separa tus habilidades técnicas (herramientas, software, lenguajes) de tus habilidades blandas (comunicación, liderazgo).",
    hardSkillsLabel: "Habilidades Técnicas / Hard Skills (Separadas por comas)",
    softSkillsLabel: "Habilidades Blandas / Soft Skills (Separadas por comas)",
    skillsPlaceholder: "React, TypeScript, CSS (Separados por coma)",
    
    // Wizard step 6 - Customization Panel
    customColors: "Paleta de Colores",
    customFont: "Tipografía de Letra",
    customMargins: "Márgenes del CV (Espaciado)",
    customFontSizes: "Tamaños de Letra",
    marginCompact: "Compacto (Estrecho)",
    marginBalanced: "Balanceado (Medio)",
    marginSpacious: "Espacioso (Ancho)",
    sizeTitleLabel: "Tamaño de Título Principal",
    sizeSectionLabel: "Tamaño de Títulos de Sección",
    sizeBodyLabel: "Tamaño de Texto de Cuerpo",
    
    // Crop Modal
    cropTitle: "Ajustar Foto de Perfil",
    cropCircle: "Corte Circular",
    cropSquare: "Corte Cuadrado",
    cropApply: "Aplicar Recorte",
    
    // Download
    downloadTitle: "Descargar y Previsualizar",
    downloadSubtitle: "Revisa los detalles antes de exportar. El PDF final contiene texto indexable en capas, ideal para sistemas ATS.",
    btnDownloadPdf: "Descargar como PDF (Indexable)",
    btnDownloadPng: "Descargar como PNG (Alta Resol.)",
    btnShare: "Compartir CV",
    atsAlertTitle: "Advertencia sobre la Optimización ATS",
    atsAlertText: "Has seleccionado una plantilla con foto, dos columnas o elementos visuales. Aunque el PDF exportará texto legible, algunos sistemas ATS gubernamentales o antiguos procesan mejor currículums en formato minimalista de una sola columna y sin fotografía. Te recomendamos la plantilla 'Minimalista' para vacantes filtradas por bots.",
    atsCleanTitle: "Diseño 100% Optimizado para ATS",
    atsCleanText: "¡Excelente elección! Esta plantilla cumple con todas las directrices internacionales para superar filtros automáticos de reclutamiento (ATS). El PDF final es 100% accesible.",
    shareSuccess: "¡Enlace copiado al portapapeles o compartido con éxito!"
  },
  en: {
    // Navigation
    navHome: "Home",
    navTemplates: "Templates",
    navEditor: "Edit",
    navDownload: "Download",
    
    // Header & Global Settings
    settingsTitle: "App Settings",
    langLabel: "Interface Language",
    themeLabel: "App Theme",
    themeLight: "Light Mode",
    themeDark: "Dark Mode",
    masterProfileTitle: "Master Profile Data",
    masterProfileDesc: "Basic information used as a starting point for new CVs.",
    premiumTitle: "Premium Subscription",
    premiumDesc: "Unlock unlimited templates and AI-powered CV analysis!",
    premiumBtn: "Upgrade to Pro for $4.99/mo",
    legalTitle: "Legal Notice & Privacy",
    legalDesc: "Your data is processed 100% locally in your browser using localStorage. No personal information is transmitted to external servers, guaranteeing complete confidentiality and alignment with corporate privacy guidelines.",
    closeBtn: "Close",
    saveBtn: "Save",
    
    // Dashboard
    welcomeUser: "Hello, {{name}}!",
    welcomeGuest: "Welcome to CV Builder Pro!",
    profileCompleteness: "Profile Completeness",
    completenessText: "Your profile is {{percentage}}% complete. Keep going!",
    completenessTip: "A 100% complete profile multiplies your chances of receiving recruiter calls by 3.",
    dashboardTipsTitle: "Important Tips for your CV (ATS Optimization)",
    dashboardTips: [
      "Use strong action verbs to start your achievements (e.g., 'led', 'implemented', 'designed').",
      "Quantify your results: include percentages, numbers, or budget figures (e.g., 'increased sales by 15%').",
      "Keep your resume to a maximum of 1 or 2 pages to avoid tiring the recruiter.",
      "Avoid nested tables and skill level rating bars; ATS scanners cannot read them correctly.",
      "Ensure your contact details are updated and contain your professional LinkedIn link.",
      "Use a professional email address (e.g., name.surname@email.com) instead of an informal one."
    ],
    quickSummary: "Profile Summary",
    summaryContact: "Contact Details",
    summaryProfile: "Professional Profile",
    summaryExp: "Work Experience",
    summaryEdu: "Education",
    summarySkills: "Skills",
    editShortcut: "Edit section",
    sectionEmpty: "Not completed yet. Click to fill in.",
    
    // Templates
    templatesTitle: "Professional Templates Catalog",
    templatesSubtitle: "Select a template optimized for your industry. All templates generate vector PDFs readable by ATS systems.",
    btnSelectTemplate: "Select template",
    templateSelected: "Active template!",
    
    // Templates names & descriptions
    tMinimalist: "Minimalist",
    tMinimalistDesc: "100% ATS optimized. Single column, clean standard typography, maximum white space for quick reading.",
    tModern: "Modern",
    tModernDesc: "Clean design with a subtle touch of color in titles. Ideal for contemporary corporate profiles.",
    tClassic: "Classic / Chronological",
    tClassicDesc: "Traditional format with serif font. Perfect for executive, financial, and legal trajectories.",
    tFunctional: "Functional (Skills-based)",
    tFunctionalDesc: "Prioritizes skills over dates. Great for career changes or gaps in employment.",
    tHybrid: "Hybrid",
    tHybridDesc: "Combines the best of chronological structure with a high-visibility skills highlight section.",
    tCreative: "Creative",
    tCreativeDesc: "Header with high contrast background and strong visual weight. Perfect for design, marketing, and PR.",
    tEuropass: "Europass Style",
    tEuropassDesc: "Standardized European design with structured information columns and official EU format.",
    tTech: "Technological / IT",
    tTechDesc: "Emphasis on software tools, coding languages, and tech badges. Repository link support.",
    tAcademic: "Academic / Entry Level",
    tAcademicDesc: "Prioritizes education, student projects, volunteering, and publications over corporate experience.",
    tHighImpact: "High Impact (US Style)",
    tHighImpactDesc: "Very dense American layout, no photo, 100% focused on quantifiable results and business metrics.",

    // Core Builder Wizard
    wizardTitle: "Resume Builder",
    step1: "Contact",
    step2: "Profile",
    step3: "Experience",
    step4: "Education",
    step5: "Skills",
    step6: "Style",
    
    prevBtn: "Previous",
    nextBtn: "Next",
    
    // Wizard step 1
    photoLabel: "Profile Photo (Only visible in templates that support it)",
    photoHint: "PNG or JPG formats. Adjustable circular or square cropping.",
    nameLabel: "Full Name",
    jobTitleLabel: "Professional Title (e.g., Senior Web Developer)",
    phoneLabel: "Mobile Phone",
    emailLabel: "Professional Email",
    linkedinLabel: "LinkedIn Link",
    websiteLabel: "Website / Portfolio",
    
    // Wizard step 2
    summaryTitle: "Professional Summary",
    summaryDesc: "Write a 3 to 5 lines description highlighting your top strengths, years of experience, and career goal. Avoid generic language.",
    summaryPlaceholder: "Developer with over 5 years of experience...",
    
    // Wizard step 3
    expTitle: "Work Experience",
    expDesc: "Add your most relevant job positions. Focus on your accomplishments rather than your daily tasks.",
    addExpBtn: "+ Add Experience",
    companyLabel: "Company",
    roleLabel: "Job Title / Role",
    datesLabel: "Dates (e.g., 2020 - Present)",
    achievementsLabel: "Achievements & Responsibilities (One bullet point per line)",
    achievementsDesc: "Tip: Use the STAR methodology. Example: 'Reduced memory usage by 25% by optimizing database queries'.",
    achievementsPlaceholder: "- Quantified core achievement\n- Relevant action and tools used",
    
    // Wizard step 4
    eduTitle: "Education & Training",
    eduDesc: "Add your relevant degrees, certifications, and courses.",
    addEduBtn: "+ Add Education",
    degreeLabel: "Degree / Certification",
    institutionLabel: "Institution / University",
    
    // Wizard step 5
    skillsTitle: "Skills & Core Competencies",
    skillsDesc: "Separate your technical skills (languages, software, tools) from your interpersonal soft skills.",
    hardSkillsLabel: "Technical Skills / Hard Skills (Comma-separated)",
    softSkillsLabel: "Soft Skills (Comma-separated)",
    skillsPlaceholder: "React, TypeScript, CSS (Comma-separated)",
    
    // Wizard step 6 - Customization Panel
    customColors: "Color Palette",
    customFont: "Typography",
    customMargins: "Page Margins (Spacing)",
    customFontSizes: "Font Sizes",
    marginCompact: "Compact (Narrow)",
    marginBalanced: "Balanced (Medium)",
    marginSpacious: "Spacious (Wide)",
    sizeTitleLabel: "Main Title size",
    sizeSectionLabel: "Section Titles size",
    sizeBodyLabel: "Body Text size",
    
    // Crop Modal
    cropTitle: "Adjust Profile Photo",
    cropCircle: "Circular Crop",
    cropSquare: "Square Crop",
    cropApply: "Apply Crop",
    
    // Download
    downloadTitle: "Download & Preview",
    downloadSubtitle: "Review the details before exporting. The final PDF contains selectable vector text layers, optimal for ATS.",
    btnDownloadPdf: "Download as PDF (ATS-Friendly)",
    btnDownloadPng: "Download as PNG (High-Res)",
    btnShare: "Share CV",
    atsAlertTitle: "ATS Optimization Warning",
    atsAlertText: "You have selected a template with a photo, two columns, or heavy visual elements. Although the exported PDF will contain selectable text, some legacy or government ATS systems parse single-column minimalist resumes with no images better. We recommend using the 'Minimalist' template for job boards pre-screened by bots.",
    atsCleanTitle: "100% ATS Optimized Design",
    atsCleanText: "Great choice! This template follows international guidelines to clear automated applicant tracking (ATS) filters. The final PDF is 100% accessible.",
    shareSuccess: "Link copied to clipboard or shared successfully!"
  }
};
