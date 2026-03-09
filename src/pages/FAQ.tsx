import { motion } from "framer-motion";
import { ChevronRight, HelpCircle } from "lucide-react";
import Layout from "@/components/Layout";
import { getSchedulingLink, trackEvent } from "@/config/siteConfig";
import { useLocalization } from "@/context/LocalizationContext";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

const copy = {
  es: {
    titleA: "Preguntas",
    titleB: "frecuentes",
    subtitle: "Respuestas honestas y directas. Sin rodeos.",
    faqs: [
      {
        q: "Cuanto vale?",
        a: "Los precios varian segun el plan y duracion. Agenda una cita para recibir informacion detallada y una cotizacion personalizada.",
      },
      {
        q: "Que incluye el plan?",
        a: "Cada plan incluye evaluacion inicial, programa personalizado, seguimiento profesional y soporte por WhatsApp.",
      },
      {
        q: "Que me garantiza los resultados?",
        a: "No prometemos milagros. Los resultados dependen de tu adherencia, contexto individual y seguimiento.",
      },
      {
        q: "En cuanto tiempo se ven resultados?",
        a: "Depende de multiples factores. Generalmente, cambios visibles se perciben entre 4 y 12 semanas con buena adherencia.",
      },
      {
        q: "Necesito experiencia previa en el gimnasio?",
        a: "No. Nuestros planes se adaptan a tu nivel, desde principiantes hasta personas con experiencia avanzada.",
      },
      {
        q: "El servicio es online o presencial?",
        a: "Depende del plan. Se confirma durante la cita de diagnostico.",
      },
      {
        q: "Que metodos de pago aceptan?",
        a: "Aceptamos transferencias bancarias y pagos online. Los metodos especificos se confirman al momento de la compra.",
      },
      {
        q: "Puedo cancelar mi plan?",
        a: "Si. Las condiciones de cancelacion se explican al adquirir el plan.",
      },
      {
        q: "Cada cuanto se ajusta el plan?",
        a: "Los ajustes se realizan de forma periodica segun tu progreso. Puede ser semanal o quincenal.",
      },
      {
        q: "Necesito suplementos?",
        a: "No necesariamente. La suplementacion se evalua caso por caso.",
      },
      {
        q: "Atienden personas con condiciones medicas?",
        a: "Evaluamos cada caso individualmente y adaptamos el plan de forma segura cuando corresponde.",
      },
      {
        q: "Como es la primera cita?",
        a: "La primera cita es un diagnostico para entender historial, objetivos y contexto, y definir un plan a tu medida.",
      },
    ],
    otherQuestion: "Tienes otra pregunta?",
    otherText: "Escribenos o agenda una cita para resolver todas tus dudas.",
    schedule: "Agendar cita",
  },
  en: {
    titleA: "Frequently",
    titleB: "asked questions",
    subtitle: "Honest and direct answers. No fluff.",
    faqs: [
      {
        q: "How much does it cost?",
        a: "Prices vary depending on plan and duration. Book a call to receive detailed and personalized information.",
      },
      {
        q: "What is included in a plan?",
        a: "Each plan includes initial assessment, personalized programming, professional follow-up, and WhatsApp support.",
      },
      {
        q: "What guarantees results?",
        a: "We do not promise miracles. Results depend on your adherence, context, and follow-up.",
      },
      {
        q: "How fast can I see results?",
        a: "It depends on many factors. In general, visible changes appear between 4 and 12 weeks with good adherence.",
      },
      {
        q: "Do I need previous gym experience?",
        a: "No. Our plans are adapted to your level, from beginners to advanced trainees.",
      },
      {
        q: "Is the service online or in person?",
        a: "It depends on the plan. It is confirmed during your assessment call.",
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept bank transfers and online payments. Specific methods are confirmed at purchase time.",
      },
      {
        q: "Can I cancel my plan?",
        a: "Yes. Cancellation terms are explained when you purchase the plan.",
      },
      {
        q: "How often is the plan adjusted?",
        a: "Adjustments are made periodically according to your progress. It can be weekly or biweekly.",
      },
      {
        q: "Do I need supplements?",
        a: "Not necessarily. Supplementation is evaluated case by case.",
      },
      {
        q: "Do you work with people with medical conditions?",
        a: "We evaluate each case individually and adapt the plan safely when appropriate.",
      },
      {
        q: "How is the first call?",
        a: "The first call is an assessment to understand your history, goals, and context, then define your plan.",
      },
    ],
    otherQuestion: "Do you have another question?",
    otherText: "Write to us or book a call to solve all your doubts.",
    schedule: "Book call",
  },
} as const;

const FAQ = () => {
  const { language } = useLocalization();
  const t = copy[language];

  const handleAgendar = () => {
    trackEvent("click_agendar_cita", { location: "faq" });
    window.open(getSchedulingLink(language), "_blank");
  };

  return (
    <Layout>
      <section className="pt-28 pb-0 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
            <HelpCircle className="text-primary mx-auto" size={40} />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }} className="font-heading text-4xl md:text-6xl mb-4">
            {t.titleA} <span className="text-gradient">{t.titleB}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }} className="text-muted-foreground text-lg">
            {t.subtitle}
          </motion.p>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-4">
            {t.faqs.map((faq, i) => (
              <motion.details
                key={i}
                variants={fadeUp}
                className="group p-5 rounded-xl border border-border hover:border-primary/30 transition-colors bg-card"
              >
                <summary className="flex items-center justify-between cursor-pointer font-semibold text-foreground list-none">
                  {faq.q}
                  <ChevronRight size={18} className="text-primary group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                </summary>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </motion.details>
            ))}
          </motion.div>

          <div className="text-center mt-16">
            <h2 className="font-heading text-3xl mb-4">{t.otherQuestion}</h2>
            <p className="text-muted-foreground mb-6">{t.otherText}</p>
            <button
              onClick={handleAgendar}
              className="bg-gradient-primary text-primary-foreground font-bold px-8 py-4 rounded-lg uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow"
            >
              {t.schedule}
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
