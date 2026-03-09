import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Eye, Lightbulb, Shield, Users } from "lucide-react";
import Layout from "@/components/Layout";
import { getSchedulingLink, siteConfig, trackEvent } from "@/config/siteConfig";
import { useLocalization } from "@/context/LocalizationContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const copy = {
  es: {
    teamLabel: "Nuestro equipo",
    titleA: "Ciencia aplicada al",
    titleB: "fitness y la nutricion",
    introLine1:
      "Somos un equipo conformado por 3 entrenadores: 1 nutricionista, 1 estudiante de nutricion y 1 estudiante de fisioterapia.",
    membersTitleA: "Miembros del",
    membersTitleB: "equipo",
    valuesTitleA: "Nuestros",
    valuesTitleB: "valores",
    valuesSubtitle:
      "En FITSCIENCE creemos que el fitness debe dejar de ser opinion y convertirse en criterio.",
    values: [
      { title: "Evidencia", desc: "Todo lo que hacemos tiene respaldo cientifico." },
      { title: "Claridad", desc: "Planes claros, sin ambiguedades ni marketing vacio." },
      { title: "Sostenibilidad", desc: "Resultados que se mantienen en el tiempo." },
      { title: "Criterio", desc: "Decisiones basadas en ciencia, no en tendencias." },
    ],
    ctaA: "Quieres trabajar",
    ctaB: "con nosotros?",
    schedule: "Agendar cita",
  },
  en: {
    teamLabel: "Our team",
    titleA: "Science applied to",
    titleB: "fitness and nutrition",
    introLine1:
      "We are a team of 3 coaches: 1 nutritionist, 1 nutrition student, and 1 physical therapy student.",
    membersTitleA: "Team",
    membersTitleB: "members",
    valuesTitleA: "Our",
    valuesTitleB: "values",
    valuesSubtitle:
      "At FITSCIENCE we believe fitness should move from opinions to clear criteria.",
    values: [
      { title: "Evidence", desc: "Everything we do is backed by science." },
      { title: "Clarity", desc: "Clear plans, no ambiguity and no empty marketing." },
      { title: "Sustainability", desc: "Results that can be maintained over time." },
      { title: "Criteria", desc: "Decisions based on science, not trends." },
    ],
    ctaA: "Want to work",
    ctaB: "with us?",
    schedule: "Book call",
  },
} as const;

const About = () => {
  const { language } = useLocalization();
  const t = copy[language];

  const handleAgendar = () => {
    trackEvent("click_agendar_cita", { location: "nosotros" });
    window.open(getSchedulingLink(language), "_blank");
  };

  const valueIcons = [
    <BookOpen className="text-primary" size={28} />,
    <Eye className="text-primary" size={28} />,
    <Shield className="text-primary" size={28} />,
    <Lightbulb className="text-primary" size={28} />,
  ];

  return (
    <Layout>
      <section className="pt-28 pb-0 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 mb-4">
            <Users className="text-primary" size={24} />
            <span className="text-sm uppercase tracking-wider text-primary font-semibold">{t.teamLabel}</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }} className="font-heading text-4xl md:text-6xl mb-6">
            {t.titleA} <span className="text-gradient">{t.titleB}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }} className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
            {t.introLine1}
          </motion.p>
        </div>
      </section>

      <section className="section-padding pt-6 md:pt-8 lg:pt-10">
        <div className="container mx-auto">
          <h2 className="font-heading text-3xl md:text-5xl text-center mb-10">
            {t.membersTitleA} <span className="text-gradient">{t.membersTitleB}</span>
          </h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {siteConfig.team.map((member, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors text-center"
              >
                <div className="w-24 h-24 mx-auto rounded-full bg-muted border border-border mb-4 flex items-center justify-center overflow-hidden">
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <Users size={30} className="text-muted-foreground" />
                  )}
                </div>
                <h3 className="font-heading text-xl text-foreground">{member.name}</h3>
                <p className="text-primary text-sm font-semibold mb-1">
                  {language === "es" ? member.role : member.roleEn}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding pt-4 md:pt-6 lg:pt-8 bg-card border-y border-border">
        <div className="container mx-auto">
          <h2 className="font-heading text-3xl md:text-5xl text-center mb-12">
            {t.valuesTitleA} <span className="text-gradient">{t.valuesTitleB}</span>
          </h2>
          <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-10">
            {t.valuesSubtitle}
          </p>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.values.map((value, i) => (
              <motion.div key={i} variants={fadeUp} className="p-6 rounded-xl border border-border hover:border-primary/30 transition-colors text-center">
                <div className="mb-4 flex justify-center">{valueIcons[i]}</div>
                <h3 className="font-heading text-xl text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding text-center">
        <div className="container mx-auto max-w-2xl">
          <h2 className="font-heading text-3xl md:text-5xl mb-6">
            {t.ctaA} <span className="text-gradient">{t.ctaB}</span>
          </h2>
          <button
            onClick={handleAgendar}
            className="bg-gradient-primary text-primary-foreground font-bold px-10 py-4 rounded-lg text-lg uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow"
          >
            {t.schedule} <ArrowRight size={20} className="inline ml-2" />
          </button>
        </div>
      </section>
    </Layout>
  );
};

export default About;
