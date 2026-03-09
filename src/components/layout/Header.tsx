import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getSchedulingLink, siteConfig, trackEvent } from "@/config/siteConfig";
import { Currency, Language, useLocalization } from "@/context/LocalizationContext";

const navLinks = [
  { key: "home", path: "/" },
  { key: "services", path: "/servicios" },
  { key: "about", path: "/nosotros" },
  { key: "faq", path: "/faq" },
  { key: "contact", path: "/contacto" },
] as const;

const uiCopy = {
  es: {
    home: "Inicio",
    services: "Servicios",
    about: "Nosotros",
    faq: "FAQ",
    contact: "Contacto",
    schedule: "Agendar cita",
    language: "Idioma",
    currency: "Moneda",
    menuLabel: "Abrir menu",
  },
  en: {
    home: "Home",
    services: "Services",
    about: "About",
    faq: "FAQ",
    contact: "Contact",
    schedule: "Book call",
    language: "Language",
    currency: "Currency",
    menuLabel: "Open menu",
  },
} as const;

const SelectorGroup = ({
  language,
  currency,
  setLanguage,
  setCurrency,
  labels,
  compact = false,
}: {
  language: Language;
  currency: Currency;
  setLanguage: (value: Language) => void;
  setCurrency: (value: Currency) => void;
  labels: { language: string; currency: string };
  compact?: boolean;
}) => (
  <div
    className={`grid gap-2 ${
      compact ? "w-full grid-cols-2" : "grid-cols-1 xl:grid-cols-2"
    }`}
  >
    <label className="flex flex-col gap-1 text-[10px] uppercase tracking-wider text-foreground/70">
      {labels.language}
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        className="rounded-md border border-border bg-card/80 px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
      >
        <option value="es">ES</option>
        <option value="en">EN</option>
      </select>
    </label>
    <label className="flex flex-col gap-1 text-[10px] uppercase tracking-wider text-foreground/70">
      {labels.currency}
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as Currency)}
        className="rounded-md border border-border bg-card/80 px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
      >
        <option value="COP">COP</option>
        <option value="USD">USD</option>
      </select>
    </label>
  </div>
);

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, currency, setCurrency } = useLocalization();
  const labels = uiCopy[language];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [location]);

  const handleAgendar = () => {
    trackEvent("click_agendar_cita", { location: "header" });
    window.open(getSchedulingLink(language), "_blank");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 md:h-20 px-4">
        <Link to="/" className="font-heading text-2xl md:text-3xl text-gradient tracking-wider">
          {siteConfig.brand.name}
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-primary ${
                location.pathname === link.path ? "text-primary" : "text-foreground/70"
              }`}
            >
              {labels[link.key]}
            </Link>
          ))}
          <SelectorGroup
            language={language}
            currency={currency}
            setLanguage={setLanguage}
            setCurrency={setCurrency}
            labels={{ language: labels.language, currency: labels.currency }}
          />
          <button
            onClick={handleAgendar}
            className="bg-gradient-primary text-primary-foreground font-semibold px-6 py-2.5 rounded-lg text-sm uppercase tracking-wider hover:opacity-90 transition-opacity shadow-glow"
          >
            {labels.schedule}
          </button>
        </nav>

        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden text-foreground p-2"
          aria-label={labels.menuLabel}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/98 backdrop-blur-md border-b border-border overflow-hidden"
          >
            <nav className="flex flex-col items-center gap-4 py-6 px-4">
              <SelectorGroup
                language={language}
                currency={currency}
                setLanguage={setLanguage}
                setCurrency={setCurrency}
                labels={{ language: labels.language, currency: labels.currency }}
                compact
              />
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-lg font-medium uppercase tracking-wider transition-colors hover:text-primary ${
                    location.pathname === link.path ? "text-primary" : "text-foreground/70"
                  }`}
                >
                  {labels[link.key]}
                </Link>
              ))}
              <button
                onClick={handleAgendar}
                className="bg-gradient-primary text-primary-foreground font-semibold px-8 py-3 rounded-lg text-sm uppercase tracking-wider mt-2"
              >
                {labels.schedule}
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
