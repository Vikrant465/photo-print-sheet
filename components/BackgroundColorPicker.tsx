"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTranslations } from "@/lib/translations";

type Swatch = {
  id: string;
  hex: string;
  labelKey: "bgWhite" | "bgOffWhite" | "bgBlue" | "bgSkyBlue" | "bgBlack";
};

const SWATCHES: Swatch[] = [
  { id: "white", hex: "#FFFFFF", labelKey: "bgWhite" },
  { id: "off-white", hex: "#F2F1EC", labelKey: "bgOffWhite" },
  { id: "blue", hex: "#1D4ED8", labelKey: "bgBlue" },
  { id: "sky-blue", hex: "#87CEEB", labelKey: "bgSkyBlue" },
  { id: "black", hex: "#000000", labelKey: "bgBlack" },
];

export default function BackgroundColorPicker({
  originalImageDataUrl,
  onResult,
  onReset,
}: {
  originalImageDataUrl: string;
  onResult: (dataUrl: string) => void;
  onReset: () => void;
}) {
  const { language } = useLanguage();
  const t = useTranslations(language);

  const [processingId, setProcessingId] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handlePick(swatch: Swatch) {
    setProcessingId(swatch.id);
    setError(null);
    try {
      // Dynamically imported so the ~1MB+ TensorFlow.js bundle only
      // downloads when someone actually uses this feature, not on every
      // page load.
      const { replaceBackground } = await import("@/lib/backgroundRemoval");
      const result = await replaceBackground(originalImageDataUrl, swatch.hex);
      onResult(result);
      setActiveId(swatch.id);
    } catch {
      setError(t.bgRemovalError);
    } finally {
      setProcessingId(null);
    }
  }

  function handleReset() {
    setActiveId(null);
    setError(null);
    onReset();
  }

  return (
    <section>
      <h2 className="mb-2 font-medium">{t.bgSectionTitle}</h2>
      <div className="flex flex-wrap items-center gap-3">
        {SWATCHES.map((swatch) => (
          <button
            key={swatch.id}
            onClick={() => handlePick(swatch)}
            disabled={processingId !== null}
            title={t[swatch.labelKey]}
            aria-label={t[swatch.labelKey]}
            className={`h-10 w-10 rounded-full border-2 shadow-sm disabled:opacity-50 ${
              activeId === swatch.id ? "border-blue-600" : "border-neutral-300"
            }`}
            style={{ backgroundColor: swatch.hex }}
          />
        ))}
        <button
          onClick={handleReset}
          disabled={processingId !== null}
          className="rounded-full border border-neutral-300 px-3 py-2 text-xs text-neutral-600 disabled:opacity-50"
        >
          {t.bgOriginal}
        </button>
      </div>

      {processingId && <p className="mt-2 text-xs text-neutral-500">{t.bgProcessing}</p>}
      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
      <p className="mt-2 text-xs text-neutral-500">{t.bgHint}</p>
    </section>
  );
}