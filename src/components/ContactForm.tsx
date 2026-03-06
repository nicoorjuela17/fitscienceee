import { useState } from "react";
import { siteConfig, trackEvent } from "@/config/siteConfig";

interface ContactFormProps {
  compact?: boolean;
}

const objectives = [
  "Perder grasa",
  "Ganar músculo",
  "Rendimiento deportivo",
  "Recomposición corporal",
  "Salud general",
  "Otro",
];

const availability = ["Mañana", "Tarde", "Noche"];

const ContactForm = ({ compact = false }: ContactFormProps) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    trackEvent("form_submit", { location: compact ? "home" : "contact" });

    // Simulate submission - replace with actual backend
    await new Promise((r) => setTimeout(r, 1000));

    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">✓</div>
        <h3 className="font-heading text-2xl text-primary mb-2">¡Mensaje enviado!</h3>
        <p className="text-muted-foreground">
          Te contactaremos pronto. También puedes escribirnos por WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "space-y-4"}>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Nombre *</label>
          <input
            type="text"
            required
            maxLength={100}
            className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            placeholder="Tu nombre"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">WhatsApp *</label>
          <input
            type="tel"
            required
            maxLength={20}
            className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            placeholder="+57 300 000 0000"
          />
        </div>
      </div>

      {!compact && (
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Email</label>
          <input
            type="email"
            maxLength={255}
            className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            placeholder="tu@email.com"
          />
        </div>
      )}

      <div className={compact ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "grid grid-cols-1 md:grid-cols-2 gap-4"}>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Objetivo *</label>
          <select
            required
            className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          >
            <option value="">Selecciona...</option>
            {objectives.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Disponibilidad</label>
          <select className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all">
            <option value="">Selecciona...</option>
            {availability.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>
      </div>

      {!compact && (
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">Mensaje</label>
          <textarea
            rows={4}
            maxLength={1000}
            className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
            placeholder="Cuéntanos más sobre tus objetivos..."
          />
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-primary text-primary-foreground font-semibold py-3 px-6 rounded-lg text-sm uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {loading ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
};

export default ContactForm;
