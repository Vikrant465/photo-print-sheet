// import { Language } from "@/context/LanguageContext";

// export const translations = {
//   en: {
//     appTitle: "Photo Print Sheet",
//     appSubtitle:
//       "Upload a photo, pick a size, choose how many copies, and download an A4-ready PDF — no Word, no manual alignment.",

//     step1Title: "1. Upload a photo",
//     recropImage: "Re-crop image",

//     step2Title: "2. Choose size",
//     widthMm: "Width (mm)",
//     heightMm: "Height (mm)",

//     step3Title: "3. Number of copies",
//     maxCopiesText: (max: number) =>
//       `Max that fits on one A4 sheet at this size/margin/gap: ${max}`,

//     step4Title: "4. Layout options",
//     pageMarginMm: "Page margin (mm)",
//     gapMm: "Gap between photos (mm)",
//     showCutGuides: "Show cutting guide lines",

//     resolutionWarning: (w: number, h: number, minW: number, minH: number) =>
//       `Cropped image is ${w}×${h}px, below the recommended ${minW}×${minH}px for a sharp 300 DPI print at this size.`,

//     downloadPdf: "Download PDF",
//     downloadJpeg: "Download JPEG",
//     generating: "Generating…",
//     formatCaption:
//       "PDF is best for accurate print scaling. JPEG is handy for sharing or printing via a phone gallery/photo app.",

//     printReminderPrefix: "When printing the PDF, set your printer to ",
//     printReminderBold: "100% scale / Actual size",
//     printReminderSuffix: ' — not "Fit to page" — or the physical dimensions won\'t be accurate.',

//     livePreviewTitle: "Live preview (A4)",
//     previewPlaceholder: "Upload and crop a photo to see the preview.",

//     invalidFileAlert:
//       "Please upload a JPEG or PNG image. HEIC/HEIF files aren't supported in-browser — please convert to JPEG first.",

//     cropZoomLabel: "Zoom",
//     cropCancel: "Cancel",
//     cropConfirm: "Confirm crop",
//     cropProcessing: "Processing…",
//   },
//   hi: {
//     appTitle: "फोटो प्रिंट शीट",
//     appSubtitle:
//       "फोटो अपलोड करें, साइज़ चुनें, कॉपी की संख्या तय करें, और A4 प्रिंट के लिए तैयार PDF डाउनलोड करें — न वर्ड, न मैनुअल अलाइनमेंट।",

//     step1Title: "1. फोटो अपलोड करें",
//     recropImage: "फिर से क्रॉप करें",

//     step2Title: "2. साइज़ चुनें",
//     widthMm: "चौड़ाई (मिमी)",
//     heightMm: "ऊँचाई (मिमी)",

//     step3Title: "3. कॉपी की संख्या",
//     maxCopiesText: (max: number) =>
//       `इस साइज़/मार्जिन/गैप पर एक A4 शीट में अधिकतम फिट होंगी: ${max}`,

//     step4Title: "4. लेआउट विकल्प",
//     pageMarginMm: "पेज मार्जिन (मिमी)",
//     gapMm: "फोटो के बीच गैप (मिमी)",
//     showCutGuides: "कटिंग गाइड लाइनें दिखाएं",

//     resolutionWarning: (w: number, h: number, minW: number, minH: number) =>
//       `क्रॉप की गई फोटो ${w}×${h}px है, जो इस साइज़ पर शार्प 300 DPI प्रिंट के लिए अनुशंसित ${minW}×${minH}px से कम है।`,

//     downloadPdf: "PDF डाउनलोड करें",
//     downloadJpeg: "JPEG डाउनलोड करें",
//     generating: "बना रहे हैं…",
//     formatCaption:
//       "सटीक प्रिंट स्केलिंग के लिए PDF सबसे बेहतर है। शेयर करने या फोन गैलरी/फोटो ऐप से प्रिंट करने के लिए JPEG सुविधाजनक है।",

//     printReminderPrefix: "PDF प्रिंट करते समय अपने प्रिंटर को ",
//     printReminderBold: "100% स्केल / एक्चुअल साइज़",
//     printReminderSuffix: ' पर सेट करें — "Fit to page" नहीं — अन्यथा असली आकार सही नहीं होगा।',

//     livePreviewTitle: "लाइव प्रीव्यू (A4)",
//     previewPlaceholder: "प्रीव्यू देखने के लिए फोटो अपलोड और क्रॉप करें।",

//     invalidFileAlert:
//       "कृपया JPEG या PNG इमेज अपलोड करें। HEIC/HEIF फ़ाइलें ब्राउज़र में समर्थित नहीं हैं — कृपया पहले JPEG में बदलें।",

//     cropZoomLabel: "ज़ूम",
//     cropCancel: "रद्द करें",
//     cropConfirm: "क्रॉप की पुष्टि करें",
//     cropProcessing: "प्रोसेस हो रहा है…",
//   },
// };

// export function useTranslations(language: Language) {
//   return translations[language];
// }

// // Photo size preset labels need their own map since they live in lib/sizes.ts
// // as a single fixed string today — this keeps that file untouched and just
// // swaps the label shown in the dropdown based on the active language.
// export const sizePresetLabels: Record<string, { en: string; hi: string }> = {
//   "standard-photo": { en: "Standard-Photo (30 × 40 mm)", hi: "स्टैंडर्ड-फ़ोटो (30 × 40 मिमी)" },
//   "indian-passport-35x45": { en: "Indian-Passport (35 × 45 mm)", hi: "भारतीय पासपोर्ट (35 × 45 मिमी)" },
//   "stamp-25x25": { en: "Stamp size (25 × 25 mm)", hi: "स्टाम्प साइज़ (25 × 25 मिमी)" },
//   "photo-4x6": { en: "Photo 4 × 6 in", hi: "फोटो 4 × 6 इंच" },
//   "photo-5x7": { en: "Photo 5 × 7 in", hi: "फोटो 5 × 7 इंच" },
//   custom: { en: "Custom size", hi: "कस्टम साइज़" },
// };
import { Language } from "@/context/LanguageContext";

export const translations = {
  en: {
    appTitle: "Photo Print Sheet",
    appSubtitle:
      "Upload a photo, pick a size, choose how many copies, and download an A4-ready PDF — no Word, no manual alignment.",

    step1Title: "1. Upload a photo",
    recropImage: "Re-crop image",

    step2Title: "2. Choose size",
    widthMm: "Width (mm)",
    heightMm: "Height (mm)",

    step3Title: "3. Number of copies",
    maxCopiesText: (max: number) =>
      `Max that fits on one A4 sheet at this size/margin/gap: ${max}`,

    step4Title: "4. Layout options",
    pageMarginMm: "Page margin (mm)",
    gapMm: "Gap between photos (mm)",
    showCutGuides: "Show cutting guide lines",
    trimToggleLabel: "Minimize page size (save paper)",
    trimHint:
      "Shrinks the PDF/JPEG to just fit your copies — no blank space. To actually save paper when printing, set your printer's paper size to \"Custom\" matching this size, and feed paper cut to that size (or pre-cut photo paper).",

    resolutionWarning: (w: number, h: number, minW: number, minH: number) =>
      `Cropped image is ${w}×${h}px, below the recommended ${minW}×${minH}px for a sharp 300 DPI print at this size.`,

    downloadPdf: "Download PDF",
    downloadJpeg: "Download JPEG",
    generating: "Generating…",
    formatCaption:
      "PDF is best for accurate print scaling. JPEG is handy for sharing or printing via a phone gallery/photo app.",

    printReminderPrefix: "When printing the PDF, set your printer to ",
    printReminderBold: "100% scale / Actual size",
    printReminderSuffix: ' — not "Fit to page" — or the physical dimensions won\'t be accurate.',

    livePreviewTitle: "Live preview (A4)",
    previewPlaceholder: "Upload and crop a photo to see the preview.",

    invalidFileAlert:
      "Please upload a JPEG or PNG image. HEIC/HEIF files aren't supported in-browser — please convert to JPEG first.",

    cropZoomLabel: "Zoom",
    cropCancel: "Cancel",
    cropConfirm: "Confirm crop",
    cropProcessing: "Processing…",

    bgSectionTitle: "Change background color (optional)",
    bgWhite: "White",
    bgOffWhite: "Off-white",
    bgBlue: "Blue",
    bgSkyBlue: "Sky blue",
    bgBlack: "Black",
    bgOriginal: "Original background",
    bgProcessing: "Detecting the person and replacing the background — this can take a few seconds, especially the first time.",
    bgRemovalError: "Couldn't detect a person clearly in this photo. Try a photo with better lighting and a plain background, or keep the original background.",
    bgHint: "Works best with a clear, well-lit, front-facing photo. Edges around hair may not be perfect — check the preview before printing.",
  },
  hi: {
    appTitle: "फोटो प्रिंट शीट",
    appSubtitle:
      "फोटो अपलोड करें, साइज़ चुनें, कॉपी की संख्या तय करें, और A4 प्रिंट के लिए तैयार PDF डाउनलोड करें — न वर्ड, न मैनुअल अलाइनमेंट।",

    step1Title: "1. फोटो अपलोड करें",
    recropImage: "फिर से क्रॉप करें",

    step2Title: "2. साइज़ चुनें",
    widthMm: "चौड़ाई (मिमी)",
    heightMm: "ऊँचाई (मिमी)",

    step3Title: "3. कॉपी की संख्या",
    maxCopiesText: (max: number) =>
      `इस साइज़/मार्जिन/गैप पर एक A4 शीट में अधिकतम फिट होंगी: ${max}`,

    step4Title: "4. लेआउट विकल्प",
    pageMarginMm: "पेज मार्जिन (मिमी)",
    gapMm: "फोटो के बीच गैप (मिमी)",
    showCutGuides: "कटिंग गाइड लाइनें दिखाएं",
    trimToggleLabel: "पेज साइज़ छोटा रखें (कागज़ बचाएं)",
    trimHint:
      "PDF/JPEG को सिर्फ आपकी कॉपी जितना छोटा कर देता है — कोई खाली जगह नहीं। प्रिंट करते समय वास्तव में कागज़ बचाने के लिए, प्रिंटर की पेपर साइज़ को \"Custom\" पर इस साइज़ जितना सेट करें, और उसी साइज़ में कटा हुआ (या पहले से कटा फोटो पेपर) कागज़ लगाएं।",

    resolutionWarning: (w: number, h: number, minW: number, minH: number) =>
      `क्रॉप की गई फोटो ${w}×${h}px है, जो इस साइज़ पर शार्प 300 DPI प्रिंट के लिए अनुशंसित ${minW}×${minH}px से कम है।`,

    downloadPdf: "PDF डाउनलोड करें",
    downloadJpeg: "JPEG डाउनलोड करें",
    generating: "बना रहे हैं…",
    formatCaption:
      "सटीक प्रिंट स्केलिंग के लिए PDF सबसे बेहतर है। शेयर करने या फोन गैलरी/फोटो ऐप से प्रिंट करने के लिए JPEG सुविधाजनक है।",

    printReminderPrefix: "PDF प्रिंट करते समय अपने प्रिंटर को ",
    printReminderBold: "100% स्केल / एक्चुअल साइज़",
    printReminderSuffix: ' पर सेट करें — "Fit to page" नहीं — अन्यथा असली आकार सही नहीं होगा।',

    livePreviewTitle: "लाइव प्रीव्यू (A4)",
    previewPlaceholder: "प्रीव्यू देखने के लिए फोटो अपलोड और क्रॉप करें।",

    invalidFileAlert:
      "कृपया JPEG या PNG इमेज अपलोड करें। HEIC/HEIF फ़ाइलें ब्राउज़र में समर्थित नहीं हैं — कृपया पहले JPEG में बदलें।",

    cropZoomLabel: "ज़ूम",
    cropCancel: "रद्द करें",
    cropConfirm: "क्रॉप की पुष्टि करें",
    cropProcessing: "प्रोसेस हो रहा है…",

    bgSectionTitle: "बैकग्राउंड रंग बदलें (वैकल्पिक)",
    bgWhite: "सफेद",
    bgOffWhite: "ऑफ-व्हाइट",
    bgBlue: "नीला",
    bgSkyBlue: "आसमानी नीला",
    bgBlack: "काला",
    bgOriginal: "मूल बैकग्राउंड",
    bgProcessing: "व्यक्ति को पहचान कर बैकग्राउंड बदला जा रहा है — इसमें कुछ सेकंड लग सकते हैं, खासकर पहली बार।",
    bgRemovalError: "इस फोटो में व्यक्ति को साफ़ तौर पर पहचाना नहीं जा सका। बेहतर रोशनी और सादे बैकग्राउंड वाली फोटो आज़माएं, या मूल बैकग्राउंड ही रखें।",
    bgHint: "यह साफ़, अच्छी रोशनी वाली, सामने से ली गई फोटो पर सबसे बेहतर काम करता है। बालों के किनारे पूरी तरह सटीक न हों — प्रिंट से पहले प्रीव्यू ज़रूर देखें।",
  },
};

export function useTranslations(language: Language) {
  return translations[language];
}

// Photo size preset labels need their own map since they live in lib/sizes.ts
// as a single fixed string today — this keeps that file untouched and just
// swaps the label shown in the dropdown based on the active language.
export const sizePresetLabels: Record<string, { en: string; hi: string }> = {
  "standard-photo": { en: "Standard-Photo (30 × 40 mm)", hi: "स्टैंडर्ड फोटो (30 × 40 मिमी)" },
  "indian-passport-35x45": { en: "Indian-Passport (35 × 45 mm)", hi: "इंडियन पासपोर्ट (35 × 45 मिमी)" },
  "stamp-25x25": { en: "Stamp size (25 × 25 mm)", hi: "स्टाम्प साइज़ (25 × 25 मिमी)" },
  "photo-4x6": { en: "Photo 4 × 6 in", hi: "फोटो 4 × 6 इंच" },
  "photo-5x7": { en: "Photo 5 × 7 in", hi: "फोटो 5 × 7 इंच" },
  custom: { en: "Custom size", hi: "कस्टम साइज़" },
};