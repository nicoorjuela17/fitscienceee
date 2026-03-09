import { useMemo, useState } from "react";
import { trackEvent } from "@/config/siteConfig";
import { useLocalization } from "@/context/LocalizationContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";

type ContactMethod = "whatsapp" | "email";
type CountryIso = "CO" | "US" | "MX" | "ES" | "AR" | "CL" | "PE";

const countryOptions: ReadonlyArray<{
  iso: CountryIso;
  flagSrc: string;
  dialCode: string;
  phoneExample: string;
}> = [
  { iso: "CO", flagSrc: "https://flagcdn.com/w20/co.png", dialCode: "+57", phoneExample: "300 000 0000" },
  { iso: "US", flagSrc: "https://flagcdn.com/w20/us.png", dialCode: "+1", phoneExample: "555 123 4567" },
  { iso: "MX", flagSrc: "https://flagcdn.com/w20/mx.png", dialCode: "+52", phoneExample: "55 1234 5678" },
  { iso: "ES", flagSrc: "https://flagcdn.com/w20/es.png", dialCode: "+34", phoneExample: "612 345 678" },
  { iso: "AR", flagSrc: "https://flagcdn.com/w20/ar.png", dialCode: "+54", phoneExample: "11 2345 6789" },
  { iso: "CL", flagSrc: "https://flagcdn.com/w20/cl.png", dialCode: "+56", phoneExample: "9 1234 5678" },
  { iso: "PE", flagSrc: "https://flagcdn.com/w20/pe.png", dialCode: "+51", phoneExample: "912 345 678" },
];

const copy = {
  es: {
    successTitle: "Mensaje enviado",
    successText: "Te contactaremos pronto por el medio seleccionado.",
    name: "Nombre *",
    namePlaceholder: "Tu nombre",
    contactMethod: "Medio de contacto *",
    viaWhatsApp: "WhatsApp",
    viaEmail: "Correo",
    countryCode: "Codigo de pais",
    whatsapp: "Numero de WhatsApp *",
    email: "Correo electronico *",
    emailPlaceholder: "tu@email.com",
    objective: "Objetivo *",
    availability: "Disponibilidad",
    message: "Mensaje",
    messagePlaceholder: "Cuentanos mas sobre tus objetivos...",
    select: "Selecciona...",
    objectives: [
      "Perder grasa",
      "Ganar musculo",
      "Rendimiento deportivo",
      "Recomposicion corporal",
      "Salud general",
      "Otro",
    ],
    availabilityOptions: ["Manana", "Tarde", "Noche"],
    sending: "Enviando...",
    submit: "Enviar mensaje",
  },
  en: {
    successTitle: "Message sent",
    successText: "We will contact you soon through your selected method.",
    name: "Name *",
    namePlaceholder: "Your name",
    contactMethod: "Contact method *",
    viaWhatsApp: "WhatsApp",
    viaEmail: "Email",
    countryCode: "Country code",
    whatsapp: "WhatsApp number *",
    email: "Email address *",
    emailPlaceholder: "you@email.com",
    objective: "Goal *",
    availability: "Availability",
    message: "Message",
    messagePlaceholder: "Tell us more about your goals...",
    select: "Select...",
    objectives: [
      "Lose fat",
      "Gain muscle",
      "Sports performance",
      "Body recomposition",
      "General health",
      "Other",
    ],
    availabilityOptions: ["Morning", "Afternoon", "Evening"],
    sending: "Sending...",
    submit: "Send message",
  },
} as const;

const ContactForm = () => {
  const { language } = useLocalization();
  const t = copy[language];
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [contactMethod, setContactMethod] = useState<ContactMethod>("whatsapp");
  const [countryIso, setCountryIso] = useState<CountryIso>("CO");

  const selectedCountry = useMemo(
    () => countryOptions.find((country) => country.iso === countryIso) ?? countryOptions[0],
    [countryIso],
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    trackEvent("form_submit", { location: "contact", method: contactMethod });

    await new Promise((r) => setTimeout(r, 1000));

    setSubmitted(true);
    setLoading(false);
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">OK</div>
        <h3 className="font-heading text-2xl text-primary mb-2">{t.successTitle}</h3>
        <p className="text-muted-foreground">{t.successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">{t.name}</label>
        <input
          type="text"
          required
          maxLength={100}
          className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          placeholder={t.namePlaceholder}
        />
      </div>

      <div>
        <p className="block text-sm font-medium text-foreground mb-2">{t.contactMethod}</p>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setContactMethod("whatsapp")}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              contactMethod === "whatsapp"
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-muted text-foreground"
            }`}
          >
            {t.viaWhatsApp}
          </button>
          <button
            type="button"
            onClick={() => setContactMethod("email")}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              contactMethod === "email"
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-muted text-foreground"
            }`}
          >
            {t.viaEmail}
          </button>
        </div>
      </div>

      {contactMethod === "whatsapp" ? (
        <div className="space-y-1">
          <label className="block text-sm font-medium text-foreground">{t.whatsapp}</label>
          <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-3">
            <Select
              value={countryIso}
              onValueChange={(value) => setCountryIso(value as CountryIso)}
            >
              <SelectTrigger
                aria-label={t.countryCode}
                className="h-12 bg-muted border-border text-foreground"
              >
                <span className="inline-flex items-center gap-2 text-sm">
                  <span className="font-semibold">{`${selectedCountry.iso} ${selectedCountry.dialCode}`}</span>
                </span>
              </SelectTrigger>
              <SelectContent className="bg-card border-border text-foreground">
                {countryOptions.map((country) => (
                  <SelectItem
                    key={country.iso}
                    value={country.iso}
                    className="focus:bg-primary/15 focus:text-foreground"
                  >
                    <span className="inline-flex items-center gap-2 text-sm">
                      <img
                        src={country.flagSrc}
                        alt=""
                        aria-hidden="true"
                        className="h-3 w-5 rounded-[2px] object-cover"
                        loading="lazy"
                      />
                      <span className="font-semibold">{`${country.iso} ${country.dialCode}`}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <input
              type="tel"
              required
              maxLength={20}
              className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              placeholder={`${selectedCountry.dialCode} ${selectedCountry.phoneExample}`}
            />
          </div>
        </div>
      ) : (
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t.email}</label>
          <input
            type="email"
            required
            maxLength={255}
            className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            placeholder={t.emailPlaceholder}
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t.objective}</label>
          <select
            required
            className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          >
            <option value="">{t.select}</option>
            {t.objectives.map((objective) => (
              <option key={objective} value={objective}>
                {objective}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t.availability}</label>
          <select className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all">
            <option value="">{t.select}</option>
            {t.availabilityOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-1">{t.message}</label>
        <textarea
          rows={4}
          maxLength={1000}
          className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
          placeholder={t.messagePlaceholder}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-primary text-primary-foreground font-semibold py-3 px-6 rounded-lg text-sm uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {loading ? t.sending : t.submit}
      </button>
    </form>
  );
};

export default ContactForm;
