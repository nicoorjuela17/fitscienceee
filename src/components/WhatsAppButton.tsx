import { MessageCircle } from "lucide-react";
import { getWhatsAppLink, trackEvent } from "@/config/siteConfig";

const WhatsAppButton = () => {
  const handleClick = () => {
    trackEvent("click_whatsapp");
    window.open(getWhatsAppLink(), "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20bd5a] text-primary-foreground p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 animate-pulse-glow"
      aria-label="Contactar por WhatsApp"
      style={{ boxShadow: "0 0 20px rgba(37, 211, 102, 0.4)" }}
    >
      <MessageCircle size={28} />
    </button>
  );
};

export default WhatsAppButton;
