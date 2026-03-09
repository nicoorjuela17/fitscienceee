import { getWhatsAppLink, trackEvent } from "@/config/siteConfig";
import { useLocalization } from "@/context/LocalizationContext";

const copy = {
  es: {
    aria: "Contactar por WhatsApp",
  },
  en: {
    aria: "Contact on WhatsApp",
  },
} as const;

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-9 w-9 fill-current" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.669.149-.198.297-.768.966-.94 1.164-.173.198-.347.223-.644.075-.297-.149-1.253-.462-2.386-1.475-.882-.787-1.477-1.758-1.65-2.055-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.099-.198.05-.372-.025-.521-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.463 1.065 2.877 1.213 3.075.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.462 4.445-9.904 9.908-9.904 2.647.001 5.131 1.031 7.003 2.903 1.872 1.872 2.902 4.356 2.901 7.004-.002 5.463-4.446 9.905-9.909 9.905m8.414-18.32A11.82 11.82 0 0 0 12.074 0C5.495 0 .14 5.353.137 11.932a11.85 11.85 0 0 0 1.595 5.92L0 24l6.334-1.662a11.94 11.94 0 0 0 5.741 1.464h.005c6.579 0 11.935-5.353 11.938-11.933A11.8 11.8 0 0 0 20.465 3.465" />
  </svg>
);

const WhatsAppButton = () => {
  const { language } = useLocalization();
  const t = copy[language];

  const handleClick = () => {
    trackEvent("click_whatsapp");
    window.open(getWhatsAppLink(undefined, language), "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center"
      aria-label={t.aria}
      style={{ boxShadow: "0 0 20px rgba(37, 211, 102, 0.4)" }}
    >
      <WhatsAppIcon />
    </button>
  );
};

export default WhatsAppButton;
