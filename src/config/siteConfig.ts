// ============================================
// SITE CONFIG - FITSCIENCE
// Edit these values without touching design.
// ============================================

type SiteLanguage = "es" | "en";

export const siteConfig = {
  brand: {
    name: "FITSCIENCE",
    tagline: "Ciencia aplicada al fitness y la nutricion",
    taglineEn: "Science-based fitness and nutrition",
    email: "brosciencespreps@gmail.com",
    phone: "+573053920616",
    whatsapp: "+573053920616",
    whatsappMessage: "Hola FITSCIENCE, quiero agendar una cita. Mi objetivo es: ____",
    whatsappMessageEn: "Hi FITSCIENCE, I want to book a call. My goal is: ____",
    location: "Bogota, Colombia",
    locationEn: "Bogota, Colombia",
    ceo: "Simon Danid Grajales",
  },

  social: {
    instagram: "https://www.instagram.com/fit__science_/",
    tiktok: "https://www.tiktok.com/@fit__science_",
    youtube: "https://www.youtube.com/@Fernanfloo",
  },

  scheduling: {
    url: "",
    provider: "calendly",
  },

  payments: {
    nutrifitscience: "",
    trainfitscience: "",
    planFS1: "",
    planFS2: "",
  },

  analytics: {
    ga4Id: "",
    metaPixelId: "",
  },

  plans: [
    {
      id: "nutrifitscience",
      name: "Nutrifitscience",
      nameEn: "Nutrifitscience",
      duration: "Mensual",
      durationEn: "Monthly",
      price: "Desde $30.000 COP",
      priceCop: 30000,
      description: "Plan nutricional basado en ciencia.",
      descriptionEn: "Science-based nutrition plan.",
      includes: [
        "Evaluacion nutricional inicial",
        "Plan de alimentacion personalizado",
        "Ajustes quincenales",
        "Soporte por WhatsApp",
      ],
      includesEn: [
        "Initial nutrition assessment",
        "Personalized meal strategy",
        "Biweekly adjustments",
        "WhatsApp support",
      ],
      forWhom: "Para quienes buscan mejorar su alimentacion con criterio cientifico.",
      forWhomEn: "For people who want to improve nutrition using scientific criteria.",
      highlight: false,
    },
    {
      id: "trainfitscience",
      name: "Trainfitscience",
      nameEn: "Trainfitscience",
      duration: "Mensual",
      durationEn: "Monthly",
      price: "Desde $45.000 COP",
      priceCop: 45000,
      description: "Plan de entrenamiento estructurado.",
      descriptionEn: "Structured training program.",
      includes: [
        "Evaluacion fisica inicial",
        "Programa de entrenamiento personalizado",
        "Progresiones semanales",
        "Soporte por WhatsApp",
      ],
      includesEn: [
        "Initial physical assessment",
        "Personalized training program",
        "Weekly progressions",
        "WhatsApp support",
      ],
      forWhom: "Para quienes quieren entrenar con estructura y proposito.",
      forWhomEn: "For people who want to train with structure and purpose.",
      highlight: false,
    },
    {
      id: "planFS1",
      name: "Plan FS1",
      nameEn: "Plan FS1",
      duration: "1 mes",
      durationEn: "1 month",
      price: "Desde $60.000 COP",
      priceCop: 60000,
      description: "Nutricion + entrenamiento, enfoque integral.",
      descriptionEn: "Nutrition + training with an integrated approach.",
      includes: [
        "Plan nutricional personalizado",
        "Programa de entrenamiento",
        "Seguimiento semanal",
        "Soporte prioritario por WhatsApp",
        "Ajustes segun progreso",
      ],
      includesEn: [
        "Personalized nutrition plan",
        "Training program",
        "Weekly follow-up",
        "Priority WhatsApp support",
        "Adjustments based on progress",
      ],
      forWhom: "Para quienes quieren un enfoque integral desde el primer mes.",
      forWhomEn: "For people who want a full approach from month one.",
      highlight: true,
    },
    {
      id: "planFS2",
      name: "Plan FS2",
      nameEn: "Plan FS2",
      duration: "2 meses",
      durationEn: "2 months",
      price: "Desde $110.000 COP",
      priceCop: 110000,
      description: "Nutricion + entrenamiento, progreso sostenido.",
      descriptionEn: "Nutrition + training for sustained progress.",
      includes: [
        "Todo lo del Plan FS1",
        "Seguimiento extendido a 2 meses",
        "Ajustes progresivos",
        "Reportes de avance",
        "Prioridad en atencion",
      ],
      includesEn: [
        "Everything in Plan FS1",
        "Extended follow-up for 2 months",
        "Progressive adjustments",
        "Progress reports",
        "Priority support",
      ],
      forWhom: "Para quienes buscan resultados sostenidos con acompanamiento continuo.",
      forWhomEn: "For people seeking sustained results with continuous guidance.",
      highlight: false,
    },
  ],

  team: [
    { name: "Simón Grajales", role: "Nutricionista", roleEn: "Nutritionist", image: "/team/sg.jpg" },
    { name: "Diego Bonnet", role: "Estudiante de Nutrición", roleEn: "Nutrition Student", image: "/team/db.jpg" },
    { name: "no sé tu nombre bro", role: "Estudiante de Fistioterapia", roleEn: "Physiotherapy Student", image: "/team/p.jpg" },
  ],

  testimonials: [
    {
      name: "Laura M.",
      text: "Con un plan claro de entrenamiento y nutricion pude bajar grasa sin dietas extremas ni rebotes.",
      textEn: "With a clear training and nutrition plan, I reduced body fat without extreme diets or rebound.",
      result: "-7 kg en 12 semanas",
      resultEn: "-7 kg in 12 weeks",
      isPlaceholder: false,
    },
    {
      name: "Andres C.",
      text: "Venia estancado hace meses. Ajustamos volumen, tecnica y recuperacion, y volvi a progresar de forma constante.",
      textEn: "I had been stuck for months. We adjusted volume, technique, and recovery, and I started progressing again.",
      result: "+3.8 kg de masa muscular",
      resultEn: "+3.8 kg of muscle mass",
      isPlaceholder: false,
    },
    {
      name: "Valentina R.",
      text: "El seguimiento semanal me ayudo a preparar mi 10K sin lesiones y con mejor energia en cada bloque.",
      textEn: "Weekly follow-up helped me prepare for my 10K without injuries and with better energy in each phase.",
      result: "10K en 48 min",
      resultEn: "10K in 48 min",
      isPlaceholder: false,
    },
  ],
};

export const getWhatsAppLink = (customMessage?: string, language: SiteLanguage = "es") => {
  const fallbackMessage = language === "en" ? siteConfig.brand.whatsappMessageEn : siteConfig.brand.whatsappMessage;
  const msg = encodeURIComponent(customMessage || fallbackMessage);
  return `https://wa.me/${siteConfig.brand.whatsapp.replace("+", "")}?text=${msg}`;
};

export const getSchedulingLink = (language: SiteLanguage = "es") => {
  const defaultMessage =
    language === "en"
      ? "Hi FITSCIENCE, I want to book a call."
      : "Hola FITSCIENCE, quiero agendar una cita.";
  return siteConfig.scheduling.url || getWhatsAppLink(defaultMessage, language);
};

export const getPaymentLink = (planId: string) => {
  const links = siteConfig.payments as Record<string, string>;
  return links[planId] || "";
};

export const trackEvent = (eventName: string, params?: Record<string, string>) => {
  if (siteConfig.analytics.ga4Id && typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", eventName, params);
  }
  if (siteConfig.analytics.metaPixelId && typeof window !== "undefined" && (window as any).fbq) {
    (window as any).fbq("track", eventName, params);
  }
};
