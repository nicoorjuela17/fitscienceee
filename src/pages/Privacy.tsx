import Layout from "@/components/Layout";
import { siteConfig } from "@/config/siteConfig";
import { useLocalization } from "@/context/LocalizationContext";

const copy = {
  es: {
    titleA: "Politica de",
    titleB: "Privacidad",
    lastUpdate: "Ultima actualizacion:",
    sections: [
      {
        title: "1. Responsable del tratamiento",
        body: `FITSCIENCE, con sede en ${siteConfig.brand.location}. Contacto: ${siteConfig.brand.email}.`,
      },
      {
        title: "2. Datos que recopilamos",
        body:
          "Recopilamos los datos que nos proporcionas voluntariamente a traves de formularios: nombre, email, numero de WhatsApp, objetivo y disponibilidad. Tambien recopilamos datos de navegacion mediante cookies analiticas si consientes su uso.",
      },
      {
        title: "3. Finalidad",
        body:
          "Utilizamos tus datos para contactarte sobre nuestros servicios, gestionar citas, enviar informacion relevante y mejorar nuestra web mediante analitica.",
      },
      {
        title: "4. Base legal",
        body: "El tratamiento se basa en tu consentimiento explicito al enviar formularios y aceptar cookies.",
      },
      {
        title: "5. Comparticion de datos",
        body:
          "No vendemos ni compartimos tus datos personales con terceros, salvo herramientas tecnologicas necesarias para la prestacion del servicio.",
      },
      {
        title: "6. Derechos",
        body: `Puedes ejercer tus derechos de acceso, rectificacion, supresion y oposicion escribiendo a ${siteConfig.brand.email}.`,
      },
      {
        title: "7. Seguridad",
        body: "Implementamos medidas tecnicas y organizativas para proteger tus datos personales.",
      },
      {
        title: "8. Modificaciones",
        body: "Nos reservamos el derecho de actualizar esta politica. La fecha de ultima actualizacion se indica al inicio del documento.",
      },
    ],
  },
  en: {
    titleA: "Privacy",
    titleB: "Policy",
    lastUpdate: "Last update:",
    sections: [
      {
        title: "1. Data controller",
        body: `FITSCIENCE, located in ${siteConfig.brand.locationEn}. Contact: ${siteConfig.brand.email}.`,
      },
      {
        title: "2. Data we collect",
        body:
          "We collect data you voluntarily provide through forms: name, email, WhatsApp number, goals, and availability. We also collect browsing data via analytics cookies when you consent.",
      },
      {
        title: "3. Purpose",
        body:
          "We use your data to contact you about services, manage appointments, send relevant information, and improve our website through analytics.",
      },
      {
        title: "4. Legal basis",
        body: "Processing is based on your explicit consent when submitting forms and accepting cookies.",
      },
      {
        title: "5. Data sharing",
        body: "We do not sell or share your personal data with third parties, except technology tools required to provide the service.",
      },
      {
        title: "6. Rights",
        body: `You can exercise your rights of access, rectification, deletion, and objection by emailing ${siteConfig.brand.email}.`,
      },
      {
        title: "7. Security",
        body: "We implement technical and organizational measures to protect your personal data.",
      },
      {
        title: "8. Changes",
        body: "We reserve the right to update this policy. The latest update date appears at the beginning of this document.",
      },
    ],
  },
} as const;

const Privacy = () => {
  const { language } = useLocalization();
  const t = copy[language];
  const locale = language === "es" ? "es-CO" : "en-US";

  return (
    <Layout>
      <section className="pt-28 section-padding">
        <div className="container mx-auto max-w-3xl">
          <h1 className="font-heading text-4xl md:text-5xl mb-8">
            {t.titleA} <span className="text-gradient">{t.titleB}</span>
          </h1>
          <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground text-sm leading-relaxed">
            <p>
              <strong className="text-foreground">{t.lastUpdate}</strong> {new Date().toLocaleDateString(locale)}
            </p>

            {t.sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-heading text-xl text-foreground !mt-8">{section.title}</h2>
                <p>{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Privacy;
