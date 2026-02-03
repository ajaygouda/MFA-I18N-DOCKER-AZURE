// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

async function initI18n() {
  const res = await fetch("http://localhost:5000/api/translations");
  const data = await res.json();

  const resources = {};
  data.forEach(doc => {
    resources[doc.key] = { translation: doc.translations };
  });

  i18n.use(initReactI18next).init({
    resources,
    lng: localStorage.getItem("lang") || "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false }
  });
}

initI18n();

export default i18n;
