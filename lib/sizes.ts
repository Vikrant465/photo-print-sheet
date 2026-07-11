// // All physical sizes are in millimeters (mm) — this is the single source of
// // truth for both the cropper's aspect ratio and the PDF layout math.

// export type SizePreset = {
//   id: string;
//   label: string;
//   widthMm: number;
//   heightMm: number;
// };

// export const A4_WIDTH_MM = 210;
// export const A4_HEIGHT_MM = 297;

// // Target print resolution. 300 DPI is the standard "photo quality" print
// // resolution — below this, prints look visibly soft/blurry.
// export const TARGET_DPI = 300;
// export const MM_PER_INCH = 25.4;

// export const SIZE_PRESETS: SizePreset[] = [
//   { id: "standard-photo", label: "Standard-Photo (30 × 40 mm)", widthMm: 30, heightMm: 40 },
//   { id: "indian-passport-35x45", label: "Indian-Passport (35 × 45 mm)", widthMm: 35, heightMm: 45 },
//   { id: "stamp-25x25", label: "Stamp size (25 × 25 mm)", widthMm: 25, heightMm: 25 },
//   { id: "photo-4x6", label: "Photo 4 × 6 in", widthMm: 101.6, heightMm: 152.4 },
//   { id: "photo-5x7", label: "Photo 5 × 7 in", widthMm: 127, heightMm: 177.8 },
//   { id: "custom", label: "Custom size", widthMm: 0, heightMm: 0 },
// ];

// export const DEFAULT_MARGIN_MM = 5; // outer page margin
// export const DEFAULT_GAP_MM = 3; // gap between adjacent photos

// // Minimum pixel dimensions an uploaded/cropped image needs to hit 300 DPI
// // at a given physical size. Used to warn the user about low-res uploads.
// export function minPixelsForSize(widthMm: number, heightMm: number) {
//   return {
//     minWidthPx: Math.round((widthMm / MM_PER_INCH) * TARGET_DPI),
//     minHeightPx: Math.round((heightMm / MM_PER_INCH) * TARGET_DPI),
//   };
// }

// All physical sizes are in millimeters (mm) — this is the single source of
// truth for both the cropper's aspect ratio and the PDF layout math.

export type SizePreset = {
  id: string;
  label: string;
  widthMm: number;
  heightMm: number;
};

export const A4_WIDTH_MM = 210;
export const A4_HEIGHT_MM = 297;

// Sheet/page sizes the print grid can be laid out on. "custom" defers to
// user-entered width/height, same pattern as SIZE_PRESETS below.
export type PageSizePreset = {
  id: string;
  label: string;
  widthMm: number;
  heightMm: number;
};

export const PAGE_SIZE_PRESETS: PageSizePreset[] = [
  { id: "a4", label: "A4 (210 × 297 mm)", widthMm: A4_WIDTH_MM, heightMm: A4_HEIGHT_MM },
  { id: "4 * 6 page", label: "4 * 6in (101.6 × 152.4 mm)", widthMm: 101.6, heightMm: 152.4 },
  { id: "a3", label: "A3 (297 × 420 mm)", widthMm: 297, heightMm: 420 },
  { id: "custom", label: "Custom page size", widthMm: 0, heightMm: 0 },
];

// Target print resolution. 300 DPI is the standard "photo quality" print
// resolution — below this, prints look visibly soft/blurry.
export const TARGET_DPI = 300;
export const MM_PER_INCH = 25.4;

export const SIZE_PRESETS: SizePreset[] = [
  { id: "standard-photo", label: "Standard-Photo (30 × 40 mm)", widthMm: 30, heightMm: 40 },
  { id: "indian-passport-35x45", label: "Indian-Passport (35 × 45 mm)", widthMm: 35, heightMm: 45 },
  { id: "stamp-25x25", label: "Stamp size (25 × 25 mm)", widthMm: 25, heightMm: 25 },
  { id: "photo-4x6", label: "Photo 4 × 6 in", widthMm: 101.6, heightMm: 152.4 },
  { id: "photo-5x7", label: "Photo 5 × 7 in", widthMm: 127, heightMm: 177.8 },
  { id: "custom", label: "Custom size", widthMm: 0, heightMm: 0 },
];

export const DEFAULT_MARGIN_MM = 5; // outer page margin
export const DEFAULT_GAP_MM = 3; // gap between adjacent photos

// Minimum pixel dimensions an uploaded/cropped image needs to hit 300 DPI
// at a given physical size. Used to warn the user about low-res uploads.
export function minPixelsForSize(widthMm: number, heightMm: number) {
  return {
    minWidthPx: Math.round((widthMm / MM_PER_INCH) * TARGET_DPI),
    minHeightPx: Math.round((heightMm / MM_PER_INCH) * TARGET_DPI),
  };
}