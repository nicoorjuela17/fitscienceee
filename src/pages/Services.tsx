import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronRight, X } from "lucide-react";
import Layout from "@/components/Layout";
import { getPaymentLink, getSchedulingLink, siteConfig, trackEvent } from "@/config/siteConfig";
import { useLocalization } from "@/context/LocalizationContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const copy = {
  es: {
    titleA: "Nuestros",
    titleB: "servicios y planes",
    subtitle:
      "Cada plan esta disenado con base en evidencia cientifica. Elige el que mejor se adapte a tus objetivos y recibe direccion profesional desde el dia uno.",
    popular: "Mas popular",
    includes: "Que incluye?",
    forWhom: "Para quien es?",
    schedule: "Agendar cita",
    payPlan: "Pagar plan",
    pending: "Link de pago pendiente de configuracion",
    compareA: "Compara los",
    compareB: "planes",
    feature: "Caracteristica",
    features: [
      { feature: "Plan nutricional", values: [true, false, true, true] },
      { feature: "Plan de entrenamiento", values: [false, true, true, true] },
      { feature: "Seguimiento semanal", values: [false, false, true, true] },
      { feature: "Ajustes progresivos", values: [true, true, true, true] },
      { feature: "Soporte WhatsApp", values: [true, true, true, true] },
      { feature: "Reportes de avance", values: [false, false, false, true] },
      { feature: "Prioridad en atencion", values: [false, false, false, true] },
    ],
    ctaTitleA: "Listo para empezar?",
    ctaTitleB: "Agenda tu cita.",
  },
  en: {
    titleA: "Our",
    titleB: "services and plans",
    subtitle:
      "Each plan is designed on scientific evidence. Choose the one that fits your goals and receive professional guidance from day one.",
    popular: "Most popular",
    includes: "What is included?",
    forWhom: "Who is it for?",
    schedule: "Book call",
    payPlan: "Pay plan",
    pending: "Payment link pending setup",
    compareA: "Compare",
    compareB: "plans",
    feature: "Feature",
    features: [
      { feature: "Nutrition plan", values: [true, false, true, true] },
      { feature: "Training plan", values: [false, true, true, true] },
      { feature: "Weekly follow-up", values: [false, false, true, true] },
      { feature: "Progressive adjustments", values: [true, true, true, true] },
      { feature: "WhatsApp support", values: [true, true, true, true] },
      { feature: "Progress reports", values: [false, false, false, true] },
      { feature: "Priority support", values: [false, false, false, true] },
    ],
    ctaTitleA: "Ready to start?",
    ctaTitleB: "Book your call.",
  },
} as const;

const Services = () => {
  const { language, formatPlanPrice } = useLocalization();
  const t = copy[language];

  const handleAgendar = () => {
    trackEvent("click_agendar_cita", { location: "servicios" });
    window.open(getSchedulingLink(language), "_blank");
  };

  return (
    <Layout>
      <section className="pt-28 pb-0 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-6xl mb-4">
            {t.titleA} <span className="text-gradient">{t.titleB}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }} className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t.subtitle}
          </motion.p>
        </div>
      </section>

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
                    {t.popular}
                  </span>
                )}
                <h2 className="font-heading text-3xl text-foreground mb-1">{language === "es" ? plan.name : plan.nameEn}</h2>
                <p className="text-sm text-muted-foreground mb-1">{language === "es" ? plan.duration : plan.durationEn}</p>
                <p className="text-primary font-bold text-2xl mb-4">{formatPlanPrice(plan.priceCop)}</p>
                <p className="text-muted-foreground mb-6">{language === "es" ? plan.description : plan.descriptionEn}</p>

                <div className="mb-4">
                  <h4 className="font-heading text-lg text-foreground mb-3">{t.includes}</h4>
                  <ul className="space-y-2">
                    {(language === "es" ? plan.includes : plan.includesEn).map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                        <ChevronRight size={14} className="text-primary mt-0.5 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-heading text-lg text-foreground mb-2">{t.forWhom}</h4>
                  <p className="text-sm text-muted-foreground">{language === "es" ? plan.forWhom : plan.forWhomEn}</p>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={handleAgendar}
                    className="w-full bg-gradient-primary text-primary-foreground font-semibold py-3 rounded-lg text-sm uppercase tracking-wider hover:opacity-90 transition-opacity"
                  >
                    {t.schedule}
                  </button>
                  {getPaymentLink(plan.id) ? (
                    <a
                      href={getPaymentLink(plan.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center border border-primary/50 text-primary font-semibold py-3 rounded-lg text-sm uppercase tracking-wider hover:bg-primary/10 transition-colors"
                    >
                      {t.payPlan}
                    </a>
                  ) : (
                    <p className="text-xs text-muted-foreground text-center">{t.pending}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-card border-y border-border">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-heading text-3xl md:text-4xl text-center mb-10">
            {t.compareA} <span className="text-gradient">{t.compareB}</span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-muted-foreground font-medium">{t.feature}</th>
                  {siteConfig.plans.map((plan) => (
                    <th key={plan.id} className="text-center py-3 px-4 font-heading text-lg text-foreground">
                      {language === "es" ? plan.name : plan.nameEn}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.features.map((row, i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="py-3 px-4 text-foreground">{row.feature}</td>
                    {row.values.map((value, j) => (
                      <td key={j} className="text-center py-3 px-4">
                        {value ? <Check size={16} className="text-primary mx-auto" /> : <X size={16} className="text-muted-foreground/30 mx-auto" />}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-padding text-center">
        <div className="container mx-auto max-w-2xl">
          <h2 className="font-heading text-3xl md:text-5xl mb-6">
            {t.ctaTitleA} <span className="text-gradient">{t.ctaTitleB}</span>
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

export default Services;
