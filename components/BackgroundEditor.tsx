// "use client";

// import { useEffect, useRef, useState } from "react";
// import {
//   applyChromaKey,
//   hexToRgb,
//   loadImageAsImageData,
//   imageDataToDataUrl,
//   type RgbColor,
// } from "@/lib/chromaKey";
// import { useLanguage } from "@/context/LanguageContext";
// import { useTranslations } from "@/lib/translations";

// type Swatch = {
//   id: string;
//   hex: string;
//   labelKey: "bgWhite" | "bgOffWhite" | "bgBlue" | "bgSkyBlue" | "bgBlack";
// };

// const SWATCHES: Swatch[] = [
//   { id: "white", hex: "#FFFFFF", labelKey: "bgWhite" },
//   { id: "off-white", hex: "#F2F1EC", labelKey: "bgOffWhite" },
//   { id: "blue", hex: "#1D4ED8", labelKey: "bgBlue" },
//   { id: "sky-blue", hex: "#87CEEB", labelKey: "bgSkyBlue" },
//   { id: "black", hex: "#000000", labelKey: "bgBlack" },
// ];

// export default function BackgroundEditor({
//   originalImageDataUrl,
//   onResult,
//   onReset,
// }: {
//   originalImageDataUrl: string;
//   onResult: (dataUrl: string) => void;
//   onReset: () => void;
// }) {
//   const { language } = useLanguage();
//   const t = useTranslations(language);

//   const imgRef = useRef<HTMLImageElement>(null);
//   const sourceImageDataRef = useRef<ImageData | null>(null);

//   const [isLoadingSource, setIsLoadingSource] = useState(true);
//   const [sampledColor, setSampledColor] = useState<RgbColor | null>(null);
//   const [tolerance, setTolerance] = useState(30);
//   const [activeSwatchId, setActiveSwatchId] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);

//   // Load the pristine crop into an offscreen pixel buffer once. Both the
//   // tap-to-sample step and the chroma-key math read from this same buffer,
//   // so results stay consistent no matter how many times settings change.
//   useEffect(() => {
//     let cancelled = false;
//     setIsLoadingSource(true);
//     setSampledColor(null);
//     setActiveSwatchId(null);
//     setError(null);

//     loadImageAsImageData(originalImageDataUrl)
//       .then((imageData) => {
//         if (!cancelled) {
//           sourceImageDataRef.current = imageData;
//           setIsLoadingSource(false);
//         }
//       })
//       .catch(() => {
//         if (!cancelled) {
//           setError(t.bgLoadError);
//           setIsLoadingSource(false);
//         }
//       });

//     return () => {
//       cancelled = true;
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [originalImageDataUrl]);

//   function applyAndReport(keyColor: RgbColor, targetHex: string, tolerancePercent: number) {
//     const imageData = sourceImageDataRef.current;
//     if (!imageData) return;
//     try {
//       const output = applyChromaKey({
//         sourceImageData: imageData,
//         keyColor,
//         targetColor: hexToRgb(targetHex),
//         tolerancePercent,
//       });
//       onResult(imageDataToDataUrl(output));
//       setError(null);
//     } catch {
//       setError(t.bgApplyError);
//     }
//   }

//   function handleImageClick(e: React.MouseEvent<HTMLImageElement>) {
//     const img = imgRef.current;
//     const imageData = sourceImageDataRef.current;
//     if (!img || !imageData) return;

//     const rect = img.getBoundingClientRect();
//     const scaleX = imageData.width / rect.width;
//     const scaleY = imageData.height / rect.height;
//     const x = Math.min(imageData.width - 1, Math.max(0, Math.floor((e.clientX - rect.left) * scaleX)));
//     const y = Math.min(imageData.height - 1, Math.max(0, Math.floor((e.clientY - rect.top) * scaleY)));

//     const index = (y * imageData.width + x) * 4;
//     const color: RgbColor = {
//       r: imageData.data[index],
//       g: imageData.data[index + 1],
//       b: imageData.data[index + 2],
//     };
//     setSampledColor(color);

//     // If a background color was already chosen, re-apply immediately with
//     // the freshly tapped sample rather than making the user re-click it.
//     if (activeSwatchId) {
//       const swatch = SWATCHES.find((s) => s.id === activeSwatchId);
//       if (swatch) applyAndReport(color, swatch.hex, tolerance);
//     }
//   }

//   function handleSwatchClick(swatch: Swatch) {
//     if (!sampledColor) return;
//     setActiveSwatchId(swatch.id);
//     applyAndReport(sampledColor, swatch.hex, tolerance);
//   }

//   function handleToleranceChange(value: number) {
//     setTolerance(value);
//     if (sampledColor && activeSwatchId) {
//       const swatch = SWATCHES.find((s) => s.id === activeSwatchId);
//       if (swatch) applyAndReport(sampledColor, swatch.hex, value);
//     }
//   }

//   function handleReset() {
//     setSampledColor(null);
//     setActiveSwatchId(null);
//     setError(null);
//     onReset();
//   }

//   return (
//     <section>
//       <h2 className="mb-2 font-medium">{t.bgSectionTitle}</h2>
//       <p className="mb-2 text-xs text-neutral-600">{t.bgTapInstruction}</p>

//       {/* eslint-disable-next-line @next/next/no-img-element */}
//       <img
//         ref={imgRef}
//         src={originalImageDataUrl}
//         alt=""
//         onClick={handleImageClick}
//         className="max-h-56 w-auto cursor-crosshair rounded-md border border-neutral-300"
//       />

//       {sampledColor && (
//         <div className="mt-2 flex items-center gap-2 text-xs text-neutral-600">
//           <span
//             className="inline-block h-4 w-4 rounded-full border border-neutral-300"
//             style={{ backgroundColor: `rgb(${sampledColor.r}, ${sampledColor.g}, ${sampledColor.b})` }}
//           />
//           {t.bgSampledColor}
//         </div>
//       )}

//       <div className="mt-3 flex flex-wrap items-center gap-3">
//         {SWATCHES.map((swatch) => (
//           <button
//             key={swatch.id}
//             onClick={() => handleSwatchClick(swatch)}
//             disabled={!sampledColor || isLoadingSource}
//             title={t[swatch.labelKey]}
//             aria-label={t[swatch.labelKey]}
//             className={`h-10 w-10 rounded-full border-2 shadow-sm disabled:opacity-40 ${
//               activeSwatchId === swatch.id ? "border-blue-600" : "border-neutral-300"
//             }`}
//             style={{ backgroundColor: swatch.hex }}
//           />
//         ))}
//         <button
//           onClick={handleReset}
//           className="rounded-full border border-neutral-300 px-3 py-2 text-xs text-neutral-600"
//         >
//           {t.bgOriginal}
//         </button>
//       </div>

//       {activeSwatchId && (
//         <label className="mt-3 flex flex-col text-xs text-neutral-600">
//           {t.bgToleranceLabel}
//           <input
//             type="range"
//             min={5}
//             max={80}
//             value={tolerance}
//             onChange={(e) => handleToleranceChange(Number(e.target.value))}
//             className="mt-1"
//           />
//         </label>
//       )}

//       {!sampledColor && !isLoadingSource && (
//         <p className="mt-2 text-xs text-neutral-500">{t.bgNoSampleHint}</p>
//       )}
//       {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
//       <p className="mt-2 text-xs text-neutral-500">{t.bgHint}</p>
//     </section>
//   );
// }
"use client";

import { useEffect, useRef, useState } from "react";
import {
  applyChromaKey,
  hexToRgb,
  loadImageAsImageData,
  imageDataToDataUrl,
  type RgbColor,
} from "@/lib/chromaKey";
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

export default function BackgroundEditor({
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

  const imgRef = useRef<HTMLImageElement>(null);
  const sourceImageDataRef = useRef<ImageData | null>(null);

  const [isLoadingSource, setIsLoadingSource] = useState(true);
  const [sampledColor, setSampledColor] = useState<RgbColor | null>(null);
  const [tolerance, setTolerance] = useState(30);
  const [activeSwatchId, setActiveSwatchId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // The reset-on-new-photo behavior (loading flag, cleared sample/swatch/
  // error) comes for free from useState's initial values whenever this
  // component remounts — see the `key={originalImageDataUrl}` on the parent's
  // usage. That means this effect only needs to do the actual async load,
  // with all its setState calls happening inside the promise callbacks
  // rather than synchronously in the effect body.
  useEffect(() => {
    let cancelled = false;

    loadImageAsImageData(originalImageDataUrl)
      .then((imageData) => {
        if (!cancelled) {
          sourceImageDataRef.current = imageData;
          setIsLoadingSource(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(t.bgLoadError);
          setIsLoadingSource(false);
        }
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [originalImageDataUrl]);

  function applyAndReport(keyColor: RgbColor, targetHex: string, tolerancePercent: number) {
    const imageData = sourceImageDataRef.current;
    if (!imageData) return;
    try {
      const output = applyChromaKey({
        sourceImageData: imageData,
        keyColor,
        targetColor: hexToRgb(targetHex),
        tolerancePercent,
      });
      onResult(imageDataToDataUrl(output));
      setError(null);
    } catch {
      setError(t.bgApplyError);
    }
  }

  function handleImageClick(e: React.MouseEvent<HTMLImageElement>) {
    const img = imgRef.current;
    const imageData = sourceImageDataRef.current;
    if (!img || !imageData) return;

    const rect = img.getBoundingClientRect();
    const scaleX = imageData.width / rect.width;
    const scaleY = imageData.height / rect.height;
    const x = Math.min(imageData.width - 1, Math.max(0, Math.floor((e.clientX - rect.left) * scaleX)));
    const y = Math.min(imageData.height - 1, Math.max(0, Math.floor((e.clientY - rect.top) * scaleY)));

    const index = (y * imageData.width + x) * 4;
    const color: RgbColor = {
      r: imageData.data[index],
      g: imageData.data[index + 1],
      b: imageData.data[index + 2],
    };
    setSampledColor(color);

    // If a background color was already chosen, re-apply immediately with
    // the freshly tapped sample rather than making the user re-click it.
    if (activeSwatchId) {
      const swatch = SWATCHES.find((s) => s.id === activeSwatchId);
      if (swatch) applyAndReport(color, swatch.hex, tolerance);
    }
  }

  function handleSwatchClick(swatch: Swatch) {
    if (!sampledColor) return;
    setActiveSwatchId(swatch.id);
    applyAndReport(sampledColor, swatch.hex, tolerance);
  }

  function handleToleranceChange(value: number) {
    setTolerance(value);
    if (sampledColor && activeSwatchId) {
      const swatch = SWATCHES.find((s) => s.id === activeSwatchId);
      if (swatch) applyAndReport(sampledColor, swatch.hex, value);
    }
  }

  function handleReset() {
    setSampledColor(null);
    setActiveSwatchId(null);
    setError(null);
    onReset();
  }

  return (
    <section>
      <h2 className="mb-2 font-medium">{t.bgSectionTitle}</h2>
      <p className="mb-2 text-xs text-neutral-600">{t.bgTapInstruction}</p>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={originalImageDataUrl}
        alt=""
        onClick={handleImageClick}
        className="max-h-56 w-auto cursor-crosshair rounded-md border border-neutral-300"
      />

      {sampledColor && (
        <div className="mt-2 flex items-center gap-2 text-xs text-neutral-600">
          <span
            className="inline-block h-4 w-4 rounded-full border border-neutral-300"
            style={{ backgroundColor: `rgb(${sampledColor.r}, ${sampledColor.g}, ${sampledColor.b})` }}
          />
          {t.bgSampledColor}
        </div>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {SWATCHES.map((swatch) => (
          <button
            key={swatch.id}
            onClick={() => handleSwatchClick(swatch)}
            disabled={!sampledColor || isLoadingSource}
            title={t[swatch.labelKey]}
            aria-label={t[swatch.labelKey]}
            className={`h-10 w-10 rounded-full border-2 shadow-sm disabled:opacity-40 ${
              activeSwatchId === swatch.id ? "border-blue-600" : "border-neutral-300"
            }`}
            style={{ backgroundColor: swatch.hex }}
          />
        ))}
        <button
          onClick={handleReset}
          className="rounded-full border border-neutral-300 px-3 py-2 text-xs text-neutral-600"
        >
          {t.bgOriginal}
        </button>
      </div>

      {activeSwatchId && (
        <label className="mt-3 flex flex-col text-xs text-neutral-600">
          {t.bgToleranceLabel}
          <input
            type="range"
            min={5}
            max={80}
            value={tolerance}
            onChange={(e) => handleToleranceChange(Number(e.target.value))}
            className="mt-1"
          />
        </label>
      )}

      {!sampledColor && !isLoadingSource && (
        <p className="mt-2 text-xs text-neutral-500">{t.bgNoSampleHint}</p>
      )}
      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
      <p className="mt-2 text-xs text-neutral-500">{t.bgHint}</p>
    </section>
  );
}