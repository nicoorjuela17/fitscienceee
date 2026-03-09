import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  ClipboardList,
  HelpCircle,
  Star,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import Layout from "@/components/Layout";
import { getPaymentLink, getSchedulingLink, siteConfig, trackEvent } from "@/config/siteConfig";
import { useLocalization } from "@/context/LocalizationContext";
import heroImage from "@/assets/hero-fitness.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const copy = {
  es: {
    heroTitleA: "Entrena con ciencia.",
    heroTitleB: "Alimentate con estrategia.",
    heroTitleC: "Transforma tu cuerpo con direccion profesional.",
    heroSubtitle:
      "Planes de entrenamiento y nutricion disenados por un equipo profesional basado en evidencia cientifica. Resultados sostenibles, sin mitos ni modas.",
    schedule: "Agendar cita",
    viewPlans: "Ver planes",
    credibility: [
      "Programas basados en evidencia, no en opiniones.",
      "Estructura clara: que hacer, por que y como.",
      "Seguimiento y direccion profesional.",
    ],
    problemTitleA: "El fitness esta lleno de ruido.",
    problemTitleB: "Nosotros trabajamos con criterio.",
    problemText:
      "Rutinas copiadas, dietas virales y consejos sin fundamento te hacen perder tiempo. En FITSCIENCE traducimos ciencia real en un plan claro, practico y accionable.",
    howTitleA: "Como",
    howTitleB: "funciona",
    steps: [
      {
        step: "01",
        title: "Diagnostico y objetivos",
        desc: "Evaluamos tu punto de partida, historial y metas para crear un plan a tu medida.",
      },
      {
        step: "02",
        title: "Plan estructurado",
        desc: "Disenamos tu programa de entrenamiento y/o nutricion con base en evidencia cientifica.",
      },
      {
        step: "03",
        title: "Seguimiento y ajustes",
        desc: "Monitoreamos tu progreso y ajustamos el plan con criterio para resultados sostenibles.",
      },
    ],
    plansTitleA: "Nuestros",
    plansTitleB: "planes",
    plansSubtitle: "Elige el plan que mejor se adapte a tus objetivos. Todos incluyen direccion profesional.",
    popular: "Popular",
    payPlan: "Pagar plan",
    viewAll: "Ver todos los detalles",
    teamLabel: "Nuestro equipo",
    aboutTitleA: "Ciencia aplicada,",
    aboutTitleB: "no opinion",
    aboutText:
      "Somos un equipo conformado por 3 entrenadores, 1 estudiante de nutricion, 1 de fisioterapia y 1 nutricionista. En FITSCIENCE creemos que el fitness debe dejar de ser opinion y convertirse en criterio.",
    teamCta: "Conoce al equipo",
    testimonialsTitleA: "Resultados",
    testimonialsTitleB: "que hablan",
    faqTitleA: "Preguntas",
    faqTitleB: "frecuentes",
    faqItems: [
      {
        q: "Cuanto vale?",
        a: "Los precios varian segun el plan y duracion. Agenda una cita para recibir informacion detallada y personalizada.",
      },
      {
        q: "Que incluye el plan?",
        a: "Cada plan incluye evaluacion inicial, programa personalizado y seguimiento profesional. Los detalles especificos varian por plan.",
      },
      {
        q: "Que me garantiza los resultados?",
        a: "No prometemos milagros. Los resultados dependen de tu adherencia, contexto y seguimiento.",
      },
    ],
    faqAll: "Ver todas las preguntas",
    finalTitleA: "Comienza tu transformacion",
    finalTitleB: "con ciencia.",
    finalText: "Agenda tu cita y recibe una direccion clara basada en evidencia, no en tendencias.",
  },
  en: {
    heroTitleA: "Train with science.",
    heroTitleB: "Eat with strategy.",
    heroTitleC: "Transform your body with professional direction.",
    heroSubtitle:
      "Training and nutrition plans designed by a professional evidence-based team. Sustainable results, no myths or trends.",
    schedule: "Book call",
    viewPlans: "View plans",
    credibility: [
      "Evidence-based programs, not opinions.",
      "Clear structure: what to do, why, and how.",
      "Professional follow-up and direction.",
    ],
    problemTitleA: "Fitness is full of noise.",
    problemTitleB: "We work with clear criteria.",
    problemText:
      "Copied routines, viral diets, and ungrounded advice waste your time. At FITSCIENCE we turn science into a clear and actionable plan.",
    howTitleA: "How it",
    howTitleB: "works",
    steps: [
      {
        step: "01",
        title: "Assessment and goals",
        desc: "We evaluate your starting point, history, and goals to create a plan that fits you.",
      },
      {
        step: "02",
        title: "Structured plan",
        desc: "We design your training and nutrition plan based on scientific evidence.",
      },
      {
        step: "03",
        title: "Follow-up and adjustments",
        desc: "We track progress and adjust the plan for sustainable results.",
      },
    ],
    plansTitleA: "Our",
    plansTitleB: "plans",
    plansSubtitle: "Choose the plan that fits your goals. All include professional science-based guidance.",
    popular: "Popular",
    payPlan: "Pay plan",
    viewAll: "View all details",
    teamLabel: "Our team",
    aboutTitleA: "Applied science,",
    aboutTitleB: "not opinions",
    aboutText:
      "We are a team of 3 coaches, 1 nutrition student, 1 physical therapy student, and 1 nutritionist. At FITSCIENCE we replace opinions with criteria.",
    teamCta: "Meet the team",
    testimonialsTitleA: "Results",
    testimonialsTitleB: "that speak",
    faqTitleA: "Frequently",
    faqTitleB: "asked questions",
    faqItems: [
      {
        q: "How much does it cost?",
        a: "Prices vary by plan and duration. Book a call for detailed and personalized information.",
      },
      {
        q: "What is included?",
        a: "Each plan includes initial assessment, personalized programming, and professional follow-up.",
      },
      {
        q: "What guarantees results?",
        a: "We do not promise miracles. Results depend on adherence, context, and follow-up.",
      },
    ],
    faqAll: "View all questions",
    finalTitleA: "Start your transformation",
    finalTitleB: "with science.",
    finalText: "Book your call and get clear direction based on evidence, not trends.",
  },
} as const;

const useAgendar = () => {
  const { language } = useLocalization();
  return () => {
    trackEvent("click_agendar_cita", { location: "home" });
    window.open(getSchedulingLink(language), "_blank");
  };
};

const HeroSection = () => {
  const { language } = useLocalization();
  const t = copy[language];
  const handleAgendar = useAgendar();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Entrenamiento de alto rendimiento" className="w-full h-full object-cover opacity-40" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
          <motion.h1 variants={fadeUp} className="font-heading text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-6">
            {t.heroTitleA} <span className="text-gradient">{t.heroTitleB}</span> {t.heroTitleC}
          </motion.h1>
          <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 font-body">
            {t.heroSubtitle}
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleAgendar}
              className="bg-gradient-primary text-primary-foreground font-bold px-8 py-4 rounded-lg text-lg uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow flex items-center justify-center gap-2"
            >
              {t.schedule} <ArrowRight size={20} />
            </button>
            <Link
              to="/servicios"
              className="border border-primary/50 text-primary font-semibold px-8 py-4 rounded-lg text-lg uppercase tracking-wider hover:bg-primary/10 transition-colors text-center"
            >
              {t.viewPlans}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const CredibilitySection = () => {
  const { language } = useLocalization();
  const t = copy[language];
  const cards = [
    { icon: <Target className="text-primary" size={32} />, text: t.credibility[0] },
    { icon: <ClipboardList className="text-primary" size={32} />, text: t.credibility[1] },
    { icon: <TrendingUp className="text-primary" size={32} />, text: t.credibility[2] },
  ];

  return (
    <section className="section-padding border-b border-border">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((item, i) => (
            <motion.div key={i} variants={fadeUp} className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
              <div className="flex-shrink-0">{item.icon}</div>
              <p className="text-foreground font-medium">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const ProblemSection = () => {
  const { language } = useLocalization();
  const t = copy[language];

  return (
    <section className="section-padding">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl mb-6">
            {t.problemTitleA} <span className="text-gradient">{t.problemTitleB}</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed">
            {t.problemText}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

const HowItWorksSection = () => {
  const { language } = useLocalization();
  const t = copy[language];

  return (
    <section className="section-padding bg-card border-y border-border">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl text-center mb-16">
            {t.howTitleA} <span className="text-gradient">{t.howTitleB}</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.steps.map((item, i) => (
              <motion.div key={i} variants={fadeUp} className="relative p-8 rounded-xl border border-border hover:border-primary/40 transition-colors group">
                <span className="font-heading text-6xl text-primary/20 group-hover:text-primary/40 transition-colors">{item.step}</span>
                <h3 className="font-heading text-2xl text-foreground mt-2 mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const PlansSection = () => {
  const { language, formatPlanPrice } = useLocalization();
  const t = copy[language];
  const handleAgendar = useAgendar();

  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl text-center mb-4">
            {t.plansTitleA} <span className="text-gradient">{t.plansTitleB}</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            {t.plansSubtitle}
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.plans.map((plan) => (
              <motion.div
                key={plan.id}
                variants={fadeUp}
                className={`relative p-6 rounded-xl border transition-all hover:border-primary/50 hover:shadow-glow ${
                  plan.highlight ? "border-primary bg-card shadow-glow" : "border-border bg-card"
                }`}
              >
                {plan.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {t.popular}
                  </span>
                )}
                <h3 className="font-heading text-2xl text-foreground mb-1">{language === "es" ? plan.name : plan.nameEn}</h3>
                <p className="text-muted-foreground text-sm mb-1">{language === "es" ? plan.duration : plan.durationEn}</p>
                <p className="text-primary font-bold text-lg mb-4">{formatPlanPrice(plan.priceCop)}</p>
                <p className="text-sm text-muted-foreground mb-4">{language === "es" ? plan.description : plan.descriptionEn}</p>
                <ul className="space-y-2 mb-6">
                  {(language === "es" ? plan.includes : plan.includesEn).slice(0, 3).map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                      <ChevronRight size={14} className="text-primary mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="space-y-2">
                  <button
                    onClick={handleAgendar}
                    className="w-full bg-gradient-primary text-primary-foreground font-semibold py-2.5 rounded-lg text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
                  >
                    {t.schedule}
                  </button>
                  {getPaymentLink(plan.id) && (
                    <a
                      href={getPaymentLink(plan.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center border border-primary/50 text-primary font-semibold py-2.5 rounded-lg text-sm uppercase tracking-wider hover:bg-primary/10 transition-colors"
                    >
                      {t.payPlan}
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/servicios" className="text-primary hover:underline font-medium inline-flex items-center gap-1">
              {t.viewAll} <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const AboutTeaser = () => {
  const { language } = useLocalization();
  const t = copy[language];

  return (
    <section className="section-padding bg-card border-y border-border">
      <div className="container mx-auto max-w-4xl">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 mb-4">
            <Users className="text-primary" size={24} />
            <span className="text-sm uppercase tracking-wider text-primary font-semibold">{t.teamLabel}</span>
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl mb-6">
            {t.aboutTitleA} <span className="text-gradient">{t.aboutTitleB}</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-8">
            {t.aboutText}
          </motion.p>
          <motion.div variants={fadeUp}>
            <Link to="/nosotros" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline text-lg">
              {t.teamCta} <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const TestimonialsSection = () => {
  const { language } = useLocalization();
  const t = copy[language];

  return (
    <section className="section-padding">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl text-center mb-12">
            <span className="text-gradient">{t.testimonialsTitleA}</span> {t.testimonialsTitleB}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {siteConfig.testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className="text-secondary fill-secondary" />
                  ))}
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-4">
                  "{language === "es" ? testimonial.text : testimonial.textEn}"
                </p>
                <div className="border-t border-border pt-3">
                  <p className="text-foreground font-medium text-sm">{testimonial.name}</p>
                  <p className="text-primary text-xs font-semibold">
                    {language === "es" ? testimonial.result : testimonial.resultEn}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const { language } = useLocalization();
  const t = copy[language];

  return (
    <section className="section-padding bg-card border-y border-border">
      <div className="container mx-auto max-w-3xl">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-12">
            <HelpCircle className="text-primary mx-auto mb-4" size={32} />
            <h2 className="font-heading text-3xl md:text-5xl">
              {t.faqTitleA} <span className="text-gradient">{t.faqTitleB}</span>
            </h2>
          </motion.div>
          <div className="space-y-4">
            {t.faqItems.map((faq, i) => (
              <motion.details
                key={i}
                variants={fadeUp}
                className="group p-5 rounded-xl border border-border hover:border-primary/30 transition-colors"
              >
                <summary className="flex items-center justify-between cursor-pointer font-semibold text-foreground list-none">
                  {faq.q}
                  <ChevronRight size={18} className="text-primary group-open:rotate-90 transition-transform" />
                </summary>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </motion.details>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/faq" className="text-primary hover:underline font-medium inline-flex items-center gap-1">
              {t.faqAll} <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  const { language } = useLocalization();
  const t = copy[language];
  const handleAgendar = useAgendar();

  return (
    <section className="section-padding">
      <div className="container mx-auto max-w-3xl text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} className="font-heading text-4xl md:text-6xl mb-6">
            {t.finalTitleA} <span className="text-gradient">{t.finalTitleB}</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-muted-foreground text-lg mb-8">
            {t.finalText}
          </motion.p>
          <motion.div variants={fadeUp}>
            <button
              onClick={handleAgendar}
              className="bg-gradient-primary text-primary-foreground font-bold px-10 py-4 rounded-lg text-lg uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow animate-pulse-glow"
            >
              {t.schedule}
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <CredibilitySection />
      <ProblemSection />
      <HowItWorksSection />
      <PlansSection />
      <AboutTeaser />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTA />
    </Layout>
  );
};

export default Index;
