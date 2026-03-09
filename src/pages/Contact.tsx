import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import ContactForm from "@/components/ContactForm";
import { useLocalization } from "@/context/LocalizationContext";

const copy = {
  es: {
    title: "Contacto",
    subtitle: "Escribenos y te contactamos segun el medio que prefieras.",
    formTitle: "Envianos un mensaje",
  },
  en: {
    title: "Contact",
    subtitle: "Write to us and we will contact you through your preferred method.",
    formTitle: "Send us a message",
  },
} as const;

const Contact = () => {
  const { language } = useLocalization();
  const t = copy[language];

  return (
    <Layout>
      <section className="pt-28 pb-0 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-6xl mb-4">
            <span className="text-gradient">{t.title}</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }} className="text-muted-foreground text-lg">
            {t.subtitle}
          </motion.p>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container mx-auto max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-8 rounded-xl bg-card border border-border">
            <h2 className="font-heading text-2xl text-foreground mb-6">{t.formTitle}</h2>
            <ContactForm />
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
