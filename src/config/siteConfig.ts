// ============================================
// CONFIGURACIÓN DEL SITIO - FITSCIENCE
// Edita estos valores sin tocar el diseño.
// ============================================

export const siteConfig = {
  brand: {
    name: "FITSCIENCE",
    tagline: "Ciencia aplicada al fitness y la nutrición",
    email: "brosciencespreps@gmail.com",
    phone: "+573053920616",
    whatsapp: "+573053920616",
    whatsappMessage: "Hola FITSCIENCE, quiero agendar una cita. Mi objetivo es: ____",
    location: "Bogotá, Colombia",
    ceo: "Simon Danid Grajales",
  },

  social: {
    instagram: "https://instagram.com/fitscience", // ← Reemplazar
    tiktok: "https://tiktok.com/@fitscience", // ← Reemplazar
    youtube: "https://youtube.com/@fitscience", // ← Reemplazar
  },

  scheduling: {
    // Pega tu URL de Calendly o Google Calendar aquí
    url: "", // ← Reemplazar con URL de agendamiento
    provider: "calendly", // "calendly" | "google"
  },

  payments: {
    // Links de pago por plan (Wompi, Mercado Pago, Stripe, etc.)
    nutrifitscience: "", // ← Reemplazar con link de pago
    trainfitscience: "", // ← Reemplazar con link de pago
    planFS1: "", // ← Reemplazar con link de pago
    planFS2: "", // ← Reemplazar con link de pago
  },

  analytics: {
    ga4Id: "", // ← GA4 Measurement ID (G-XXXXXXXXXX)
    metaPixelId: "", // ← Meta Pixel ID
  },

  plans: [
    {
      id: "nutrifitscience",
      name: "Nutrifitscience",
      duration: "Mensual",
      price: "Desde $60.000 COP",
      description: "Plan nutricional basado en ciencia.",
      includes: [
        "Evaluación nutricional inicial",
        "Plan de alimentación personalizado",
        "Ajustes quincenales",
        "Soporte por WhatsApp",
      ],
      forWhom: "Para quienes buscan mejorar su alimentación con criterio científico.",
      highlight: false,
    },
    {
      id: "trainfitscience",
      name: "Trainfitscience",
      duration: "Mensual",
      price: "Desde $110.000 COP",
      description: "Plan de entrenamiento estructurado.",
      includes: [
        "Evaluación física inicial",
        "Programa de entrenamiento personalizado",
        "Progresiones semanales",
        "Soporte por WhatsApp",
      ],
      forWhom: "Para quienes quieren entrenar con estructura y propósito.",
      highlight: false,
    },
    {
      id: "planFS1",
      name: "Plan FS1",
      duration: "1 mes",
      price: "Desde $40.000 COP",
      description: "Nutrición + entrenamiento, enfoque integral.",
      includes: [
        "Plan nutricional personalizado",
        "Programa de entrenamiento",
        "Seguimiento semanal",
        "Soporte prioritario por WhatsApp",
        "Ajustes según progreso",
      ],
      forWhom: "Para quienes quieren un enfoque integral desde el primer mes.",
      highlight: true,
    },
    {
      id: "planFS2",
      name: "Plan FS2",
      duration: "2 meses",
      price: "Desde $30.000 COP",
      description: "Nutrición + entrenamiento, progreso sostenido.",
      includes: [
        "Todo lo del Plan FS1",
        "Seguimiento extendido a 2 meses",
        "Ajustes progresivos",
        "Reportes de avance",
        "Prioridad en atención",
      ],
      forWhom: "Para quienes buscan resultados sostenidos con acompañamiento continuo.",
      highlight: false,
    },
  ],

  team: [
    { name: "Miembro 1", role: "Entrenador", image: "" },
    { name: "Miembro 2", role: "Entrenador", image: "" },
    { name: "Miembro 3", role: "Entrenador", image: "" },
    { name: "Miembro 4", role: "Estudiante de Nutrición", image: "" },
    { name: "Miembro 5", role: "Estudiante de Fisioterapia", image: "" },
    { name: "Miembro 6", role: "Nutricionista", image: "" },
  ],

  testimonials: [
    {
      name: "Nombre del cliente",
      text: "Testimonio de ejemplo. Reemplazar con testimonio real del cliente.",
      result: "Ejemplo: -10kg en 3 meses",
      isPlaceholder: true,
    },
    {
      name: "Nombre del cliente",
      text: "Testimonio de ejemplo. Reemplazar con testimonio real del cliente.",
      result: "Ejemplo: Ganó 5kg de masa muscular",
      isPlaceholder: true,
    },
    {
      name: "Nombre del cliente",
      text: "Testimonio de ejemplo. Reemplazar con testimonio real del cliente.",
      result: "Ejemplo: Mejoró rendimiento deportivo",
      isPlaceholder: true,
    },
  ],
};

// Helper: genera link de WhatsApp
export const getWhatsAppLink = (customMessage?: string) => {
  const msg = encodeURIComponent(customMessage || siteConfig.brand.whatsappMessage);
  return `https://wa.me/${siteConfig.brand.whatsapp.replace("+", "")}?text=${msg}`;
};

// Helper: genera link de agendamiento
export const getSchedulingLink = () => {
  return siteConfig.scheduling.url || getWhatsAppLink("Hola FITSCIENCE, quiero agendar una cita.");
};

// Helper: genera link de pago
export const getPaymentLink = (planId: string) => {
  const links = siteConfig.payments as Record<string, string>;
  return links[planId] || "";
};

// Helper: trackear eventos (GA4 + Meta Pixel)
export const trackEvent = (eventName: string, params?: Record<string, string>) => {
  // GA4
  if (siteConfig.analytics.ga4Id && typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", eventName, params);
  }
  // Meta Pixel
  if (siteConfig.analytics.metaPixelId && typeof window !== "undefined" && (window as any).fbq) {
    (window as any).fbq("track", eventName, params);
  }
};
