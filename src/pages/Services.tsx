import { motion } from "framer-motion";
import { ChevronRight, ArrowRight, Check, X } from "lucide-react";
import Layout from "@/components/Layout";
import { siteConfig, getSchedulingLink, getPaymentLink, trackEvent } from "@/config/siteConfig";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const handleAgendar = () => {
  trackEvent("click_agendar_cita", { location: "servicios" });
  window.open(getSchedulingLink(), "_blank");
};

const Services = () => {
  return (
    <Layout>
      <section className="pt-28 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-6xl mb-4">
            Nuestros <span className="text-gradient">servicios y planes</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }} className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Cada plan está diseñado con base en evidencia científica. Elige el que mejor se adapte a tus objetivos y recibe dirección profesional desde el día uno.
          </motion.p>
        </div>
      </section>

      {/* Plans detail */}
      <section className="section-padding pt-0">
        <div className="container mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {siteConfig.plans.map((plan) => (
              <motion.div
                key={plan.id}
                variants={fadeUp}
                className={`p-8 rounded-xl border transition-all ${
                  plan.highlight ? "border-primary shadow-glow bg-card" : "border-border bg-card"
                }`}
              >
                {plan.highlight && (
                  <span className="inline-block bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                    Más popular
                  </span>
                )}
                <h2 className="font-heading text-3xl text-foreground mb-1">{plan.name}</h2>
                <p className="text-sm text-muted-foreground mb-1">{plan.duration}</p>
                <p className="text-primary font-bold text-2xl mb-4">{plan.price}</p>
                <p className="text-muted-foreground mb-6">{plan.description}</p>

                <div className="mb-4">
                  <h4 className="font-heading text-lg text-foreground mb-3">¿Qué incluye?</h4>
                  <ul className="space-y-2">
                    {plan.includes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                        <ChevronRight size={14} className="text-primary mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-heading text-lg text-foreground mb-2">¿Para quién es?</h4>
                  <p className="text-sm text-muted-foreground">{plan.forWhom}</p>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={handleAgendar}
                    className="w-full bg-gradient-primary text-primary-foreground font-semibold py-3 rounded-lg text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
                  >
                    Agendar cita
                  </button>
                  {getPaymentLink(plan.id) ? (
                    <a
                      href={getPaymentLink(plan.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center border border-primary/50 text-primary font-semibold py-3 rounded-lg text-sm uppercase tracking-wider hover:bg-primary/10 transition-colors"
                    >
                      Pagar plan
                    </a>
                  ) : (
                    <p className="text-xs text-muted-foreground text-center">Link de pago pendiente de configuración</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="section-padding bg-card border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-heading text-3xl md:text-4xl text-center mb-10">
            Compara los <span className="text-gradient">planes</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">Característica</th>
                  {siteConfig.plans.map((p) => (
                    <th key={p.id} className="text-center py-3 px-4 font-heading text-lg text-foreground">{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Plan nutricional", values: [true, false, true, true] },
                  { feature: "Plan de entrenamiento", values: [false, true, true, true] },
                  { feature: "Seguimiento semanal", values: [false, false, true, true] },
                  { feature: "Ajustes progresivos", values: [true, true, true, true] },
                  { feature: "Soporte WhatsApp", values: [true, true, true, true] },
                  { feature: "Reportes de avance", values: [false, false, false, true] },
                  { feature: "Prioridad en atención", values: [false, false, false, true] },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="py-3 px-4 text-foreground">{row.feature}</td>
                    {row.values.map((v, j) => (
                      <td key={j} className="text-center py-3 px-4">
                        {v ? <Check size={16} className="text-primary mx-auto" /> : <X size={16} className="text-muted-foreground/30 mx-auto" />}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding text-center">
        <div className="container mx-auto max-w-2xl">
          <h2 className="font-heading text-3xl md:text-5xl mb-6">
            ¿Listo para empezar? <span className="text-gradient">Agenda tu cita.</span>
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

export default Services;
