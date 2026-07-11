import { TARGET_DPI, MM_PER_INCH } from "./sizes";
import { calculateGridLayout, calculateTightGridLayout } from "./layout";

// Same 300 DPI target used for the low-resolution warning check, now used
// to decide how many actual pixels the exported JPEG canvas should have.
const PX_PER_MM = TARGET_DPI / MM_PER_INCH;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export async function generatePrintSheetImage(params: {
  imageDataUrl: string;
  itemWidthMm: number;
  itemHeightMm: number;
  pageWidthMm: number; // the chosen PAGE size (4x6 / A4 / A3 / custom) — independent of item size
  pageHeightMm: number;
  marginMm: number;
  gapMm: number;
  copies: number;
  showCutGuides: boolean;
  trimToContent: boolean; // true = shrink canvas to just fit the copies, no blank paper space
}): Promise<Blob> {
  const {
    imageDataUrl,
    itemWidthMm,
    itemHeightMm,
    pageWidthMm,
    pageHeightMm,
    marginMm,
    gapMm,
    copies,
    showCutGuides,
    trimToContent,
  } = params;

  let positions;
  let finalPageWidthMm: number;
  let finalPageHeightMm: number;

  if (trimToContent) {
    const tight = calculateTightGridLayout({
      referenceWidthMm: pageWidthMm,
      itemWidthMm,
      itemHeightMm,
      marginMm,
      gapMm,
      requestedCopies: copies,
    });
    positions = tight.positions;
    finalPageWidthMm = tight.pageWidthMm;
    finalPageHeightMm = tight.pageHeightMm;
  } else {
    const full = calculateGridLayout({
      pageWidthMm,
      pageHeightMm,
      itemWidthMm,
      itemHeightMm,
      marginMm,
      gapMm,
      requestedCopies: copies,
    });
    positions = full.positions;
    finalPageWidthMm = pageWidthMm;
    finalPageHeightMm = pageHeightMm;
  }

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(finalPageWidthMm * PX_PER_MM);
  canvas.height = Math.round(finalPageHeightMm * PX_PER_MM);

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  // JPEG has no transparency channel, so paint a white page background
  // first — otherwise any gaps between photos would render as black.
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const image = await loadImage(imageDataUrl);

  const itemWidthPx = itemWidthMm * PX_PER_MM;
  const itemHeightPx = itemHeightMm * PX_PER_MM;

  for (const pos of positions) {
    const x = pos.x * PX_PER_MM;
    const y = pos.y * PX_PER_MM;

    ctx.drawImage(image, x, y, itemWidthPx, itemHeightPx);

    if (showCutGuides) {
      ctx.save();
      ctx.strokeStyle = "#b3b3b3";
      ctx.lineWidth = Math.max(1, PX_PER_MM * 0.1);
      ctx.setLineDash([PX_PER_MM, PX_PER_MM]);
      ctx.strokeRect(x, y, itemWidthPx, itemHeightPx);
      ctx.restore();
    }
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Failed to generate JPEG"));
      },
      "image/jpeg",
      0.95
    );
  });
}