import Layout from "@/components/Layout";
import { siteConfig } from "@/config/siteConfig";

const Terms = () => (
  <Layout>
    <section className="pt-28 section-padding">
      <div className="container mx-auto max-w-3xl">
        <h1 className="font-heading text-4xl md:text-5xl mb-8">
          Términos y <span className="text-gradient">Condiciones</span>
        </h1>
        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground text-sm leading-relaxed">
          <p><strong className="text-foreground">Última actualización:</strong> {new Date().toLocaleDateString("es-CO")}</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">1. Información general</h2>
          <p>Este sitio web es propiedad y está operado por {siteConfig.brand.name}, ubicado en {siteConfig.brand.location}. Al acceder y utilizar este sitio, aceptas estos términos y condiciones.</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">2. Servicios</h2>
          <p>{siteConfig.brand.name} ofrece servicios de entrenamiento y nutrición basados en evidencia científica. Los planes y programas se describen en la sección de servicios y se personalizan según la evaluación individual.</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">3. Resultados</h2>
          <p>Los resultados varían según la adherencia individual, contexto personal y seguimiento del plan. {siteConfig.brand.name} no garantiza resultados específicos ni tiempos determinados.</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">4. Pagos</h2>
          <p>Los precios y métodos de pago se comunican al momento de la contratación del servicio. Las condiciones de cancelación y reembolso se acuerdan individualmente.</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">5. Propiedad intelectual</h2>
          <p>Todo el contenido de este sitio (textos, imágenes, diseño, programas) es propiedad de {siteConfig.brand.name} y está protegido por derechos de autor. Queda prohibida su reproducción sin autorización.</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">6. Responsabilidad</h2>
          <p>Los planes de {siteConfig.brand.name} no sustituyen el consejo médico profesional. Consulta con un médico antes de iniciar cualquier programa de ejercicio o nutrición si tienes condiciones médicas preexistentes.</p>

          <h2 className="font-heading text-xl text-foreground !mt-8">7. Contacto</h2>
          <p>Para cualquier consulta sobre estos términos, contacta a {siteConfig.brand.email}.</p>
        </div>
      </div>
    </section>
  </Layout>
);

export default Terms;
