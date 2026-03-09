import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { useLocalization } from "@/context/LocalizationContext";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.88a8.28 8.28 0 003.76.9V6.69z" />
  </svg>
);

const copy = {
  es: {
    navTitle: "Navegacion",
    home: "Inicio",
    services: "Servicios",
    about: "Nosotros",
    faq: "FAQ",
    contact: "Contacto",
    contactTitle: "Contacto",
    legalTitle: "Legal",
    privacy: "Politica de Privacidad",
    terms: "Terminos y Condiciones",
    footerText: "FITSCIENCE. Todos los derechos reservados.",
    developedBy: "Desarrollado por",
  },
  en: {
    navTitle: "Navigation",
    home: "Home",
    services: "Services",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    contactTitle: "Contact",
    legalTitle: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms and Conditions",
    footerText: "FITSCIENCE. All rights reserved.",
    developedBy: "Developed by",
  },
} as const;

const Footer = () => {
  const { language } = useLocalization();
  const labels = copy[language];

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="font-heading text-2xl text-gradient mb-4">{siteConfig.brand.name}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {language === "es" ? siteConfig.brand.tagline : siteConfig.brand.taglineEn}
            </p>
            <div className="flex gap-4 mt-6">
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href={siteConfig.social.tiktok} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="TikTok">
                <TikTokIcon />
              </a>
              <a href={siteConfig.social.youtube} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-lg text-foreground mb-4">{labels.navTitle}</h4>
            <ul className="space-y-2">
              {[
                { label: labels.home, path: "/" },
                { label: labels.services, path: "/servicios" },
                { label: labels.about, path: "/nosotros" },
                { label: labels.faq, path: "/faq" },
                { label: labels.contact, path: "/contacto" },
              ].map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg text-foreground mb-4">{labels.contactTitle}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail size={16} className="text-primary flex-shrink-0" />
                <a href={`mailto:${siteConfig.brand.email}`} className="hover:text-primary transition-colors">
                  {siteConfig.brand.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone size={16} className="text-primary flex-shrink-0" />
                <a href={`tel:${siteConfig.brand.phone}`} className="hover:text-primary transition-colors">
                  {siteConfig.brand.phone}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={16} className="text-primary flex-shrink-0" />
                {language === "es" ? siteConfig.brand.location : siteConfig.brand.locationEn}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-lg text-foreground mb-4">{labels.legalTitle}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/privacidad" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {labels.privacy}
                </Link>
              </li>
              <li>
                <Link to="/terminos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {labels.terms}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-10 pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {labels.footerText}
          </p>
          <p className="text-xs text-muted-foreground/80 mt-2">
            {labels.developedBy} IALT&reg;
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

