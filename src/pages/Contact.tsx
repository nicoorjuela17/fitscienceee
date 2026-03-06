import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import Layout from "@/components/Layout";
import ContactForm from "@/components/ContactForm";
import { siteConfig, getWhatsAppLink, getSchedulingLink, trackEvent } from "@/config/siteConfig";

const Contact = () => {
  const handleAgendar = () => {
    trackEvent("click_agendar_cita", { location: "contacto" });
    window.open(getSchedulingLink(), "_blank");
  };

  return (
    <Layout>
      <section className="pt-28 pb-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-heading text-4xl md:text-6xl mb-4">
            <span className="text-gradient">Contacto</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.2 } }} className="text-muted-foreground text-lg">
            Agenda tu cita, escríbenos o envía un mensaje. Estamos para ayudarte.
          </motion.p>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="p-8 rounded-xl bg-card border border-border">
              <h2 className="font-heading text-2xl text-foreground mb-6">Envíanos un mensaje</h2>
              <ContactForm />
            </motion.div>

            {/* Info */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }} className="space-y-6">
              {/* Agendar */}
              <div className="p-6 rounded-xl bg-card border border-border">
                <h3 className="font-heading text-xl text-foreground mb-3">Agendar cita</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {siteConfig.scheduling.url
                    ? "Reserva tu cita directamente en nuestro calendario."
                    : "Agenda tu cita por WhatsApp o configura un enlace de Calendly/Google Calendar."}
                </p>
                <button
                  onClick={handleAgendar}
                  className="w-full bg-gradient-primary text-primary-foreground font-semibold py-3 rounded-lg uppercase tracking-wider hover:opacity-90 transition-opacity"
                >
                  Agendar cita
                </button>
              </div>

              {/* WhatsApp */}
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_whatsapp", { location: "contacto" })}
                className="flex items-center gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors group"
              >
                <div className="p-3 rounded-full bg-[#25D366]/10 text-[#25D366]">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">WhatsApp</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.brand.whatsapp}</p>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:${siteConfig.brand.email}`}
                className="flex items-center gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors group"
              >
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">Email</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.brand.email}</p>
                </div>
              </a>

              {/* Phone */}
              <a
                href={`tel:${siteConfig.brand.phone}`}
                className="flex items-center gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors group"
              >
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground group-hover:text-primary transition-colors">Teléfono</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.brand.phone}</p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-6 rounded-xl bg-card border border-border">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Ubicación</p>
                  <p className="text-sm text-muted-foreground">{siteConfig.brand.location}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
