import Layout from "@/components/Layout";
import { siteConfig } from "@/config/siteConfig";

const Privacy = () => (
  <Layout>
    <section className="pt-28 section-padding">
      <div className="container mx-auto max-w-3xl">
        <h1 className="font-heading text-4xl md:text-5xl mb-8">
          Política de <span className="text-gradient">Privacidad</span>
        </h1>
        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground text-sm leading-relaxed">
          <p><strong className="text-foreground">Última actualización:</strong> {new Date().toLocaleDateString("es-CO")}</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">1. Responsable del tratamiento</h2>
          <p>{siteConfig.brand.name}, con sede en {siteConfig.brand.location}. Contacto: {siteConfig.brand.email}</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">2. Datos que recopilamos</h2>
          <p>Recopilamos los datos que nos proporcionas voluntariamente a través de formularios: nombre, email, número de WhatsApp, objetivo y disponibilidad. También recopilamos datos de navegación mediante cookies analíticas (Google Analytics, Meta Pixel) si consientes su uso.</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">3. Finalidad</h2>
          <p>Utilizamos tus datos para: contactarte sobre nuestros servicios, gestionar citas, enviar información relevante y mejorar nuestra web mediante analítica.</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">4. Base legal</h2>
          <p>El tratamiento se basa en tu consentimiento explícito al enviar formularios y aceptar cookies.</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">5. Compartición de datos</h2>
          <p>No vendemos ni compartimos tus datos personales con terceros, salvo las herramientas tecnológicas necesarias para la prestación del servicio (plataformas de pago, analítica).</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">6. Derechos</h2>
          <p>Puedes ejercer tus derechos de acceso, rectificación, supresión y oposición escribiendo a {siteConfig.brand.email}.</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">7. Seguridad</h2>
          <p>Implementamos medidas técnicas y organizativas para proteger tus datos personales.</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">8. Modificaciones</h2>
          <p>Nos reservamos el derecho de actualizar esta política. La fecha de última actualización se indica al inicio del documento.</p>
        </div>
      </div>
    </section>
  </Layout>
);

export default Privacy;
