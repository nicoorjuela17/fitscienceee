import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, Target, ClipboardList, TrendingUp, Users, Star, HelpCircle, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import ContactForm from "@/components/ContactForm";
import { siteConfig, getSchedulingLink, getPaymentLink, trackEvent } from "@/config/siteConfig";
import heroImage from "@/assets/hero-fitness.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const handleAgendar = () => {
  trackEvent("click_agendar_cita", { location: "home" });
  window.open(getSchedulingLink(), "_blank");
};

// ===================== HERO =====================
const HeroSection = () => (
  <section className="relative min-h-screen flex items-center overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroImage} alt="Entrenamiento de alto rendimiento" className="w-full h-full object-cover opacity-40" loading="eager" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
    </div>
    <div className="container mx-auto px-4 relative z-10 pt-20">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="max-w-3xl"
      >
        <motion.h1 variants={fadeUp} className="font-heading text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-6">
          Entrena con ciencia.{" "}
          <span className="text-gradient">Aliméntate con estrategia.</span>{" "}
          Transforma tu cuerpo con dirección profesional.
        </motion.h1>
        <motion.p variants={fadeUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8 font-body">
          Planes de entrenamiento y nutrición diseñados por un equipo basado en evidencia. Resultados sostenibles, sin mitos ni modas.
        </motion.p>
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleAgendar}
            className="bg-gradient-primary text-primary-foreground font-bold px-8 py-4 rounded-lg text-lg uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow flex items-center justify-center gap-2"
          >
            Agendar cita <ArrowRight size={20} />
          </button>
          <Link
            to="/servicios"
            className="border border-primary/50 text-primary font-semibold px-8 py-4 rounded-lg text-lg uppercase tracking-wider hover:bg-primary/10 transition-colors text-center"
          >
            Ver planes
          </Link>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

// ===================== CREDIBILITY =====================
const CredibilitySection = () => (
  <section className="section-padding border-b border-border">
    <div className="container mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={stagger}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {[
          { icon: <Target className="text-primary" size={32} />, text: "Programas basados en evidencia, no en opiniones." },
          { icon: <ClipboardList className="text-primary" size={32} />, text: "Estructura clara: qué hacer, por qué y cómo." },
          { icon: <TrendingUp className="text-primary" size={32} />, text: "Seguimiento y dirección profesional." },
        ].map((item, i) => (
          <motion.div key={i} variants={fadeUp} className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
            <div className="flex-shrink-0">{item.icon}</div>
            <p className="text-foreground font-medium">{item.text}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

// ===================== PROBLEM =====================
const ProblemSection = () => (
  <section className="section-padding">
    <div className="container mx-auto max-w-4xl text-center">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
        <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl mb-6">
          El fitness está lleno de ruido.{" "}
          <span className="text-gradient">Nosotros trabajamos con criterio.</span>
        </motion.h2>
        <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed">
          Rutinas copiadas, dietas virales y consejos sin fundamento te hacen perder tiempo. En FITSCIENCE traducimos ciencia real — fisiología, nutrición y entrenamiento — en un plan claro, práctico y accionable.
        </motion.p>
      </motion.div>
    </div>
  </section>
);

// ===================== HOW IT WORKS =====================
const HowItWorksSection = () => (
  <section className="section-padding bg-card border-y border-border">
    <div className="container mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
        <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl text-center mb-16">
          Cómo <span className="text-gradient">funciona</span>
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { step: "01", title: "Diagnóstico y objetivos", desc: "Evaluamos tu punto de partida, historial y metas para crear un plan a tu medida." },
            { step: "02", title: "Plan estructurado", desc: "Diseñamos tu programa de entrenamiento y/o nutrición con base en evidencia científica." },
            { step: "03", title: "Seguimiento y ajustes", desc: "Monitoreamos tu progreso y ajustamos el plan con criterio para resultados sostenibles." },
          ].map((item, i) => (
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

// ===================== PLANS =====================
const PlansSection = () => (
  <section className="section-padding">
    <div className="container mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
        <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl text-center mb-4">
          Nuestros <span className="text-gradient">planes</span>
        </motion.h2>
        <motion.p variants={fadeUp} className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Elige el plan que mejor se adapte a tus objetivos. Todos incluyen dirección profesional basada en ciencia.
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.plans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={fadeUp}
              className={`relative p-6 rounded-xl border transition-all hover:border-primary/50 hover:shadow-glow ${
                plan.highlight
                  ? "border-primary bg-card shadow-glow"
                  : "border-border bg-card"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Popular
                </span>
              )}
              <h3 className="font-heading text-2xl text-foreground mb-1">{plan.name}</h3>
              <p className="text-muted-foreground text-sm mb-1">{plan.duration}</p>
              <p className="text-primary font-bold text-lg mb-4">{plan.price}</p>
              <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
              <ul className="space-y-2 mb-6">
                {plan.includes.slice(0, 3).map((item, i) => (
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
                  Agendar cita
                </button>
                {getPaymentLink(plan.id) && (
                  <a
                    href={getPaymentLink(plan.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center border border-primary/50 text-primary font-semibold py-2.5 rounded-lg text-sm uppercase tracking-wider hover:bg-primary/10 transition-colors"
                  >
                    Pagar plan
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/servicios"
            className="text-primary hover:underline font-medium inline-flex items-center gap-1"
          >
            Ver todos los detalles <ArrowRight size={16} />
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

// ===================== ABOUT TEASER =====================
const AboutTeaser = () => (
  <section className="section-padding bg-card border-y border-border">
    <div className="container mx-auto max-w-4xl">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center">
        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 mb-4">
          <Users className="text-primary" size={24} />
          <span className="text-sm uppercase tracking-wider text-primary font-semibold">Nuestro equipo</span>
        </motion.div>
        <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl mb-6">
          Ciencia aplicada, <span className="text-gradient">no opinión</span>
        </motion.h2>
        <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-8">
          Somos un equipo conformado por 3 entrenadores, 1 estudiante de nutrición, 1 de fisioterapia y 1 nutricionista. Más de 2 años de experiencia en la industria y el campo. En FITSCIENCE creemos que el fitness debe dejar de ser opinión y convertirse en criterio.
        </motion.p>
        <motion.div variants={fadeUp}>
          <Link
            to="/nosotros"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline text-lg"
          >
            Conoce al equipo <ArrowRight size={18} />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

// ===================== TESTIMONIALS =====================
const TestimonialsSection = () => (
  <section className="section-padding">
    <div className="container mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
        <motion.h2 variants={fadeUp} className="font-heading text-3xl md:text-5xl text-center mb-12">
          <span className="text-gradient">Resultados</span> que hablan
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
            >
              {t.isPlaceholder && (
                <span className="inline-block bg-secondary/20 text-secondary text-xs font-bold px-2 py-0.5 rounded mb-3 uppercase">
                  Ejemplo
                </span>
              )}
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="text-secondary fill-secondary" />
                ))}
              </div>
              <p className="text-foreground text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="border-t border-border pt-3">
                <p className="text-foreground font-medium text-sm">{t.name}</p>
                <p className="text-primary text-xs font-semibold">{t.result}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

// ===================== FAQ =====================
const FAQSection = () => {
  const faqs = [
    {
      q: "¿Cuánto vale?",
      a: "Los precios varían según el plan y duración. Agenda una cita para recibir información detallada y personalizada.",
    },
    {
      q: "¿Qué incluye el plan?",
      a: "Cada plan incluye evaluación inicial, programa personalizado y seguimiento profesional. Los detalles específicos varían por plan.",
    },
    {
      q: "¿Qué me garantiza los resultados?",
      a: "No prometemos milagros. Los resultados dependen de tu adherencia, contexto y el seguimiento que te brindamos. Lo que sí garantizamos es dirección basada en evidencia.",
    },
  ];

  return (
    <section className="section-padding bg-card border-y border-border">
      <div className="container mx-auto max-w-3xl">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.div variants={fadeUp} className="text-center mb-12">
            <HelpCircle className="text-primary mx-auto mb-4" size={32} />
            <h2 className="font-heading text-3xl md:text-5xl">
              Preguntas <span className="text-gradient">frecuentes</span>
            </h2>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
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
              Ver todas las preguntas <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// ===================== FINAL CTA =====================
const FinalCTA = () => (
  <section className="section-padding">
    <div className="container mx-auto max-w-3xl text-center">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
        <motion.h2 variants={fadeUp} className="font-heading text-4xl md:text-6xl mb-6">
          Comienza tu transformación{" "}
          <span className="text-gradient">con ciencia.</span>
        </motion.h2>
        <motion.p variants={fadeUp} className="text-muted-foreground text-lg mb-8">
          Agenda tu cita y recibe una dirección clara basada en evidencia, no en tendencias.
        </motion.p>
        <motion.div variants={fadeUp}>
          <button
            onClick={handleAgendar}
            className="bg-gradient-primary text-primary-foreground font-bold px-10 py-4 rounded-lg text-lg uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow animate-pulse-glow"
          >
            Agendar cita
          </button>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

// ===================== HOME PAGE =====================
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
