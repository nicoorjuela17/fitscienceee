import { motion } from "framer-motion";
import { ChevronRight, HelpCircle } from "lucide-react";
import Layout from "@/components/Layout";
import { getSchedulingLink, trackEvent } from "@/config/siteConfig";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.08 } } };

const faqs = [
  { q: "¿Cuánto vale?", a: "Los precios varían según el plan y duración. Agenda una cita para recibir información detallada y una cotización personalizada." },
  { q: "¿Qué incluye el plan?", a: "Cada plan incluye evaluación inicial, programa personalizado (entrenamiento y/o nutrición), seguimiento profesional y soporte por WhatsApp. Los detalles específicos varían según el plan elegido." },
  { q: "¿Qué me garantiza los resultados?", a: "No prometemos milagros. Los resultados dependen de tu adherencia, contexto individual y el seguimiento que te brindamos. Lo que sí garantizamos es una dirección profesional basada en evidencia científica." },
  { q: "¿En cuánto tiempo se ven resultados?", a: "Depende de múltiples factores: punto de partida, adherencia, objetivo y contexto individual. Generalmente, cambios visibles se perciben entre 4 y 12 semanas con buena adherencia. No hacemos promesas de tiempos exactos." },
  { q: "¿Necesito experiencia previa en el gimnasio?", a: "No. Nuestros planes se adaptan a tu nivel, desde principiantes hasta personas con experiencia avanzada. El diagnóstico inicial nos permite diseñar un programa adecuado." },
  { q: "¿El servicio es online o presencial?", a: "Depende del plan. Se confirma durante la cita de diagnóstico. Contamos con opciones adaptables a tu ubicación y necesidades." },
  { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos transferencias bancarias y pagos online. Los métodos específicos se confirman al momento de la compra del plan." },
  { q: "¿Puedo cancelar mi plan?", a: "Sí. Las condiciones de cancelación se explican al adquirir el plan. Contacta con nosotros para más información." },
  { q: "¿Cada cuánto se ajusta el plan?", a: "Los ajustes se realizan de forma periódica según tu progreso. La frecuencia depende del plan contratado: puede ser semanal o quincenal." },
  { q: "¿Necesito suplementos?", a: "No necesariamente. La suplementación se evalúa caso por caso y solo se recomienda cuando hay evidencia de su utilidad para tus objetivos específicos." },
  { q: "¿Atienden personas con condiciones médicas?", a: "Evaluamos cada caso individualmente. Si tienes alguna condición médica, es importante mencionarla en la cita de diagnóstico para adaptar el plan de forma segura." },
  { q: "¿Cómo es la primera cita?", a: "La primera cita es un diagnóstico donde evaluamos tu historial, objetivos, disponibilidad y contexto para diseñar un plan a tu medida. No tiene costo adicional al plan." },
];

const FAQ = () => {
  const handleAgendar = () => {
    trackEvent("click_agendar_cita", { location: "faq" });
    window.open(getSchedulingLink(), "_blank");
  };

  return (
    <Layout>
      <section className="pt-28 pb-16 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
            <HelpCircle className="text-primary mx-auto" size={40} />
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }} className="font-heading text-4xl md:text-6xl mb-4">
            Preguntas <span className="text-gradient">frecuentes</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }} className="text-muted-foreground text-lg">
            Respuestas honestas y directas. Sin rodeos.
          </motion.p>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-4">
            {faqs.map((faq, i) => (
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
            <h2 className="font-heading text-3xl mb-4">¿Tienes otra pregunta?</h2>
            <p className="text-muted-foreground mb-6">Escríbenos o agenda una cita para resolver todas tus dudas.</p>
            <button
              onClick={handleAgendar}
              className="bg-gradient-primary text-primary-foreground font-bold px-8 py-4 rounded-lg uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow"
            >
              Agendar cita
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;
