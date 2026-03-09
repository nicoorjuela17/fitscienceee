import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Language = "es" | "en";
export type Currency = "COP" | "USD";

interface LocalizationContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPlanPrice: (copAmount: number) => string;
}

const LocalizationContext = createContext<LocalizationContextValue | undefined>(undefined);

const STORAGE_LANGUAGE_KEY = "fitscience_language";
const STORAGE_CURRENCY_KEY = "fitscience_currency";
const COP_PER_USD = 4000;

const isLanguage = (value: string | null): value is Language => value === "es" || value === "en";
const isCurrency = (value: string | null): value is Currency => value === "COP" || value === "USD";

export const LocalizationProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === "undefined") return "es";
    const stored = localStorage.getItem(STORAGE_LANGUAGE_KEY);
    return isLanguage(stored) ? stored : "es";
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    if (typeof window === "undefined") return "COP";
    const stored = localStorage.getItem(STORAGE_CURRENCY_KEY);
    return isCurrency(stored) ? stored : "COP";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_LANGUAGE_KEY, language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem(STORAGE_CURRENCY_KEY, currency);
  }, [currency]);

  const formatPlanPrice = useMemo(
    () => (copAmount: number) => {
      const locale = language === "es" ? "es-CO" : "en-US";
      const prefix = language === "es" ? "Desde" : "From";

      if (currency === "USD") {
        const usdAmount = copAmount / COP_PER_USD;
        const formattedUsd = new Intl.NumberFormat(locale, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(usdAmount);
        return `${prefix} $${formattedUsd} USD`;
      }

      const formattedCop = new Intl.NumberFormat(locale, {
        maximumFractionDigits: 0,
      }).format(copAmount);
      return `${prefix} $${formattedCop} COP`;
    },
    [currency, language],
  );

  return (
    <LocalizationContext.Provider
      value={{
        language,
        setLanguage,
        currency,
        setCurrency,
        formatPlanPrice,
      }}
    >
      {children}
    </LocalizationContext.Provider>
  );
};

export const useLocalization = () => {
  const context = useContext(LocalizationContext);
  if (!context) {
    throw new Error("useLocalization must be used within LocalizationProvider");
  }
  return context;
};
