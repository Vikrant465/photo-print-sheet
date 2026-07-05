"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      aria-label="Toggle language between English and Hindi"
      className="flex items-center gap-1 rounded-full border border-neutral-300 bg-white px-3 py-1.5 text-sm shadow-sm active:bg-neutral-50"
    >
      <span className={language === "en" ? "font-semibold text-blue-600" : "text-neutral-400"}>
        EN
      </span>
      <span className="text-neutral-300">|</span>
      <span className={language === "hi" ? "font-semibold text-blue-600" : "text-neutral-400"}>
        हिं
      </span>
    </button>
  );
}