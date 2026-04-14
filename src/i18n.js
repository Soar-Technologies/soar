import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ar from "./locales/ar.json";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ar: { translation: ar },
  },
  lng: localStorage.getItem("soartech-lang") || "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

// Set initial dir
const savedLang = localStorage.getItem("soartech-lang") || "en";
document.documentElement.setAttribute(
  "dir",
  savedLang === "ar" ? "rtl" : "ltr",
);
document.documentElement.setAttribute("lang", savedLang);

export default i18n;
