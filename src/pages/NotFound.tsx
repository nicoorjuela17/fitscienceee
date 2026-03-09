import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLocalization } from "@/context/LocalizationContext";

const copy = {
  es: {
    text: "Oops! Pagina no encontrada",
    back: "Volver al inicio",
  },
  en: {
    text: "Oops! Page not found",
    back: "Back to home",
  },
} as const;

const NotFound = () => {
  const location = useLocation();
  const { language } = useLocalization();
  const t = copy[language];

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">{t.text}</p>
        <Link to="/" className="text-primary underline hover:text-primary/90">
          {t.back}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
