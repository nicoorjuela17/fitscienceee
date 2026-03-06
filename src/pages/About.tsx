import { motion } from "framer-motion";
import { Users, ArrowRight, BookOpen, Eye, Shield, Lightbulb } from "lucide-react";
import Layout from "@/components/Layout";
import { siteConfig, getSchedulingLink, trackEvent } from "@/config/siteConfig";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const handleAgendar = () => {
  trackEvent("click_agendar_cita", { location: "nosotros" });
  window.open(getSchedulingLink(), "_blank");
};

const values = [
  { icon: <BookOpen className="text-primary" size={28} />, title: "Evidencia", desc: "Todo lo que hacemos tiene respaldo científico." },
  { icon: <Eye className="text-primary" size={28} />, title: "Claridad", desc: "Planes claros, sin ambigüedades ni marketing vacío." },
  { icon: <Shield className="text-primary" size={28} />, title: "Sostenibilidad", desc: "Resultados que se mantienen en el tiempo." },
  { icon: <Lightbulb className="text-primary" size={28} />, title: "Criterio", desc: "Decisiones basadas en ciencia, no en tendencias." },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-28 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 mb-4">
            <Users className="text-primary" size={24} />
            <span className="text-sm uppercase tracking-wider text-primary font-semibold">Nuestro equipo</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }} className="font-heading text-4xl md:text-6xl mb-6">
            Ciencia aplicada al <span className="text-gradient">fitness y la nutrición</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }} className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
            Somos un equipo conformado por 3 entrenadores, 1 estudiante de nutrición, 1 de fisioterapia y 1 nutricionista. Más de 2 años de experiencia en la industria y el campo. En FITSCIENCE creemos que el fitness debe dejar de ser opinión y convertirse en criterio.
          </motion.p>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding pt-0">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.team.map((member, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors text-center group"
              >
                <div className="w-24 h-24 mx-auto rounded-full bg-muted border-2 border-border group-hover:border-primary/50 transition-colors mb-4 flex items-center justify-center">
                  <Users size={32} className="text-muted-foreground" />
                </div>
                <h3 className="font-heading text-xl text-foreground">{member.name}</h3>
                <p className="text-primary text-sm font-semibold">{member.role}</p>
                <p className="text-xs text-muted-foreground mt-1">← Reemplazar nombre y foto</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-card border-y border-border">
        <div className="container mx-auto">
          <h2 className="font-heading text-3xl md:text-5xl text-center mb-12">
            Nuestros <span className="text-gradient">valores</span>
          </h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div key={i} variants={fadeUp} className="p-6 rounded-xl border border-border hover:border-primary/30 transition-colors text-center">
                <div className="mb-4 flex justify-center">{v.icon}</div>
                <h3 className="font-heading text-xl text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center">
        <div className="container mx-auto max-w-2xl">
          <h2 className="font-heading text-3xl md:text-5xl mb-6">
            ¿Quieres trabajar <span className="text-gradient">con nosotros?</span>
          </h2>
          <button
            onClick={handleAgendar}
            className="bg-gradient-primary text-primary-foreground font-bold px-10 py-4 rounded-lg text-lg uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow"
          >
            Agendar cita <ArrowRight size={20} className="inline ml-2" />
          </button>
        </div>
      </section>
    </Layout>
  );
};

export default About;
