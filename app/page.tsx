// // // "use client";

// // // import { useMemo, useRef, useState } from "react";
// // // import CropperModal from "@/components/CropperModal";
// // // import PreviewSheet from "@/components/PreviewSheet";
// // // import LanguageToggle from "@/components/LanguageToggle";
// // // import {
// // //   SIZE_PRESETS,
// // //   DEFAULT_MARGIN_MM,
// // //   DEFAULT_GAP_MM,
// // //   A4_WIDTH_MM,
// // //   A4_HEIGHT_MM,
// // //   minPixelsForSize,
// // // } from "@/lib/sizes";
// // // import { calculateGridLayout } from "@/lib/layout";
// // // import { generatePrintSheetPdf } from "@/lib/generatePdf";
// // // import { generatePrintSheetImage } from "@/lib/generateImage";
// // // import { useLanguage } from "@/context/LanguageContext";
// // // import { useTranslations, sizePresetLabels } from "@/lib/translations";

// // // export default function Home() {
// // //   const { language } = useLanguage();
// // //   const t = useTranslations(language);

// // //   const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
// // //   const [isCropping, setIsCropping] = useState(false);

// // //   const [croppedImage, setCroppedImage] = useState<{
// // //     dataUrl: string;
// // //     widthPx: number;
// // //     heightPx: number;
// // //   } | null>(null);

// // //   const [sizeId, setSizeId] = useState(SIZE_PRESETS[0].id);
// // //   const [customWidthMm, setCustomWidthMm] = useState(40);
// // //   const [customHeightMm, setCustomHeightMm] = useState(50);

// // //   const [marginMm, setMarginMm] = useState(DEFAULT_MARGIN_MM);
// // //   const [gapMm, setGapMm] = useState(DEFAULT_GAP_MM);
// // //   const [copies, setCopies] = useState(1);
// // //   const [showCutGuides, setShowCutGuides] = useState(true);
// // //   const [isGenerating, setIsGenerating] = useState(false);

// // //   const fileInputRef = useRef<HTMLInputElement>(null);

// // //   const selectedPreset = SIZE_PRESETS.find((p) => p.id === sizeId)!;
// // //   const itemWidthMm = sizeId === "custom" ? customWidthMm : selectedPreset.widthMm;
// // //   const itemHeightMm = sizeId === "custom" ? customHeightMm : selectedPreset.heightMm;
// // //   const aspectRatio = itemWidthMm / itemHeightMm;

// // //   const { maxCopies } = useMemo(
// // //     () =>
// // //       calculateGridLayout({
// // //         pageWidthMm: A4_WIDTH_MM,
// // //         pageHeightMm: A4_HEIGHT_MM,
// // //         itemWidthMm,
// // //         itemHeightMm,
// // //         marginMm,
// // //         gapMm,
// // //         requestedCopies: 0,
// // //       }),
// // //     [itemWidthMm, itemHeightMm, marginMm, gapMm]
// // //   );

// // //   // Clamp copies whenever the max changes (e.g. user picks a bigger size).
// // //   const effectiveCopies = Math.min(copies, Math.max(maxCopies, 1));

// // //   const resolutionWarning = useMemo(() => {
// // //     if (!croppedImage) return null;
// // //     const { minWidthPx, minHeightPx } = minPixelsForSize(itemWidthMm, itemHeightMm);
// // //     if (croppedImage.widthPx < minWidthPx || croppedImage.heightPx < minHeightPx) {
// // //       return t.resolutionWarning(croppedImage.widthPx, croppedImage.heightPx, minWidthPx, minHeightPx);
// // //     }
// // //     return null;
// // //   }, [croppedImage, itemWidthMm, itemHeightMm, t]);

// // //   function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
// // //     const file = e.target.files?.[0];
// // //     if (!file) return;

// // //     if (!file.type.startsWith("image/") || file.type === "image/heic" || file.type === "image/heif") {
// // //       alert(t.invalidFileAlert);
// // //       return;
// // //     }

// // //     const reader = new FileReader();
// // //     reader.onload = () => {
// // //       setRawImageSrc(reader.result as string);
// // //       setCroppedImage(null);
// // //       setIsCropping(true);
// // //     };
// // //     reader.readAsDataURL(file);
// // //   }

// // //   function triggerBrowserDownload(blob: Blob, filename: string) {
// // //     const url = URL.createObjectURL(blob);
// // //     const a = document.createElement("a");
// // //     a.href = url;
// // //     a.download = filename;
// // //     a.click();
// // //     URL.revokeObjectURL(url);
// // //   }

// // //   async function handleDownload(format: "pdf" | "jpeg") {
// // //     if (!croppedImage) return;
// // //     setIsGenerating(true);
// // //     try {
// // //       if (format === "pdf") {
// // //         const blob = generatePrintSheetPdf({
// // //           imageDataUrl: croppedImage.dataUrl,
// // //           itemWidthMm,
// // //           itemHeightMm,
// // //           marginMm,
// // //           gapMm,
// // //           copies: effectiveCopies,
// // //           showCutGuides,
// // //         });
// // //         triggerBrowserDownload(blob, "print-sheet.pdf");
// // //       } else {
// // //         const blob = await generatePrintSheetImage({
// // //           imageDataUrl: croppedImage.dataUrl,
// // //           itemWidthMm,
// // //           itemHeightMm,
// // //           marginMm,
// // //           gapMm,
// // //           copies: effectiveCopies,
// // //           showCutGuides,
// // //         });
// // //         triggerBrowserDownload(blob, "print-sheet.jpg");
// // //       }
// // //     } finally {
// // //       setIsGenerating(false);
// // //     }
// // //   }

// // //   return (
// // //     <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 p-4 sm:p-10">
// // //       <div className="flex items-start justify-between gap-4">
// // //         <header>
// // //           <h1 className="text-2xl font-semibold">{t.appTitle}</h1>
// // //           <p className="mt-1 text-sm text-neutral-600">{t.appSubtitle}</p>
// // //         </header>
// // //         <LanguageToggle />
// // //       </div>

// // //       <div className="grid gap-8 sm:grid-cols-2">
// // //         {/* Left column: controls */}
// // //         <div className="flex flex-col gap-6">
// // //           <section>
// // //             <h2 className="mb-2 font-medium">{t.step1Title}</h2>
// // //             <input
// // //               ref={fileInputRef}
// // //               type="file"
// // //               accept="image/jpeg,image/png"
// // //               onChange={handleFileChange}
// // //               className="block w-full text-base file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-4 file:py-3 file:text-sm file:font-medium file:text-white active:file:bg-blue-700 sm:text-sm sm:file:py-2"
// // //             />
// // //             {croppedImage && (
// // //               <button
// // //                 onClick={() => setIsCropping(true)}
// // //                 className="mt-2 text-sm text-blue-600 underline"
// // //               >
// // //                 {t.recropImage}
// // //               </button>
// // //             )}
// // //           </section>

// // //           <section>
// // //             <h2 className="mb-2 font-medium">{t.step2Title}</h2>
// // //             <select
// // //               value={sizeId}
// // //               onChange={(e) => setSizeId(e.target.value)}
// // //               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
// // //             >
// // //               {SIZE_PRESETS.map((preset) => (
// // //                 <option key={preset.id} value={preset.id}>
// // //                   {sizePresetLabels[preset.id]?.[language] ?? preset.label}
// // //                 </option>
// // //               ))}
// // //             </select>

// // //             {sizeId === "custom" && (
// // //               <div className="mt-2 flex gap-3">
// // //                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
// // //                   {t.widthMm}
// // //                   <input
// // //                     type="number"
// // //                     inputMode="decimal"
// // //                     min={1}
// // //                     value={customWidthMm}
// // //                     onChange={(e) => setCustomWidthMm(Number(e.target.value))}
// // //                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// // //                   />
// // //                 </label>
// // //                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
// // //                   {t.heightMm}
// // //                   <input
// // //                     type="number"
// // //                     inputMode="decimal"
// // //                     min={1}
// // //                     value={customHeightMm}
// // //                     onChange={(e) => setCustomHeightMm(Number(e.target.value))}
// // //                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// // //                   />
// // //                 </label>
// // //               </div>
// // //             )}
// // //           </section>

// // //           <section>
// // //             <h2 className="mb-2 font-medium">{t.step3Title}</h2>
// // //             <input
// // //               type="number"
// // //               min={1}
// // //               max={Math.max(maxCopies, 1)}
// // //               value={effectiveCopies}
// // //               onChange={(e) => setCopies(Number(e.target.value))}
// // //               inputMode="numeric"
// // //               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
// // //             />
// // //             <p className="mt-1 text-xs text-neutral-500">{t.maxCopiesText(maxCopies)}</p>
// // //           </section>

// // //           <section>
// // //             <h2 className="mb-2 font-medium">{t.step4Title}</h2>
// // //             <div className="flex gap-3">
// // //               <label className="flex flex-1 flex-col text-xs text-neutral-600">
// // //                 {t.pageMarginMm}
// // //                 <input
// // //                   type="number"
// // //                   inputMode="decimal"
// // //                   min={0}
// // //                   value={marginMm}
// // //                   onChange={(e) => setMarginMm(Number(e.target.value))}
// // //                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// // //                 />
// // //               </label>
// // //               <label className="flex flex-1 flex-col text-xs text-neutral-600">
// // //                 {t.gapMm}
// // //                 <input
// // //                   type="number"
// // //                   inputMode="decimal"
// // //                   min={0}
// // //                   value={gapMm}
// // //                   onChange={(e) => setGapMm(Number(e.target.value))}
// // //                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// // //                 />
// // //               </label>
// // //             </div>
// // //             <label className="mt-3 flex items-center gap-2 py-1 text-sm">
// // //               <input
// // //                 type="checkbox"
// // //                 checked={showCutGuides}
// // //                 onChange={(e) => setShowCutGuides(e.target.checked)}
// // //                 className="h-5 w-5"
// // //               />
// // //               {t.showCutGuides}
// // //             </label>
// // //           </section>

// // //           {resolutionWarning && (
// // //             <p className="rounded-md bg-amber-50 p-3 text-xs text-amber-800">
// // //               ⚠ {resolutionWarning}
// // //             </p>
// // //           )}

// // //           <div className="grid grid-cols-2 gap-3">
// // //             <button
// // //               onClick={() => handleDownload("pdf")}
// // //               disabled={!croppedImage || isGenerating}
// // //               className="w-full rounded-md bg-green-600 px-4 py-3 text-base font-medium text-white hover:bg-green-700 active:bg-green-700 disabled:opacity-50"
// // //             >
// // //               {isGenerating ? t.generating : t.downloadPdf}
// // //             </button>
// // //             <button
// // //               onClick={() => handleDownload("jpeg")}
// // //               disabled={!croppedImage || isGenerating}
// // //               className="w-full rounded-md bg-blue-600 px-4 py-3 text-base font-medium text-white hover:bg-blue-700 active:bg-blue-700 disabled:opacity-50"
// // //             >
// // //               {isGenerating ? t.generating : t.downloadJpeg}
// // //             </button>
// // //           </div>
// // //           <p className="text-xs text-neutral-500">{t.formatCaption}</p>
// // //           <p className="text-xs text-neutral-500">
// // //             {t.printReminderPrefix}
// // //             <strong>{t.printReminderBold}</strong>
// // //             {t.printReminderSuffix}
// // //           </p>
// // //         </div>

// // //         {/* Right column: preview */}
// // //         <div className="flex flex-col items-center gap-2">
// // //           <h2 className="self-start font-medium">{t.livePreviewTitle}</h2>
// // //           <PreviewSheet
// // //             imageDataUrl={croppedImage?.dataUrl ?? null}
// // //             itemWidthMm={itemWidthMm}
// // //             itemHeightMm={itemHeightMm}
// // //             marginMm={marginMm}
// // //             gapMm={gapMm}
// // //             copies={effectiveCopies}
// // //             showCutGuides={showCutGuides}
// // //           />
// // //           {!croppedImage && <p className="text-sm text-neutral-500">{t.previewPlaceholder}</p>}
// // //         </div>
// // //       </div>

// // //       {isCropping && rawImageSrc && (
// // //         <CropperModal
// // //           imageSrc={rawImageSrc}
// // //           aspectRatio={aspectRatio}
// // //           onCancel={() => setIsCropping(false)}
// // //           onConfirm={(result) => {
// // //             setCroppedImage(result);
// // //             setIsCropping(false);
// // //           }}
// // //         />
// // //       )}
// // //     </main>
// // //   );
// // // }
// // // "use client";

// // // import { useMemo, useRef, useState } from "react";
// // // import CropperModal from "@/components/CropperModal";
// // // import PreviewSheet from "@/components/PreviewSheet";
// // // import LanguageToggle from "@/components/LanguageToggle";
// // // import BackgroundColorPicker from "@/components/BackgroundColorPicker";
// // // import {
// // //   SIZE_PRESETS,
// // //   DEFAULT_MARGIN_MM,
// // //   DEFAULT_GAP_MM,
// // //   A4_WIDTH_MM,
// // //   A4_HEIGHT_MM,
// // //   minPixelsForSize,
// // // } from "@/lib/sizes";
// // // import { calculateGridLayout } from "@/lib/layout";
// // // import { generatePrintSheetPdf } from "@/lib/generatePdf";
// // // import { generatePrintSheetImage } from "@/lib/generateImage";
// // // import { useLanguage } from "@/context/LanguageContext";
// // // import { useTranslations, sizePresetLabels } from "@/lib/translations";

// // // export default function Home() {
// // //   const { language } = useLanguage();
// // //   const t = useTranslations(language);

// // //   const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
// // //   const [isCropping, setIsCropping] = useState(false);

// // //   const [croppedImage, setCroppedImage] = useState<{
// // //     dataUrl: string;
// // //     widthPx: number;
// // //     heightPx: number;
// // //   } | null>(null);

// // //   // Kept separate from croppedImage: this is always the untouched crop, so
// // //   // switching background colors repeatedly re-segments the ORIGINAL photo
// // //   // each time rather than compounding onto an already-recolored version.
// // //   const [originalCroppedImage, setOriginalCroppedImage] = useState<{
// // //     dataUrl: string;
// // //     widthPx: number;
// // //     heightPx: number;
// // //   } | null>(null);

// // //   const [sizeId, setSizeId] = useState(SIZE_PRESETS[0].id);
// // //   const [customWidthMm, setCustomWidthMm] = useState(40);
// // //   const [customHeightMm, setCustomHeightMm] = useState(50);

// // //   const [marginMm, setMarginMm] = useState(DEFAULT_MARGIN_MM);
// // //   const [gapMm, setGapMm] = useState(DEFAULT_GAP_MM);
// // //   const [copies, setCopies] = useState(1);
// // //   const [showCutGuides, setShowCutGuides] = useState(true);
// // //   const [trimToContent, setTrimToContent] = useState(true);
// // //   const [isGenerating, setIsGenerating] = useState(false);

// // //   const fileInputRef = useRef<HTMLInputElement>(null);

// // //   const selectedPreset = SIZE_PRESETS.find((p) => p.id === sizeId)!;
// // //   const itemWidthMm = sizeId === "custom" ? customWidthMm : selectedPreset.widthMm;
// // //   const itemHeightMm = sizeId === "custom" ? customHeightMm : selectedPreset.heightMm;
// // //   const aspectRatio = itemWidthMm / itemHeightMm;

// // //   const { maxCopies } = useMemo(
// // //     () =>
// // //       calculateGridLayout({
// // //         pageWidthMm: A4_WIDTH_MM,
// // //         pageHeightMm: A4_HEIGHT_MM,
// // //         itemWidthMm,
// // //         itemHeightMm,
// // //         marginMm,
// // //         gapMm,
// // //         requestedCopies: 0,
// // //       }),
// // //     [itemWidthMm, itemHeightMm, marginMm, gapMm]
// // //   );

// // //   // Clamp copies whenever the max changes (e.g. user picks a bigger size).
// // //   const effectiveCopies = Math.min(copies, Math.max(maxCopies, 1));

// // //   const resolutionWarning = useMemo(() => {
// // //     if (!croppedImage) return null;
// // //     const { minWidthPx, minHeightPx } = minPixelsForSize(itemWidthMm, itemHeightMm);
// // //     if (croppedImage.widthPx < minWidthPx || croppedImage.heightPx < minHeightPx) {
// // //       return t.resolutionWarning(croppedImage.widthPx, croppedImage.heightPx, minWidthPx, minHeightPx);
// // //     }
// // //     return null;
// // //   }, [croppedImage, itemWidthMm, itemHeightMm, t]);

// // //   function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
// // //     const file = e.target.files?.[0];
// // //     if (!file) return;

// // //     if (!file.type.startsWith("image/") || file.type === "image/heic" || file.type === "image/heif") {
// // //       alert(t.invalidFileAlert);
// // //       return;
// // //     }

// // //     const reader = new FileReader();
// // //     reader.onload = () => {
// // //       setRawImageSrc(reader.result as string);
// // //       setCroppedImage(null);
// // //       setIsCropping(true);
// // //     };
// // //     reader.readAsDataURL(file);
// // //   }

// // //   function triggerBrowserDownload(blob: Blob, filename: string) {
// // //     const url = URL.createObjectURL(blob);
// // //     const a = document.createElement("a");
// // //     a.href = url;
// // //     a.download = filename;
// // //     a.click();
// // //     URL.revokeObjectURL(url);
// // //   }

// // //   async function handleDownload(format: "pdf" | "jpeg") {
// // //     if (!croppedImage) return;
// // //     setIsGenerating(true);
// // //     try {
// // //       if (format === "pdf") {
// // //         const blob = generatePrintSheetPdf({
// // //           imageDataUrl: croppedImage.dataUrl,
// // //           itemWidthMm,
// // //           itemHeightMm,
// // //           marginMm,
// // //           gapMm,
// // //           copies: effectiveCopies,
// // //           showCutGuides,
// // //           trimToContent,
// // //         });
// // //         triggerBrowserDownload(blob, "print-sheet.pdf");
// // //       } else {
// // //         const blob = await generatePrintSheetImage({
// // //           imageDataUrl: croppedImage.dataUrl,
// // //           itemWidthMm,
// // //           itemHeightMm,
// // //           marginMm,
// // //           gapMm,
// // //           copies: effectiveCopies,
// // //           showCutGuides,
// // //           trimToContent,
// // //         });
// // //         triggerBrowserDownload(blob, "print-sheet.jpg");
// // //       }
// // //     } finally {
// // //       setIsGenerating(false);
// // //     }
// // //   }

// // //   return (
// // //     <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 p-4 sm:p-10">
// // //       <div className="flex items-start justify-between gap-4">
// // //         <header>
// // //           <h1 className="text-2xl font-semibold">{t.appTitle}</h1>
// // //           <p className="mt-1 text-sm text-neutral-600">{t.appSubtitle}</p>
// // //         </header>
// // //         <LanguageToggle />
// // //       </div>

// // //       <div className="grid gap-8 sm:grid-cols-2">
// // //         {/* Left column: controls */}
// // //         <div className="flex flex-col gap-6">
// // //           <section>
// // //             <h2 className="mb-2 font-medium">{t.step1Title}</h2>
// // //             <input
// // //               ref={fileInputRef}
// // //               type="file"
// // //               accept="image/jpeg,image/png"
// // //               onChange={handleFileChange}
// // //               className="block w-full text-base file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-4 file:py-3 file:text-sm file:font-medium file:text-white active:file:bg-blue-700 sm:text-sm sm:file:py-2"
// // //             />
// // //             {croppedImage && (
// // //               <button
// // //                 onClick={() => setIsCropping(true)}
// // //                 className="mt-2 text-sm text-blue-600 underline"
// // //               >
// // //                 {t.recropImage}
// // //               </button>
// // //             )}
// // //           </section>

// // //           {croppedImage && originalCroppedImage && (
// // //             <BackgroundColorPicker
// // //               originalImageDataUrl={originalCroppedImage.dataUrl}
// // //               onResult={(dataUrl) =>
// // //                 setCroppedImage((prev) => (prev ? { ...prev, dataUrl } : prev))
// // //               }
// // //               onReset={() => setCroppedImage(originalCroppedImage)}
// // //             />
// // //           )}

// // //           <section>
// // //             <h2 className="mb-2 font-medium">{t.step2Title}</h2>
// // //             <select
// // //               value={sizeId}
// // //               onChange={(e) => setSizeId(e.target.value)}
// // //               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
// // //             >
// // //               {SIZE_PRESETS.map((preset) => (
// // //                 <option key={preset.id} value={preset.id}>
// // //                   {sizePresetLabels[preset.id]?.[language] ?? preset.label}
// // //                 </option>
// // //               ))}
// // //             </select>

// // //             {sizeId === "custom" && (
// // //               <div className="mt-2 flex gap-3">
// // //                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
// // //                   {t.widthMm}
// // //                   <input
// // //                     type="number"
// // //                     inputMode="decimal"
// // //                     min={1}
// // //                     value={customWidthMm}
// // //                     onChange={(e) => setCustomWidthMm(Number(e.target.value))}
// // //                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// // //                   />
// // //                 </label>
// // //                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
// // //                   {t.heightMm}
// // //                   <input
// // //                     type="number"
// // //                     inputMode="decimal"
// // //                     min={1}
// // //                     value={customHeightMm}
// // //                     onChange={(e) => setCustomHeightMm(Number(e.target.value))}
// // //                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// // //                   />
// // //                 </label>
// // //               </div>
// // //             )}
// // //           </section>

// // //           <section>
// // //             <h2 className="mb-2 font-medium">{t.step3Title}</h2>
// // //             <input
// // //               type="number"
// // //               min={1}
// // //               max={Math.max(maxCopies, 1)}
// // //               value={effectiveCopies}
// // //               onChange={(e) => setCopies(Number(e.target.value))}
// // //               inputMode="numeric"
// // //               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
// // //             />
// // //             <p className="mt-1 text-xs text-neutral-500">{t.maxCopiesText(maxCopies)}</p>
// // //           </section>

// // //           <section>
// // //             <h2 className="mb-2 font-medium">{t.step4Title}</h2>
// // //             <div className="flex gap-3">
// // //               <label className="flex flex-1 flex-col text-xs text-neutral-600">
// // //                 {t.pageMarginMm}
// // //                 <input
// // //                   type="number"
// // //                   inputMode="decimal"
// // //                   min={0}
// // //                   value={marginMm}
// // //                   onChange={(e) => setMarginMm(Number(e.target.value))}
// // //                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// // //                 />
// // //               </label>
// // //               <label className="flex flex-1 flex-col text-xs text-neutral-600">
// // //                 {t.gapMm}
// // //                 <input
// // //                   type="number"
// // //                   inputMode="decimal"
// // //                   min={0}
// // //                   value={gapMm}
// // //                   onChange={(e) => setGapMm(Number(e.target.value))}
// // //                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// // //                 />
// // //               </label>
// // //             </div>
// // //             <label className="mt-3 flex items-center gap-2 py-1 text-sm">
// // //               <input
// // //                 type="checkbox"
// // //                 checked={showCutGuides}
// // //                 onChange={(e) => setShowCutGuides(e.target.checked)}
// // //                 className="h-5 w-5"
// // //               />
// // //               {t.showCutGuides}
// // //             </label>
// // //             {/* <label className="mt-2 flex items-center gap-2 py-1 text-sm">
// // //               <input
// // //                 type="checkbox"
// // //                 checked={trimToContent}
// // //                 onChange={(e) => setTrimToContent(e.target.checked)}
// // //                 className="h-5 w-5"
// // //               />
// // //               {t.trimToggleLabel}
// // //             </label> */}
// // //             {trimToContent && (
// // //               <p className="mt-1 text-xs text-neutral-500">{t.trimHint}</p>
// // //             )}
// // //           </section>

// // //           {resolutionWarning && (
// // //             <p className="rounded-md bg-amber-50 p-3 text-xs text-amber-800">
// // //               ⚠ {resolutionWarning}
// // //             </p>
// // //           )}

// // //           <div className="grid grid-cols-2 gap-3">
// // //             <button
// // //               onClick={() => handleDownload("pdf")}
// // //               disabled={!croppedImage || isGenerating}
// // //               className="w-full rounded-md bg-green-600 px-4 py-3 text-base font-medium text-white hover:bg-green-700 active:bg-green-700 disabled:opacity-50"
// // //             >
// // //               {isGenerating ? t.generating : t.downloadPdf}
// // //             </button>
// // //             <button
// // //               onClick={() => handleDownload("jpeg")}
// // //               disabled={!croppedImage || isGenerating}
// // //               className="w-full rounded-md bg-blue-600 px-4 py-3 text-base font-medium text-white hover:bg-blue-700 active:bg-blue-700 disabled:opacity-50"
// // //             >
// // //               {isGenerating ? t.generating : t.downloadJpeg}
// // //             </button>
// // //           </div>
// // //           <p className="text-xs text-neutral-500">{t.formatCaption}</p>
// // //           <p className="text-xs text-neutral-500">
// // //             {t.printReminderPrefix}
// // //             <strong>{t.printReminderBold}</strong>
// // //             {t.printReminderSuffix}
// // //           </p>
// // //         </div>

// // //         {/* Right column: preview */}
// // //         <div className="flex flex-col items-center gap-2">
// // //           <h2 className="self-start font-medium">{t.livePreviewTitle}</h2>
// // //           <PreviewSheet
// // //             imageDataUrl={croppedImage?.dataUrl ?? null}
// // //             itemWidthMm={itemWidthMm}
// // //             itemHeightMm={itemHeightMm}
// // //             marginMm={marginMm}
// // //             gapMm={gapMm}
// // //             copies={effectiveCopies}
// // //             showCutGuides={showCutGuides}
// // //             trimToContent={trimToContent}
// // //           />
// // //           {!croppedImage && <p className="text-sm text-neutral-500">{t.previewPlaceholder}</p>}
// // //         </div>
// // //       </div>

// // //       {isCropping && rawImageSrc && (
// // //         <CropperModal
// // //           imageSrc={rawImageSrc}
// // //           aspectRatio={aspectRatio}
// // //           onCancel={() => setIsCropping(false)}
// // //           onConfirm={(result) => {
// // //             setCroppedImage(result);
// // //             setOriginalCroppedImage(result);
// // //             setIsCropping(false);
// // //           }}
// // //         />
// // //       )}
// // //     </main>
// // //   );
// // // }

// // "use client";

// // import { useMemo, useRef, useState } from "react";
// // import CropperModal from "@/components/CropperModal";
// // import PreviewSheet from "@/components/PreviewSheet";
// // import LanguageToggle from "@/components/LanguageToggle";
// // import BackgroundEditor from "@/components/BackgroundEditor";
// // import {
// //   SIZE_PRESETS,
// //   DEFAULT_MARGIN_MM,
// //   DEFAULT_GAP_MM,
// //   A4_WIDTH_MM,
// //   A4_HEIGHT_MM,
// //   minPixelsForSize,
// // } from "@/lib/sizes";
// // import { calculateGridLayout } from "@/lib/layout";
// // import { generatePrintSheetPdf } from "@/lib/generatePdf";
// // import { generatePrintSheetImage } from "@/lib/generateImage";
// // import { useLanguage } from "@/context/LanguageContext";
// // import { useTranslations, sizePresetLabels } from "@/lib/translations";

// // export default function Home() {
// //   const { language } = useLanguage();
// //   const t = useTranslations(language);

// //   const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
// //   const [isCropping, setIsCropping] = useState(false);

// //   const [croppedImage, setCroppedImage] = useState<{
// //     dataUrl: string;
// //     widthPx: number;
// //     heightPx: number;
// //   } | null>(null);

// //   // Kept separate from croppedImage: this is always the untouched crop, so
// //   // switching background colors repeatedly re-applies chroma-key to the
// //   // ORIGINAL photo each time rather than compounding onto a recolored one.
// //   const [originalCroppedImage, setOriginalCroppedImage] = useState<{
// //     dataUrl: string;
// //     widthPx: number;
// //     heightPx: number;
// //   } | null>(null);

// //   const [sizeId, setSizeId] = useState(SIZE_PRESETS[0].id);
// //   const [customWidthMm, setCustomWidthMm] = useState(40);
// //   const [customHeightMm, setCustomHeightMm] = useState(50);

// //   const [marginMm, setMarginMm] = useState(DEFAULT_MARGIN_MM);
// //   const [gapMm, setGapMm] = useState(DEFAULT_GAP_MM);
// //   const [copies, setCopies] = useState(1);
// //   const [showCutGuides, setShowCutGuides] = useState(true);
// //   const [trimToContent, setTrimToContent] = useState(true);
// //   const [isGenerating, setIsGenerating] = useState(false);

// //   const fileInputRef = useRef<HTMLInputElement>(null);

// //   const selectedPreset = SIZE_PRESETS.find((p) => p.id === sizeId)!;
// //   const itemWidthMm = sizeId === "custom" ? customWidthMm : selectedPreset.widthMm;
// //   const itemHeightMm = sizeId === "custom" ? customHeightMm : selectedPreset.heightMm;
// //   const aspectRatio = itemWidthMm / itemHeightMm;

// //   const { maxCopies } = useMemo(
// //     () =>
// //       calculateGridLayout({
// //         pageWidthMm: A4_WIDTH_MM,
// //         pageHeightMm: A4_HEIGHT_MM,
// //         itemWidthMm,
// //         itemHeightMm,
// //         marginMm,
// //         gapMm,
// //         requestedCopies: 0,
// //       }),
// //     [itemWidthMm, itemHeightMm, marginMm, gapMm]
// //   );

// //   // Clamp copies whenever the max changes (e.g. user picks a bigger size).
// //   const effectiveCopies = Math.min(copies, Math.max(maxCopies, 1));

// //   const resolutionWarning = useMemo(() => {
// //     if (!croppedImage) return null;
// //     const { minWidthPx, minHeightPx } = minPixelsForSize(itemWidthMm, itemHeightMm);
// //     if (croppedImage.widthPx < minWidthPx || croppedImage.heightPx < minHeightPx) {
// //       return t.resolutionWarning(croppedImage.widthPx, croppedImage.heightPx, minWidthPx, minHeightPx);
// //     }
// //     return null;
// //   }, [croppedImage, itemWidthMm, itemHeightMm, t]);

// //   function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
// //     const file = e.target.files?.[0];
// //     if (!file) return;

// //     if (!file.type.startsWith("image/") || file.type === "image/heic" || file.type === "image/heif") {
// //       alert(t.invalidFileAlert);
// //       return;
// //     }

// //     const reader = new FileReader();
// //     reader.onload = () => {
// //       setRawImageSrc(reader.result as string);
// //       setCroppedImage(null);
// //       setIsCropping(true);
// //     };
// //     reader.readAsDataURL(file);
// //   }

// //   function triggerBrowserDownload(blob: Blob, filename: string) {
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement("a");
// //     a.href = url;
// //     a.download = filename;
// //     a.click();
// //     URL.revokeObjectURL(url);
// //   }

// //   async function handleDownload(format: "pdf" | "jpeg") {
// //     if (!croppedImage) return;
// //     setIsGenerating(true);
// //     try {
// //       if (format === "pdf") {
// //         const blob = generatePrintSheetPdf({
// //           imageDataUrl: croppedImage.dataUrl,
// //           itemWidthMm,
// //           itemHeightMm,
// //           marginMm,
// //           gapMm,
// //           copies: effectiveCopies,
// //           showCutGuides,
// //           trimToContent,
// //         });
// //         triggerBrowserDownload(blob, "print-sheet.pdf");
// //       } else {
// //         const blob = await generatePrintSheetImage({
// //           imageDataUrl: croppedImage.dataUrl,
// //           itemWidthMm,
// //           itemHeightMm,
// //           marginMm,
// //           gapMm,
// //           copies: effectiveCopies,
// //           showCutGuides,
// //           trimToContent,
// //         });
// //         triggerBrowserDownload(blob, "print-sheet.jpg");
// //       }
// //     } finally {
// //       setIsGenerating(false);
// //     }
// //   }

// //   return (
// //     <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 p-4 sm:p-10">
// //       <div className="flex items-start justify-between gap-4">
// //         <header>
// //           <h1 className="text-2xl font-semibold">{t.appTitle}</h1>
// //           <p className="mt-1 text-sm text-neutral-600">{t.appSubtitle}</p>
// //         </header>
// //         <LanguageToggle />
// //       </div>

// //       <div className="grid gap-8 sm:grid-cols-2">
// //         {/* Left column: controls */}
// //         <div className="flex flex-col gap-6">
// //           <section>
// //             <h2 className="mb-2 font-medium">{t.step1Title}</h2>
// //             <input
// //               ref={fileInputRef}
// //               type="file"
// //               accept="image/jpeg,image/png"
// //               onChange={handleFileChange}
// //               className="block w-full text-base file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-4 file:py-3 file:text-sm file:font-medium file:text-white active:file:bg-blue-700 sm:text-sm sm:file:py-2"
// //             />
// //             {croppedImage && (
// //               <button
// //                 onClick={() => setIsCropping(true)}
// //                 className="mt-2 text-sm text-blue-600 underline"
// //               >
// //                 {t.recropImage}
// //               </button>
// //             )}
// //           </section>

// //           {croppedImage && originalCroppedImage && (
// //             <BackgroundEditor
// //               originalImageDataUrl={originalCroppedImage.dataUrl}
// //               onResult={(dataUrl) =>
// //                 setCroppedImage((prev) => (prev ? { ...prev, dataUrl } : prev))
// //               }
// //               onReset={() => setCroppedImage(originalCroppedImage)}
// //             />
// //           )}

// //           <section>
// //             <h2 className="mb-2 font-medium">{t.step2Title}</h2>
// //             <select
// //               value={sizeId}
// //               onChange={(e) => setSizeId(e.target.value)}
// //               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
// //             >
// //               {SIZE_PRESETS.map((preset) => (
// //                 <option key={preset.id} value={preset.id}>
// //                   {sizePresetLabels[preset.id]?.[language] ?? preset.label}
// //                 </option>
// //               ))}
// //             </select>

// //             {sizeId === "custom" && (
// //               <div className="mt-2 flex gap-3">
// //                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
// //                   {t.widthMm}
// //                   <input
// //                     type="number"
// //                     inputMode="decimal"
// //                     min={1}
// //                     value={customWidthMm}
// //                     onChange={(e) => setCustomWidthMm(Number(e.target.value))}
// //                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// //                   />
// //                 </label>
// //                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
// //                   {t.heightMm}
// //                   <input
// //                     type="number"
// //                     inputMode="decimal"
// //                     min={1}
// //                     value={customHeightMm}
// //                     onChange={(e) => setCustomHeightMm(Number(e.target.value))}
// //                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// //                   />
// //                 </label>
// //               </div>
// //             )}
// //           </section>

// //           <section>
// //             <h2 className="mb-2 font-medium">{t.step3Title}</h2>
// //             <input
// //               type="number"
// //               min={1}
// //               max={Math.max(maxCopies, 1)}
// //               value={effectiveCopies}
// //               onChange={(e) => setCopies(Number(e.target.value))}
// //               inputMode="numeric"
// //               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
// //             />
// //             <p className="mt-1 text-xs text-neutral-500">{t.maxCopiesText(maxCopies)}</p>
// //           </section>

// //           <section>
// //             <h2 className="mb-2 font-medium">{t.step4Title}</h2>
// //             <div className="flex gap-3">
// //               <label className="flex flex-1 flex-col text-xs text-neutral-600">
// //                 {t.pageMarginMm}
// //                 <input
// //                   type="number"
// //                   inputMode="decimal"
// //                   min={0}
// //                   value={marginMm}
// //                   onChange={(e) => setMarginMm(Number(e.target.value))}
// //                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// //                 />
// //               </label>
// //               <label className="flex flex-1 flex-col text-xs text-neutral-600">
// //                 {t.gapMm}
// //                 <input
// //                   type="number"
// //                   inputMode="decimal"
// //                   min={0}
// //                   value={gapMm}
// //                   onChange={(e) => setGapMm(Number(e.target.value))}
// //                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// //                 />
// //               </label>
// //             </div>
// //             <label className="mt-3 flex items-center gap-2 py-1 text-sm">
// //               <input
// //                 type="checkbox"
// //                 checked={showCutGuides}
// //                 onChange={(e) => setShowCutGuides(e.target.checked)}
// //                 className="h-5 w-5"
// //               />
// //               {t.showCutGuides}
// //             </label>
// //             <label className="mt-2 flex items-center gap-2 py-1 text-sm">
// //               <input
// //                 type="checkbox"
// //                 checked={trimToContent}
// //                 onChange={(e) => setTrimToContent(e.target.checked)}
// //                 className="h-5 w-5"
// //               />
// //               {t.trimToggleLabel}
// //             </label>
// //             {trimToContent && (
// //               <p className="mt-1 text-xs text-neutral-500">{t.trimHint}</p>
// //             )}
// //           </section>

// //           {resolutionWarning && (
// //             <p className="rounded-md bg-amber-50 p-3 text-xs text-amber-800">
// //               ⚠ {resolutionWarning}
// //             </p>
// //           )}

// //           <div className="grid grid-cols-2 gap-3">
// //             <button
// //               onClick={() => handleDownload("pdf")}
// //               disabled={!croppedImage || isGenerating}
// //               className="w-full rounded-md bg-green-600 px-4 py-3 text-base font-medium text-white hover:bg-green-700 active:bg-green-700 disabled:opacity-50"
// //             >
// //               {isGenerating ? t.generating : t.downloadPdf}
// //             </button>
// //             <button
// //               onClick={() => handleDownload("jpeg")}
// //               disabled={!croppedImage || isGenerating}
// //               className="w-full rounded-md bg-blue-600 px-4 py-3 text-base font-medium text-white hover:bg-blue-700 active:bg-blue-700 disabled:opacity-50"
// //             >
// //               {isGenerating ? t.generating : t.downloadJpeg}
// //             </button>
// //           </div>
// //           <p className="text-xs text-neutral-500">{t.formatCaption}</p>
// //           <p className="text-xs text-neutral-500">
// //             {t.printReminderPrefix}
// //             <strong>{t.printReminderBold}</strong>
// //             {t.printReminderSuffix}
// //           </p>
// //         </div>

// //         {/* Right column: preview */}
// //         <div className="flex flex-col items-center gap-2">
// //           <h2 className="self-start font-medium">{t.livePreviewTitle}</h2>
// //           <PreviewSheet
// //             imageDataUrl={croppedImage?.dataUrl ?? null}
// //             itemWidthMm={itemWidthMm}
// //             itemHeightMm={itemHeightMm}
// //             marginMm={marginMm}
// //             gapMm={gapMm}
// //             copies={effectiveCopies}
// //             showCutGuides={showCutGuides}
// //             trimToContent={trimToContent}
// //           />
// //           {!croppedImage && <p className="text-sm text-neutral-500">{t.previewPlaceholder}</p>}
// //         </div>
// //       </div>

// //       {isCropping && rawImageSrc && (
// //         <CropperModal
// //           imageSrc={rawImageSrc}
// //           aspectRatio={aspectRatio}
// //           onCancel={() => setIsCropping(false)}
// //           onConfirm={(result) => {
// //             setCroppedImage(result);
// //             setOriginalCroppedImage(result);
// //             setIsCropping(false);
// //           }}
// //         />
// //       )}
// //     </main>
// //   );
// // }



// // "use client";

// // import { useMemo, useRef, useState } from "react";
// // import CropperModal from "@/components/CropperModal";
// // import PreviewSheet from "@/components/PreviewSheet";
// // import LanguageToggle from "@/components/LanguageToggle";
// // import {
// //   SIZE_PRESETS,
// //   DEFAULT_MARGIN_MM,
// //   DEFAULT_GAP_MM,
// //   A4_WIDTH_MM,
// //   A4_HEIGHT_MM,
// //   minPixelsForSize,
// // } from "@/lib/sizes";
// // import { calculateGridLayout } from "@/lib/layout";
// // import { generatePrintSheetPdf } from "@/lib/generatePdf";
// // import { generatePrintSheetImage } from "@/lib/generateImage";
// // import { useLanguage } from "@/context/LanguageContext";
// // import { useTranslations, sizePresetLabels } from "@/lib/translations";

// // export default function Home() {
// //   const { language } = useLanguage();
// //   const t = useTranslations(language);

// //   const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
// //   const [isCropping, setIsCropping] = useState(false);

// //   const [croppedImage, setCroppedImage] = useState<{
// //     dataUrl: string;
// //     widthPx: number;
// //     heightPx: number;
// //   } | null>(null);

// //   const [sizeId, setSizeId] = useState(SIZE_PRESETS[0].id);
// //   const [customWidthMm, setCustomWidthMm] = useState(40);
// //   const [customHeightMm, setCustomHeightMm] = useState(50);

// //   const [marginMm, setMarginMm] = useState(DEFAULT_MARGIN_MM);
// //   const [gapMm, setGapMm] = useState(DEFAULT_GAP_MM);
// //   const [copies, setCopies] = useState(1);
// //   const [showCutGuides, setShowCutGuides] = useState(true);
// //   const [isGenerating, setIsGenerating] = useState(false);

// //   const fileInputRef = useRef<HTMLInputElement>(null);

// //   const selectedPreset = SIZE_PRESETS.find((p) => p.id === sizeId)!;
// //   const itemWidthMm = sizeId === "custom" ? customWidthMm : selectedPreset.widthMm;
// //   const itemHeightMm = sizeId === "custom" ? customHeightMm : selectedPreset.heightMm;
// //   const aspectRatio = itemWidthMm / itemHeightMm;

// //   const { maxCopies } = useMemo(
// //     () =>
// //       calculateGridLayout({
// //         pageWidthMm: A4_WIDTH_MM,
// //         pageHeightMm: A4_HEIGHT_MM,
// //         itemWidthMm,
// //         itemHeightMm,
// //         marginMm,
// //         gapMm,
// //         requestedCopies: 0,
// //       }),
// //     [itemWidthMm, itemHeightMm, marginMm, gapMm]
// //   );

// //   // Clamp copies whenever the max changes (e.g. user picks a bigger size).
// //   const effectiveCopies = Math.min(copies, Math.max(maxCopies, 1));

// //   const resolutionWarning = useMemo(() => {
// //     if (!croppedImage) return null;
// //     const { minWidthPx, minHeightPx } = minPixelsForSize(itemWidthMm, itemHeightMm);
// //     if (croppedImage.widthPx < minWidthPx || croppedImage.heightPx < minHeightPx) {
// //       return t.resolutionWarning(croppedImage.widthPx, croppedImage.heightPx, minWidthPx, minHeightPx);
// //     }
// //     return null;
// //   }, [croppedImage, itemWidthMm, itemHeightMm, t]);

// //   function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
// //     const file = e.target.files?.[0];
// //     if (!file) return;

// //     if (!file.type.startsWith("image/") || file.type === "image/heic" || file.type === "image/heif") {
// //       alert(t.invalidFileAlert);
// //       return;
// //     }

// //     const reader = new FileReader();
// //     reader.onload = () => {
// //       setRawImageSrc(reader.result as string);
// //       setCroppedImage(null);
// //       setIsCropping(true);
// //     };
// //     reader.readAsDataURL(file);
// //   }

// //   function triggerBrowserDownload(blob: Blob, filename: string) {
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement("a");
// //     a.href = url;
// //     a.download = filename;
// //     a.click();
// //     URL.revokeObjectURL(url);
// //   }

// //   async function handleDownload(format: "pdf" | "jpeg") {
// //     if (!croppedImage) return;
// //     setIsGenerating(true);
// //     try {
// //       if (format === "pdf") {
// //         const blob = generatePrintSheetPdf({
// //           imageDataUrl: croppedImage.dataUrl,
// //           itemWidthMm,
// //           itemHeightMm,
// //           marginMm,
// //           gapMm,
// //           copies: effectiveCopies,
// //           showCutGuides,
// //         });
// //         triggerBrowserDownload(blob, "print-sheet.pdf");
// //       } else {
// //         const blob = await generatePrintSheetImage({
// //           imageDataUrl: croppedImage.dataUrl,
// //           itemWidthMm,
// //           itemHeightMm,
// //           marginMm,
// //           gapMm,
// //           copies: effectiveCopies,
// //           showCutGuides,
// //         });
// //         triggerBrowserDownload(blob, "print-sheet.jpg");
// //       }
// //     } finally {
// //       setIsGenerating(false);
// //     }
// //   }

// //   return (
// //     <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 p-4 sm:p-10">
// //       <div className="flex items-start justify-between gap-4">
// //         <header>
// //           <h1 className="text-2xl font-semibold">{t.appTitle}</h1>
// //           <p className="mt-1 text-sm text-neutral-600">{t.appSubtitle}</p>
// //         </header>
// //         <LanguageToggle />
// //       </div>

// //       <div className="grid gap-8 sm:grid-cols-2">
// //         {/* Left column: controls */}
// //         <div className="flex flex-col gap-6">
// //           <section>
// //             <h2 className="mb-2 font-medium">{t.step1Title}</h2>
// //             <input
// //               ref={fileInputRef}
// //               type="file"
// //               accept="image/jpeg,image/png"
// //               onChange={handleFileChange}
// //               className="block w-full text-base file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-4 file:py-3 file:text-sm file:font-medium file:text-white active:file:bg-blue-700 sm:text-sm sm:file:py-2"
// //             />
// //             {croppedImage && (
// //               <button
// //                 onClick={() => setIsCropping(true)}
// //                 className="mt-2 text-sm text-blue-600 underline"
// //               >
// //                 {t.recropImage}
// //               </button>
// //             )}
// //           </section>

// //           <section>
// //             <h2 className="mb-2 font-medium">{t.step2Title}</h2>
// //             <select
// //               value={sizeId}
// //               onChange={(e) => setSizeId(e.target.value)}
// //               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
// //             >
// //               {SIZE_PRESETS.map((preset) => (
// //                 <option key={preset.id} value={preset.id}>
// //                   {sizePresetLabels[preset.id]?.[language] ?? preset.label}
// //                 </option>
// //               ))}
// //             </select>

// //             {sizeId === "custom" && (
// //               <div className="mt-2 flex gap-3">
// //                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
// //                   {t.widthMm}
// //                   <input
// //                     type="number"
// //                     inputMode="decimal"
// //                     min={1}
// //                     value={customWidthMm}
// //                     onChange={(e) => setCustomWidthMm(Number(e.target.value))}
// //                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// //                   />
// //                 </label>
// //                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
// //                   {t.heightMm}
// //                   <input
// //                     type="number"
// //                     inputMode="decimal"
// //                     min={1}
// //                     value={customHeightMm}
// //                     onChange={(e) => setCustomHeightMm(Number(e.target.value))}
// //                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// //                   />
// //                 </label>
// //               </div>
// //             )}
// //           </section>

// //           <section>
// //             <h2 className="mb-2 font-medium">{t.step3Title}</h2>
// //             <input
// //               type="number"
// //               min={1}
// //               max={Math.max(maxCopies, 1)}
// //               value={effectiveCopies}
// //               onChange={(e) => setCopies(Number(e.target.value))}
// //               inputMode="numeric"
// //               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
// //             />
// //             <p className="mt-1 text-xs text-neutral-500">{t.maxCopiesText(maxCopies)}</p>
// //           </section>

// //           <section>
// //             <h2 className="mb-2 font-medium">{t.step4Title}</h2>
// //             <div className="flex gap-3">
// //               <label className="flex flex-1 flex-col text-xs text-neutral-600">
// //                 {t.pageMarginMm}
// //                 <input
// //                   type="number"
// //                   inputMode="decimal"
// //                   min={0}
// //                   value={marginMm}
// //                   onChange={(e) => setMarginMm(Number(e.target.value))}
// //                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// //                 />
// //               </label>
// //               <label className="flex flex-1 flex-col text-xs text-neutral-600">
// //                 {t.gapMm}
// //                 <input
// //                   type="number"
// //                   inputMode="decimal"
// //                   min={0}
// //                   value={gapMm}
// //                   onChange={(e) => setGapMm(Number(e.target.value))}
// //                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
// //                 />
// //               </label>
// //             </div>
// //             <label className="mt-3 flex items-center gap-2 py-1 text-sm">
// //               <input
// //                 type="checkbox"
// //                 checked={showCutGuides}
// //                 onChange={(e) => setShowCutGuides(e.target.checked)}
// //                 className="h-5 w-5"
// //               />
// //               {t.showCutGuides}
// //             </label>
// //           </section>

// //           {resolutionWarning && (
// //             <p className="rounded-md bg-amber-50 p-3 text-xs text-amber-800">
// //               ⚠ {resolutionWarning}
// //             </p>
// //           )}

// //           <div className="grid grid-cols-2 gap-3">
// //             <button
// //               onClick={() => handleDownload("pdf")}
// //               disabled={!croppedImage || isGenerating}
// //               className="w-full rounded-md bg-green-600 px-4 py-3 text-base font-medium text-white hover:bg-green-700 active:bg-green-700 disabled:opacity-50"
// //             >
// //               {isGenerating ? t.generating : t.downloadPdf}
// //             </button>
// //             <button
// //               onClick={() => handleDownload("jpeg")}
// //               disabled={!croppedImage || isGenerating}
// //               className="w-full rounded-md bg-blue-600 px-4 py-3 text-base font-medium text-white hover:bg-blue-700 active:bg-blue-700 disabled:opacity-50"
// //             >
// //               {isGenerating ? t.generating : t.downloadJpeg}
// //             </button>
// //           </div>
// //           <p className="text-xs text-neutral-500">{t.formatCaption}</p>
// //           <p className="text-xs text-neutral-500">
// //             {t.printReminderPrefix}
// //             <strong>{t.printReminderBold}</strong>
// //             {t.printReminderSuffix}
// //           </p>
// //         </div>

// //         {/* Right column: preview */}
// //         <div className="flex flex-col items-center gap-2">
// //           <h2 className="self-start font-medium">{t.livePreviewTitle}</h2>
// //           <PreviewSheet
// //             imageDataUrl={croppedImage?.dataUrl ?? null}
// //             itemWidthMm={itemWidthMm}
// //             itemHeightMm={itemHeightMm}
// //             marginMm={marginMm}
// //             gapMm={gapMm}
// //             copies={effectiveCopies}
// //             showCutGuides={showCutGuides}
// //           />
// //           {!croppedImage && <p className="text-sm text-neutral-500">{t.previewPlaceholder}</p>}
// //         </div>
// //       </div>

// //       {isCropping && rawImageSrc && (
// //         <CropperModal
// //           imageSrc={rawImageSrc}
// //           aspectRatio={aspectRatio}
// //           onCancel={() => setIsCropping(false)}
// //           onConfirm={(result) => {
// //             setCroppedImage(result);
// //             setIsCropping(false);
// //           }}
// //         />
// //       )}
// //     </main>
// //   );
// // }
// "use client";

// import { useMemo, useRef, useState } from "react";
// import CropperModal from "@/components/CropperModal";
// import PreviewSheet from "@/components/PreviewSheet";
// import LanguageToggle from "@/components/LanguageToggle";
// // import BackgroundColorPicker from "@/components/BackgroundColorPicker";
// import {
//   SIZE_PRESETS,
//   DEFAULT_MARGIN_MM,
//   DEFAULT_GAP_MM,
//   PAGE_SIZE_PRESETS,
//   minPixelsForSize,
// } from "@/lib/sizes";
// import { calculateGridLayout } from "@/lib/layout";
// import { generatePrintSheetPdf } from "@/lib/generatePdf";
// import { generatePrintSheetImage } from "@/lib/generateImage";
// import { useLanguage } from "@/context/LanguageContext";
// import { useTranslations, sizePresetLabels, pageSizePresetLabels } from "@/lib/translations";

// export default function Home() {
//   const { language } = useLanguage();
//   const t = useTranslations(language);

//   const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
//   const [isCropping, setIsCropping] = useState(false);

//   const [croppedImage, setCroppedImage] = useState<{
//     dataUrl: string;
//     widthPx: number;
//     heightPx: number;
//   } | null>(null);

//   // Kept separate from croppedImage: this is always the untouched crop, so
//   // switching background colors repeatedly re-segments the ORIGINAL photo
//   // each time rather than compounding onto an already-recolored version.
//   const [originalCroppedImage, setOriginalCroppedImage] = useState<{
//     dataUrl: string;
//     widthPx: number;
//     heightPx: number;
//   } | null>(null);

//   const [sizeId, setSizeId] = useState(SIZE_PRESETS[0].id);
//   const [customWidthMm, setCustomWidthMm] = useState(40);
//   const [customHeightMm, setCustomHeightMm] = useState(50);

//   const [marginMm, setMarginMm] = useState(DEFAULT_MARGIN_MM);
//   const [gapMm, setGapMm] = useState(DEFAULT_GAP_MM);
//   const [copies, setCopies] = useState(1);
//   const [showCutGuides, setShowCutGuides] = useState(true);
//   const [trimToContent, setTrimToContent] = useState(true);
//   const [isGenerating, setIsGenerating] = useState(false);

//   const [pageSizeId, setPageSizeId] = useState(PAGE_SIZE_PRESETS[0].id); // defaults to A4
//   const [customPageWidthMm, setCustomPageWidthMm] = useState(210);
//   const [customPageHeightMm, setCustomPageHeightMm] = useState(297);

//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const selectedPreset = SIZE_PRESETS.find((p) => p.id === sizeId)!;
//   const itemWidthMm = sizeId === "custom" ? customWidthMm : selectedPreset.widthMm;
//   const itemHeightMm = sizeId === "custom" ? customHeightMm : selectedPreset.heightMm;
//   const aspectRatio = itemWidthMm / itemHeightMm;

//   const selectedPageSizePreset = PAGE_SIZE_PRESETS.find((p) => p.id === pageSizeId)!;
//   const sheetWidthMm = pageSizeId === "custom" ? customPageWidthMm : selectedPageSizePreset.widthMm;
//   const sheetHeightMm = pageSizeId === "custom" ? customPageHeightMm : selectedPageSizePreset.heightMm;
//   const pageSizeLabel = pageSizePresetLabels[pageSizeId]?.[language] ?? selectedPageSizePreset.label;

//   const { maxCopies } = useMemo(
//     () =>
//       calculateGridLayout({
//         pageWidthMm: sheetWidthMm,
//         pageHeightMm: sheetHeightMm,
//         itemWidthMm,
//         itemHeightMm,
//         marginMm,
//         gapMm,
//         requestedCopies: 0,
//       }),
//     [sheetWidthMm, sheetHeightMm, itemWidthMm, itemHeightMm, marginMm, gapMm]
//   );

//   // Clamp copies whenever the max changes (e.g. user picks a bigger size).
//   const effectiveCopies = Math.min(copies, Math.max(maxCopies, 1));

//   const resolutionWarning = useMemo(() => {
//     if (!croppedImage) return null;
//     const { minWidthPx, minHeightPx } = minPixelsForSize(itemWidthMm, itemHeightMm);
//     if (croppedImage.widthPx < minWidthPx || croppedImage.heightPx < minHeightPx) {
//       return t.resolutionWarning(croppedImage.widthPx, croppedImage.heightPx, minWidthPx, minHeightPx);
//     }
//     return null;
//   }, [croppedImage, itemWidthMm, itemHeightMm, t]);

//   function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!file.type.startsWith("image/") || file.type === "image/heic" || file.type === "image/heif") {
//       alert(t.invalidFileAlert);
//       return;
//     }

//     const reader = new FileReader();
//     reader.onload = () => {
//       setRawImageSrc(reader.result as string);
//       setCroppedImage(null);
//       setIsCropping(true);
//     };
//     reader.readAsDataURL(file);
//   }

//   function triggerBrowserDownload(blob: Blob, filename: string) {
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = filename;
//     a.click();
//     URL.revokeObjectURL(url);
//   }

//   async function handleDownload(format: "pdf" | "jpeg") {
//     if (!croppedImage) return;
//     setIsGenerating(true);
//     try {
//       if (format === "pdf") {
//         const blob = generatePrintSheetPdf({
//           imageDataUrl: croppedImage.dataUrl,
//           itemWidthMm,
//           itemHeightMm,
//           marginMm,
//           gapMm,
//           copies: effectiveCopies,
//           showCutGuides,
//           trimToContent,
//           sheetWidthMm,
//           sheetHeightMm,
//         });
//         triggerBrowserDownload(blob, "print-sheet.pdf");
//       } else {
//         const blob = await generatePrintSheetImage({
//           imageDataUrl: croppedImage.dataUrl,
//           itemWidthMm,
//           itemHeightMm,
//           marginMm,
//           gapMm,
//           copies: effectiveCopies,
//           showCutGuides,
//           trimToContent,
//           sheetWidthMm,
//           sheetHeightMm,
//         });
//         triggerBrowserDownload(blob, "print-sheet.jpg");
//       }
//     } finally {
//       setIsGenerating(false);
//     }
//   }

//   return (
//     <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 p-4 sm:p-10">
//       <div className="flex items-start justify-between gap-4">
//         <header>
//           <h1 className="text-2xl font-semibold">{t.appTitle}</h1>
//           <p className="mt-1 text-sm text-neutral-600">{t.appSubtitle}</p>
//         </header>
//         <LanguageToggle />
//       </div>

//       <div className="grid gap-8 sm:grid-cols-2">
//         {/* Left column: controls */}
//         <div className="flex flex-col gap-6">
//           <section>
//             <h2 className="mb-2 font-medium">{t.step1Title}</h2>
//             <input
//               ref={fileInputRef}
//               type="file"
//               accept="image/jpeg,image/png"
//               onChange={handleFileChange}
//               className="block w-full text-base file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-4 file:py-3 file:text-sm file:font-medium file:text-white active:file:bg-blue-700 sm:text-sm sm:file:py-2"
//             />
//             {croppedImage && (
//               <button
//                 onClick={() => setIsCropping(true)}
//                 className="mt-2 text-sm text-blue-600 underline"
//               >
//                 {t.recropImage}
//               </button>
//             )}
//           </section>

//           {/* {croppedImage && originalCroppedImage && (
//             <BackgroundColorPicker
//               originalImageDataUrl={originalCroppedImage.dataUrl}
//               onResult={(dataUrl) =>
//                 setCroppedImage((prev) => (prev ? { ...prev, dataUrl } : prev))
//               }
//               onReset={() => setCroppedImage(originalCroppedImage)}
//             />
//           )} */}

//           <section>
//             <h2 className="mb-2 font-medium">{t.step2Title}</h2>
//             <select
//               value={sizeId}
//               onChange={(e) => setSizeId(e.target.value)}
//               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
//             >
//               {SIZE_PRESETS.map((preset) => (
//                 <option key={preset.id} value={preset.id}>
//                   {sizePresetLabels[preset.id]?.[language] ?? preset.label}
//                 </option>
//               ))}
//             </select>

//             {sizeId === "custom" && (
//               <div className="mt-2 flex gap-3">
//                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
//                   {t.widthMm}
//                   <input
//                     type="number"
//                     inputMode="decimal"
//                     min={1}
//                     value={customWidthMm}
//                     onChange={(e) => setCustomWidthMm(Number(e.target.value))}
//                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
//                   />
//                 </label>
//                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
//                   {t.heightMm}
//                   <input
//                     type="number"
//                     inputMode="decimal"
//                     min={1}
//                     value={customHeightMm}
//                     onChange={(e) => setCustomHeightMm(Number(e.target.value))}
//                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
//                   />
//                 </label>
//               </div>
//             )}
//           </section>

//           <section>
//             <h2 className="mb-2 font-medium">{t.step3Title}</h2>
//             <input
//               type="number"
//               min={1}
//               max={Math.max(maxCopies, 1)}
//               value={effectiveCopies}
//               onChange={(e) => setCopies(Number(e.target.value))}
//               inputMode="numeric"
//               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
//             />
//             <p className="mt-1 text-xs text-neutral-500">{t.maxCopiesText(maxCopies, pageSizeLabel)}</p>
//           </section>

//           <section>
//             <h2 className="mb-2 font-medium">{t.step4Title}</h2>

//             <label className="mb-3 flex flex-col text-xs text-neutral-600">
//               {t.pageSizeLabel}
//               <select
//                 value={pageSizeId}
//                 onChange={(e) => setPageSizeId(e.target.value)}
//                 className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base text-neutral-900 sm:text-sm"
//               >
//                 {PAGE_SIZE_PRESETS.map((preset) => (
//                   <option key={preset.id} value={preset.id}>
//                     {pageSizePresetLabels[preset.id]?.[language] ?? preset.label}
//                   </option>
//                 ))}
//               </select>
//             </label>

//             {pageSizeId === "custom" && (
//               <div className="mb-3 flex gap-3">
//                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
//                   {t.pageWidthMm}
//                   <input
//                     type="number"
//                     inputMode="decimal"
//                     min={1}
//                     value={customPageWidthMm}
//                     onChange={(e) => setCustomPageWidthMm(Number(e.target.value))}
//                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
//                   />
//                 </label>
//                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
//                   {t.pageHeightMm}
//                   <input
//                     type="number"
//                     inputMode="decimal"
//                     min={1}
//                     value={customPageHeightMm}
//                     onChange={(e) => setCustomPageHeightMm(Number(e.target.value))}
//                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
//                   />
//                 </label>
//               </div>
//             )}

//             <div className="flex gap-3">
//               <label className="flex flex-1 flex-col text-xs text-neutral-600">
//                 {t.pageMarginMm}
//                 <input
//                   type="number"
//                   inputMode="decimal"
//                   min={0}
//                   value={marginMm}
//                   onChange={(e) => setMarginMm(Number(e.target.value))}
//                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
//                 />
//               </label>
//               <label className="flex flex-1 flex-col text-xs text-neutral-600">
//                 {t.gapMm}
//                 <input
//                   type="number"
//                   inputMode="decimal"
//                   min={0}
//                   value={gapMm}
//                   onChange={(e) => setGapMm(Number(e.target.value))}
//                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
//                 />
//               </label>
//             </div>
//             <label className="mt-3 flex items-center gap-2 py-1 text-sm">
//               <input
//                 type="checkbox"
//                 checked={showCutGuides}
//                 onChange={(e) => setShowCutGuides(e.target.checked)}
//                 className="h-5 w-5"
//               />
//               {t.showCutGuides}
//             </label>
//             {/* <label className="mt-2 flex items-center gap-2 py-1 text-sm">
//               <input
//                 type="checkbox"
//                 checked={trimToContent}
//                 onChange={(e) => setTrimToContent(e.target.checked)}
//                 className="h-5 w-5"
//               />
//               {t.trimToggleLabel}
//             </label> */}
//             {trimToContent && (
//               <p className="mt-1 text-xs text-neutral-500">{t.trimHint}</p>
//             )}
//           </section>

//           {resolutionWarning && (
//             <p className="rounded-md bg-amber-50 p-3 text-xs text-amber-800">
//               ⚠ {resolutionWarning}
//             </p>
//           )}

//           <div className="grid grid-cols-2 gap-3">
//             <button
//               onClick={() => handleDownload("pdf")}
//               disabled={!croppedImage || isGenerating}
//               className="w-full rounded-md bg-green-600 px-4 py-3 text-base font-medium text-white hover:bg-green-700 active:bg-green-700 disabled:opacity-50"
//             >
//               {isGenerating ? t.generating : t.downloadPdf}
//             </button>
//             <button
//               onClick={() => handleDownload("jpeg")}
//               disabled={!croppedImage || isGenerating}
//               className="w-full rounded-md bg-blue-600 px-4 py-3 text-base font-medium text-white hover:bg-blue-700 active:bg-blue-700 disabled:opacity-50"
//             >
//               {isGenerating ? t.generating : t.downloadJpeg}
//             </button>
//           </div>
//           <p className="text-xs text-neutral-500">{t.formatCaption}</p>
//           <p className="text-xs text-neutral-500">
//             {t.printReminderPrefix}
//             <strong>{t.printReminderBold}</strong>
//             {t.printReminderSuffix}
//           </p>
//         </div>

//         {/* Right column: preview */}
//         <div className="flex flex-col items-center gap-2">
//           <h2 className="self-start font-medium">{t.livePreviewTitle}</h2>
//           <PreviewSheet
//             imageDataUrl={croppedImage?.dataUrl ?? null}
//             itemWidthMm={itemWidthMm}
//             itemHeightMm={itemHeightMm}
//             marginMm={marginMm}
//             gapMm={gapMm}
//             copies={effectiveCopies}
//             showCutGuides={showCutGuides}
//             trimToContent={trimToContent}
//           />
//           {!croppedImage && <p className="text-sm text-neutral-500">{t.previewPlaceholder}</p>}
//         </div>
//       </div>

//       {isCropping && rawImageSrc && (
//         <CropperModal
//           imageSrc={rawImageSrc}
//           aspectRatio={aspectRatio}
//           onCancel={() => setIsCropping(false)}
//           onConfirm={(result) => {
//             setCroppedImage(result);
//             setOriginalCroppedImage(result);
//             setIsCropping(false);
//           }}
//         />
//       )}
//     </main>
//   );
// }
// "use client";

// import { useMemo, useRef, useState } from "react";
// import CropperModal from "@/components/CropperModal";
// import PreviewSheet from "@/components/PreviewSheet";
// import LanguageToggle from "@/components/LanguageToggle";
// import {
//   SIZE_PRESETS,
//   DEFAULT_MARGIN_MM,
//   DEFAULT_GAP_MM,
//   A4_WIDTH_MM,
//   A4_HEIGHT_MM,
//   minPixelsForSize,
// } from "@/lib/sizes";
// import { calculateGridLayout } from "@/lib/layout";
// import { generatePrintSheetPdf } from "@/lib/generatePdf";
// import { generatePrintSheetImage } from "@/lib/generateImage";
// import { useLanguage } from "@/context/LanguageContext";
// import { useTranslations, sizePresetLabels } from "@/lib/translations";

// export default function Home() {
//   const { language } = useLanguage();
//   const t = useTranslations(language);

//   const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
//   const [isCropping, setIsCropping] = useState(false);

//   const [croppedImage, setCroppedImage] = useState<{
//     dataUrl: string;
//     widthPx: number;
//     heightPx: number;
//   } | null>(null);

//   const [sizeId, setSizeId] = useState(SIZE_PRESETS[0].id);
//   const [customWidthMm, setCustomWidthMm] = useState(40);
//   const [customHeightMm, setCustomHeightMm] = useState(50);

//   const [marginMm, setMarginMm] = useState(DEFAULT_MARGIN_MM);
//   const [gapMm, setGapMm] = useState(DEFAULT_GAP_MM);
//   const [copies, setCopies] = useState(1);
//   const [showCutGuides, setShowCutGuides] = useState(true);
//   const [isGenerating, setIsGenerating] = useState(false);

//   const fileInputRef = useRef<HTMLInputElement>(null);

//   const selectedPreset = SIZE_PRESETS.find((p) => p.id === sizeId)!;
//   const itemWidthMm = sizeId === "custom" ? customWidthMm : selectedPreset.widthMm;
//   const itemHeightMm = sizeId === "custom" ? customHeightMm : selectedPreset.heightMm;
//   const aspectRatio = itemWidthMm / itemHeightMm;

//   const { maxCopies } = useMemo(
//     () =>
//       calculateGridLayout({
//         pageWidthMm: A4_WIDTH_MM,
//         pageHeightMm: A4_HEIGHT_MM,
//         itemWidthMm,
//         itemHeightMm,
//         marginMm,
//         gapMm,
//         requestedCopies: 0,
//       }),
//     [itemWidthMm, itemHeightMm, marginMm, gapMm]
//   );

//   // Clamp copies whenever the max changes (e.g. user picks a bigger size).
//   const effectiveCopies = Math.min(copies, Math.max(maxCopies, 1));

//   const resolutionWarning = useMemo(() => {
//     if (!croppedImage) return null;
//     const { minWidthPx, minHeightPx } = minPixelsForSize(itemWidthMm, itemHeightMm);
//     if (croppedImage.widthPx < minWidthPx || croppedImage.heightPx < minHeightPx) {
//       return t.resolutionWarning(croppedImage.widthPx, croppedImage.heightPx, minWidthPx, minHeightPx);
//     }
//     return null;
//   }, [croppedImage, itemWidthMm, itemHeightMm, t]);

//   function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (!file.type.startsWith("image/") || file.type === "image/heic" || file.type === "image/heif") {
//       alert(t.invalidFileAlert);
//       return;
//     }

//     const reader = new FileReader();
//     reader.onload = () => {
//       setRawImageSrc(reader.result as string);
//       setCroppedImage(null);
//       setIsCropping(true);
//     };
//     reader.readAsDataURL(file);
//   }

//   function triggerBrowserDownload(blob: Blob, filename: string) {
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = filename;
//     a.click();
//     URL.revokeObjectURL(url);
//   }

//   async function handleDownload(format: "pdf" | "jpeg") {
//     if (!croppedImage) return;
//     setIsGenerating(true);
//     try {
//       if (format === "pdf") {
//         const blob = generatePrintSheetPdf({
//           imageDataUrl: croppedImage.dataUrl,
//           itemWidthMm,
//           itemHeightMm,
//           marginMm,
//           gapMm,
//           copies: effectiveCopies,
//           showCutGuides,
//         });
//         triggerBrowserDownload(blob, "print-sheet.pdf");
//       } else {
//         const blob = await generatePrintSheetImage({
//           imageDataUrl: croppedImage.dataUrl,
//           itemWidthMm,
//           itemHeightMm,
//           marginMm,
//           gapMm,
//           copies: effectiveCopies,
//           showCutGuides,
//         });
//         triggerBrowserDownload(blob, "print-sheet.jpg");
//       }
//     } finally {
//       setIsGenerating(false);
//     }
//   }

//   return (
//     <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 p-4 sm:p-10">
//       <div className="flex items-start justify-between gap-4">
//         <header>
//           <h1 className="text-2xl font-semibold">{t.appTitle}</h1>
//           <p className="mt-1 text-sm text-neutral-600">{t.appSubtitle}</p>
//         </header>
//         <LanguageToggle />
//       </div>

//       <div className="grid gap-8 sm:grid-cols-2">
//         {/* Left column: controls */}
//         <div className="flex flex-col gap-6">
//           <section>
//             <h2 className="mb-2 font-medium">{t.step1Title}</h2>
//             <input
//               ref={fileInputRef}
//               type="file"
//               accept="image/jpeg,image/png"
//               onChange={handleFileChange}
//               className="block w-full text-base file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-4 file:py-3 file:text-sm file:font-medium file:text-white active:file:bg-blue-700 sm:text-sm sm:file:py-2"
//             />
//             {croppedImage && (
//               <button
//                 onClick={() => setIsCropping(true)}
//                 className="mt-2 text-sm text-blue-600 underline"
//               >
//                 {t.recropImage}
//               </button>
//             )}
//           </section>

//           <section>
//             <h2 className="mb-2 font-medium">{t.step2Title}</h2>
//             <select
//               value={sizeId}
//               onChange={(e) => setSizeId(e.target.value)}
//               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
//             >
//               {SIZE_PRESETS.map((preset) => (
//                 <option key={preset.id} value={preset.id}>
//                   {sizePresetLabels[preset.id]?.[language] ?? preset.label}
//                 </option>
//               ))}
//             </select>

//             {sizeId === "custom" && (
//               <div className="mt-2 flex gap-3">
//                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
//                   {t.widthMm}
//                   <input
//                     type="number"
//                     inputMode="decimal"
//                     min={1}
//                     value={customWidthMm}
//                     onChange={(e) => setCustomWidthMm(Number(e.target.value))}
//                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
//                   />
//                 </label>
//                 <label className="flex flex-1 flex-col text-xs text-neutral-600">
//                   {t.heightMm}
//                   <input
//                     type="number"
//                     inputMode="decimal"
//                     min={1}
//                     value={customHeightMm}
//                     onChange={(e) => setCustomHeightMm(Number(e.target.value))}
//                     className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
//                   />
//                 </label>
//               </div>
//             )}
//           </section>

//           <section>
//             <h2 className="mb-2 font-medium">{t.step3Title}</h2>
//             <input
//               type="number"
//               min={1}
//               max={Math.max(maxCopies, 1)}
//               value={effectiveCopies}
//               onChange={(e) => setCopies(Number(e.target.value))}
//               inputMode="numeric"
//               className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
//             />
//             <p className="mt-1 text-xs text-neutral-500">{t.maxCopiesText(maxCopies)}</p>
//           </section>

//           <section>
//             <h2 className="mb-2 font-medium">{t.step4Title}</h2>
//             <div className="flex gap-3">
//               <label className="flex flex-1 flex-col text-xs text-neutral-600">
//                 {t.pageMarginMm}
//                 <input
//                   type="number"
//                   inputMode="decimal"
//                   min={0}
//                   value={marginMm}
//                   onChange={(e) => setMarginMm(Number(e.target.value))}
//                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
//                 />
//               </label>
//               <label className="flex flex-1 flex-col text-xs text-neutral-600">
//                 {t.gapMm}
//                 <input
//                   type="number"
//                   inputMode="decimal"
//                   min={0}
//                   value={gapMm}
//                   onChange={(e) => setGapMm(Number(e.target.value))}
//                   className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
//                 />
//               </label>
//             </div>
//             <label className="mt-3 flex items-center gap-2 py-1 text-sm">
//               <input
//                 type="checkbox"
//                 checked={showCutGuides}
//                 onChange={(e) => setShowCutGuides(e.target.checked)}
//                 className="h-5 w-5"
//               />
//               {t.showCutGuides}
//             </label>
//           </section>

//           {resolutionWarning && (
//             <p className="rounded-md bg-amber-50 p-3 text-xs text-amber-800">
//               ⚠ {resolutionWarning}
//             </p>
//           )}

//           <div className="grid grid-cols-2 gap-3">
//             <button
//               onClick={() => handleDownload("pdf")}
//               disabled={!croppedImage || isGenerating}
//               className="w-full rounded-md bg-green-600 px-4 py-3 text-base font-medium text-white hover:bg-green-700 active:bg-green-700 disabled:opacity-50"
//             >
//               {isGenerating ? t.generating : t.downloadPdf}
//             </button>
//             <button
//               onClick={() => handleDownload("jpeg")}
//               disabled={!croppedImage || isGenerating}
//               className="w-full rounded-md bg-blue-600 px-4 py-3 text-base font-medium text-white hover:bg-blue-700 active:bg-blue-700 disabled:opacity-50"
//             >
//               {isGenerating ? t.generating : t.downloadJpeg}
//             </button>
//           </div>
//           <p className="text-xs text-neutral-500">{t.formatCaption}</p>
//           <p className="text-xs text-neutral-500">
//             {t.printReminderPrefix}
//             <strong>{t.printReminderBold}</strong>
//             {t.printReminderSuffix}
//           </p>
//         </div>

//         {/* Right column: preview */}
//         <div className="flex flex-col items-center gap-2">
//           <h2 className="self-start font-medium">{t.livePreviewTitle}</h2>
//           <PreviewSheet
//             imageDataUrl={croppedImage?.dataUrl ?? null}
//             itemWidthMm={itemWidthMm}
//             itemHeightMm={itemHeightMm}
//             marginMm={marginMm}
//             gapMm={gapMm}
//             copies={effectiveCopies}
//             showCutGuides={showCutGuides}
//           />
//           {!croppedImage && <p className="text-sm text-neutral-500">{t.previewPlaceholder}</p>}
//         </div>
//       </div>

//       {isCropping && rawImageSrc && (
//         <CropperModal
//           imageSrc={rawImageSrc}
//           aspectRatio={aspectRatio}
//           onCancel={() => setIsCropping(false)}
//           onConfirm={(result) => {
//             setCroppedImage(result);
//             setIsCropping(false);
//           }}
//         />
//       )}
//     </main>
//   );
// }
"use client";

import { useMemo, useRef, useState } from "react";
import CropperModal from "@/components/CropperModal";
import PreviewSheet from "@/components/PreviewSheet";
import LanguageToggle from "@/components/LanguageToggle";
import {
  SIZE_PRESETS,
  DEFAULT_MARGIN_MM,
  DEFAULT_GAP_MM,
  PAGE_SIZE_PRESETS,
  minPixelsForSize,
} from "@/lib/sizes";
import { calculateGridLayout } from "@/lib/layout";
import { generatePrintSheetPdf } from "@/lib/generatePdf";
import { generatePrintSheetImage } from "@/lib/generateImage";
import { useLanguage } from "@/context/LanguageContext";
import { useTranslations, sizePresetLabels, pageSizePresetLabels } from "@/lib/translations";

export default function Home() {
  const { language } = useLanguage();
  const t = useTranslations(language);

  const [rawImageSrc, setRawImageSrc] = useState<string | null>(null);
  const [isCropping, setIsCropping] = useState(false);

  const [croppedImage, setCroppedImage] = useState<{
    dataUrl: string;
    widthPx: number;
    heightPx: number;
  } | null>(null);

  // Kept separate from croppedImage: this is always the untouched crop, so
  // switching background colors repeatedly re-segments the ORIGINAL photo
  // each time rather than compounding onto an already-recolored version.
  const [originalCroppedImage, setOriginalCroppedImage] = useState<{
    dataUrl: string;
    widthPx: number;
    heightPx: number;
  } | null>(null);

  const [sizeId, setSizeId] = useState(SIZE_PRESETS[0].id);
  const [customWidthMm, setCustomWidthMm] = useState(40);
  const [customHeightMm, setCustomHeightMm] = useState(50);

  const [marginMm, setMarginMm] = useState(DEFAULT_MARGIN_MM);
  const [gapMm, setGapMm] = useState(DEFAULT_GAP_MM);
  const [copies, setCopies] = useState(1);
  const [showCutGuides, setShowCutGuides] = useState(true);
  const [trimToContent, setTrimToContent] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);

  const [pageSizeId, setPageSizeId] = useState(PAGE_SIZE_PRESETS[0].id); // defaults to A4
  const [customPageWidthMm, setCustomPageWidthMm] = useState(210);
  const [customPageHeightMm, setCustomPageHeightMm] = useState(297);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedPreset = SIZE_PRESETS.find((p) => p.id === sizeId)!;
  const itemWidthMm = sizeId === "custom" ? customWidthMm : selectedPreset.widthMm;
  const itemHeightMm = sizeId === "custom" ? customHeightMm : selectedPreset.heightMm;
  const aspectRatio = itemWidthMm / itemHeightMm;

  const selectedPageSizePreset = PAGE_SIZE_PRESETS.find((p) => p.id === pageSizeId)!;
  const sheetWidthMm = pageSizeId === "custom" ? customPageWidthMm : selectedPageSizePreset.widthMm;
  const sheetHeightMm = pageSizeId === "custom" ? customPageHeightMm : selectedPageSizePreset.heightMm;
  const pageSizeLabel = pageSizePresetLabels[pageSizeId]?.[language] ?? selectedPageSizePreset.label;

  const { maxCopies } = useMemo(
    () =>
      calculateGridLayout({
        pageWidthMm: sheetWidthMm,
        pageHeightMm: sheetHeightMm,
        itemWidthMm,
        itemHeightMm,
        marginMm,
        gapMm,
        requestedCopies: 0,
      }),
    [sheetWidthMm, sheetHeightMm, itemWidthMm, itemHeightMm, marginMm, gapMm]
  );

  // Clamp copies whenever the max changes (e.g. user picks a bigger size).
  const effectiveCopies = Math.min(copies, Math.max(maxCopies, 1));

  const resolutionWarning = useMemo(() => {
    if (!croppedImage) return null;
    const { minWidthPx, minHeightPx } = minPixelsForSize(itemWidthMm, itemHeightMm);
    if (croppedImage.widthPx < minWidthPx || croppedImage.heightPx < minHeightPx) {
      return t.resolutionWarning(croppedImage.widthPx, croppedImage.heightPx, minWidthPx, minHeightPx);
    }
    return null;
  }, [croppedImage, itemWidthMm, itemHeightMm, t]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/") || file.type === "image/heic" || file.type === "image/heif") {
      alert(t.invalidFileAlert);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setRawImageSrc(reader.result as string);
      setCroppedImage(null);
      setIsCropping(true);
    };
    reader.readAsDataURL(file);
  }

  function triggerBrowserDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function handleDownload(format: "pdf" | "jpeg") {
    if (!croppedImage) return;
    setIsGenerating(true);
    try {
      if (format === "pdf") {
        const blob = generatePrintSheetPdf({
          imageDataUrl: croppedImage.dataUrl,
          itemWidthMm,
          itemHeightMm,
          marginMm,
          gapMm,
          copies: effectiveCopies,
          showCutGuides,
          trimToContent,
          sheetWidthMm,
          sheetHeightMm,
        });
        triggerBrowserDownload(blob, "print-sheet.pdf");
      } else {
        const blob = await generatePrintSheetImage({
          imageDataUrl: croppedImage.dataUrl,
          itemWidthMm,
          itemHeightMm,
          marginMm,
          gapMm,
          copies: effectiveCopies,
          showCutGuides,
          trimToContent,
          sheetWidthMm,
          sheetHeightMm,
        });
        triggerBrowserDownload(blob, "print-sheet.jpg");
      }
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 p-4 sm:p-10">
      <div className="flex items-start justify-between gap-4">
        <header>
          <h1 className="text-2xl font-semibold">{t.appTitle}</h1>
          <p className="mt-1 text-sm text-neutral-600">{t.appSubtitle}</p>
        </header>
        <LanguageToggle />
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        {/* Left column: controls */}
        <div className="flex flex-col gap-6">
          <section>
            <h2 className="mb-2 font-medium">{t.step1Title}</h2>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png"
              onChange={handleFileChange}
              className="block w-full text-base file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-4 file:py-3 file:text-sm file:font-medium file:text-white active:file:bg-blue-700 sm:text-sm sm:file:py-2"
            />
            {croppedImage && (
              <button
                onClick={() => setIsCropping(true)}
                className="mt-2 text-sm text-blue-600 underline"
              >
                {t.recropImage}
              </button>
            )}
          </section>


          <section>
            <h2 className="mb-2 font-medium">{t.step2Title}</h2>
            <select
              value={sizeId}
              onChange={(e) => setSizeId(e.target.value)}
              className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
            >
              {SIZE_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {sizePresetLabels[preset.id]?.[language] ?? preset.label}
                </option>
              ))}
            </select>

            {sizeId === "custom" && (
              <div className="mt-2 flex gap-3">
                <label className="flex flex-1 flex-col text-xs text-neutral-600">
                  {t.widthMm}
                  <input
                    type="number"
                    inputMode="decimal"
                    min={1}
                    value={customWidthMm}
                    onChange={(e) => setCustomWidthMm(Number(e.target.value))}
                    className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
                  />
                </label>
                <label className="flex flex-1 flex-col text-xs text-neutral-600">
                  {t.heightMm}
                  <input
                    type="number"
                    inputMode="decimal"
                    min={1}
                    value={customHeightMm}
                    onChange={(e) => setCustomHeightMm(Number(e.target.value))}
                    className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
                  />
                </label>
              </div>
            )}
          </section>

          <section>
            <h2 className="mb-2 font-medium">{t.step3Title}</h2>
            <input
              type="number"
              min={1}
              max={Math.max(maxCopies, 1)}
              value={effectiveCopies}
              onChange={(e) => setCopies(Number(e.target.value))}
              inputMode="numeric"
              className="w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base sm:text-sm"
            />
            <p className="mt-1 text-xs text-neutral-500">{t.maxCopiesText(maxCopies, pageSizeLabel)}</p>
          </section>

          <section>
            <h2 className="mb-2 font-medium">{t.step4Title}</h2>

            <label className="mb-3 flex flex-col text-xs text-neutral-600">
              {t.pageSizeLabel}
              <select
                value={pageSizeId}
                onChange={(e) => setPageSizeId(e.target.value)}
                className="mt-1 w-full rounded-md border border-neutral-300 px-3 py-2.5 text-base text-neutral-900 sm:text-sm"
              >
                {PAGE_SIZE_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {pageSizePresetLabels[preset.id]?.[language] ?? preset.label}
                  </option>
                ))}
              </select>
            </label>

            {pageSizeId === "custom" && (
              <div className="mb-3 flex gap-3">
                <label className="flex flex-1 flex-col text-xs text-neutral-600">
                  {t.pageWidthMm}
                  <input
                    type="number"
                    inputMode="decimal"
                    min={1}
                    value={customPageWidthMm}
                    onChange={(e) => setCustomPageWidthMm(Number(e.target.value))}
                    className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
                  />
                </label>
                <label className="flex flex-1 flex-col text-xs text-neutral-600">
                  {t.pageHeightMm}
                  <input
                    type="number"
                    inputMode="decimal"
                    min={1}
                    value={customPageHeightMm}
                    onChange={(e) => setCustomPageHeightMm(Number(e.target.value))}
                    className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
                  />
                </label>
              </div>
            )}

            <div className="flex gap-3">
              <label className="flex flex-1 flex-col text-xs text-neutral-600">
                {t.pageMarginMm}
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={marginMm}
                  onChange={(e) => setMarginMm(Number(e.target.value))}
                  className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
                />
              </label>
              <label className="flex flex-1 flex-col text-xs text-neutral-600">
                {t.gapMm}
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={gapMm}
                  onChange={(e) => setGapMm(Number(e.target.value))}
                  className="rounded-md border border-neutral-300 px-2 py-2 text-base sm:text-sm"
                />
              </label>
            </div>
            <label className="mt-3 flex items-center gap-2 py-1 text-sm">
              <input
                type="checkbox"
                checked={showCutGuides}
                onChange={(e) => setShowCutGuides(e.target.checked)}
                className="h-5 w-5"
              />
              {t.showCutGuides}
            </label>
            {/* <label className="mt-2 flex items-center gap-2 py-1 text-sm">
              <input
                type="checkbox"
                checked={trimToContent}
                onChange={(e) => setTrimToContent(e.target.checked)}
                className="h-5 w-5"
              />
              {t.trimToggleLabel}
            </label> */}
            {trimToContent && (
              <p className="mt-1 text-xs text-neutral-500">{t.trimHint}</p>
            )}
          </section>

          {resolutionWarning && (
            <p className="rounded-md bg-amber-50 p-3 text-xs text-amber-800">
              ⚠ {resolutionWarning}
            </p>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleDownload("pdf")}
              disabled={!croppedImage || isGenerating}
              className="w-full rounded-md bg-green-600 px-4 py-3 text-base font-medium text-white hover:bg-green-700 active:bg-green-700 disabled:opacity-50"
            >
              {isGenerating ? t.generating : t.downloadPdf}
            </button>
            <button
              onClick={() => handleDownload("jpeg")}
              disabled={!croppedImage || isGenerating}
              className="w-full rounded-md bg-blue-600 px-4 py-3 text-base font-medium text-white hover:bg-blue-700 active:bg-blue-700 disabled:opacity-50"
            >
              {isGenerating ? t.generating : t.downloadJpeg}
            </button>
          </div>
          <p className="text-xs text-neutral-500">{t.formatCaption}</p>
          <p className="text-xs text-neutral-500">
            {t.printReminderPrefix}
            <strong>{t.printReminderBold}</strong>
            {t.printReminderSuffix}
          </p>
        </div>

        {/* Right column: preview */}
        <div className="flex flex-col items-center gap-2">
          <h2 className="self-start font-medium">{t.livePreviewTitle(pageSizeLabel)}</h2>
          <PreviewSheet
            imageDataUrl={croppedImage?.dataUrl ?? null}
            itemWidthMm={itemWidthMm}
            itemHeightMm={itemHeightMm}
            marginMm={marginMm}
            gapMm={gapMm}
            copies={effectiveCopies}
            showCutGuides={showCutGuides}
            trimToContent={trimToContent}
            sheetWidthMm={sheetWidthMm}
            sheetHeightMm={sheetHeightMm}
          />
          {!croppedImage && <p className="text-sm text-neutral-500">{t.previewPlaceholder}</p>}
        </div>
      </div>

      {isCropping && rawImageSrc && (
        <CropperModal
          imageSrc={rawImageSrc}
          aspectRatio={aspectRatio}
          onCancel={() => setIsCropping(false)}
          onConfirm={(result) => {
            setCroppedImage(result);
            setOriginalCroppedImage(result);
            setIsCropping(false);
          }}
        />
      )}
    </main>
  );
}