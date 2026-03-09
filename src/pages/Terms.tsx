import Layout from "@/components/Layout";
import { siteConfig } from "@/config/siteConfig";
import { useLocalization } from "@/context/LocalizationContext";

const copy = {
  es: {
    titleA: "Terminos y",
    titleB: "Condiciones",
    lastUpdate: "Ultima actualizacion:",
    sections: [
      {
        title: "1. Informacion general",
        body: `Este sitio web es propiedad y esta operado por ${siteConfig.brand.name}, ubicado en ${siteConfig.brand.location}. Al acceder y utilizar este sitio, aceptas estos terminos y condiciones.`,
      },
      {
        title: "2. Servicios",
        body: `${siteConfig.brand.name} ofrece servicios de entrenamiento y nutricion basados en evidencia cientifica. Los planes y programas se describen en la seccion de servicios y se personalizan segun la evaluacion individual.`,
      },
      {
        title: "3. Resultados",
        body: `Los resultados varian segun adherencia, contexto personal y seguimiento del plan. ${siteConfig.brand.name} no garantiza resultados especificos ni tiempos determinados.`,
      },
      {
        title: "4. Pagos",
        body: "Los precios y metodos de pago se comunican al momento de la contratacion del servicio. Las condiciones de cancelacion y reembolso se acuerdan individualmente.",
      },
      {
        title: "5. Propiedad intelectual",
        body: `Todo el contenido de este sitio es propiedad de ${siteConfig.brand.name} y esta protegido por derechos de autor. Queda prohibida su reproduccion sin autorizacion.`,
      },
      {
        title: "6. Responsabilidad",
        body: `Los planes de ${siteConfig.brand.name} no sustituyen el consejo medico profesional. Consulta con un medico antes de iniciar cualquier programa de ejercicio o nutricion si tienes condiciones medicas preexistentes.`,
      },
      {
        title: "7. Contacto",
        body: `Para cualquier consulta sobre estos terminos, contacta a ${siteConfig.brand.email}.`,
      },
    ],
  },
  en: {
    titleA: "Terms and",
    titleB: "Conditions",
    lastUpdate: "Last update:",
    sections: [
      {
        title: "1. General information",
        body: `This website is owned and operated by ${siteConfig.brand.name}, located in ${siteConfig.brand.locationEn}. By accessing and using this site, you accept these terms and conditions.`,
      },
      {
        title: "2. Services",
        body: `${siteConfig.brand.name} provides training and nutrition services based on scientific evidence. Plans and programs are described in the services section and personalized after assessment.`,
      },
      {
        title: "3. Results",
        body: `Results vary according to adherence, personal context, and follow-up. ${siteConfig.brand.name} does not guarantee specific outcomes or timelines.`,
      },
      {
        title: "4. Payments",
        body: "Prices and payment methods are communicated when hiring the service. Cancellation and refund conditions are agreed individually.",
      },
      {
        title: "5. Intellectual property",
        body: `All content on this site belongs to ${siteConfig.brand.name} and is protected by copyright. Reproduction without authorization is prohibited.`,
      },
      {
        title: "6. Liability",
        body: `Plans from ${siteConfig.brand.name} do not replace professional medical advice. Consult a physician before starting any exercise or nutrition program if you have pre-existing conditions.`,
      },
      {
        title: "7. Contact",
        body: `For questions about these terms, contact ${siteConfig.brand.email}.`,
      },
    ],
  },
} as const;

const Terms = () => {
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

export default Terms;
