import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";

const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("fs_cookies_accepted");
    if (!accepted) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem("fs_cookies_accepted", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border p-4 md:p-6">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground text-center sm:text-left">
          Usamos cookies para mejorar tu experiencia.{" "}
          <Link to="/privacidad" className="text-primary hover:underline">
            Más información
          </Link>
        </p>
        <div className="flex items-center gap-3">
          <button
            onClick={accept}
            className="bg-gradient-primary text-primary-foreground font-semibold px-6 py-2 rounded-lg text-sm hover:opacity-90 transition-opacity"
          >
            Aceptar
          </button>
          <button onClick={accept} className="text-muted-foreground hover:text-foreground" aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
