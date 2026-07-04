import jsPDF from "jspdf";
import { A4_WIDTH_MM, A4_HEIGHT_MM } from "./sizes";
import { calculateGridLayout } from "./layout";

export function generatePrintSheetPdf(params: {
  imageDataUrl: string; // cropped image as a data URL (JPEG or PNG)
  itemWidthMm: number;
  itemHeightMm: number;
  marginMm: number;
  gapMm: number;
  copies: number;
  showCutGuides: boolean;
}): Blob {
  const { imageDataUrl, itemWidthMm, itemHeightMm, marginMm, gapMm, copies, showCutGuides } = params;

  const { positions } = calculateGridLayout({
    pageWidthMm: A4_WIDTH_MM,
    pageHeightMm: A4_HEIGHT_MM,
    itemWidthMm,
    itemHeightMm,
    marginMm,
    gapMm,
    requestedCopies: copies,
  });

  // unit: "mm" is the key choice here — every coordinate we hand to jsPDF
  // below is in real millimeters, matching our layout calculator exactly,
  // so there is no pixel<->physical conversion anywhere in this function.
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const format = imageDataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";

  for (const pos of positions) {
    doc.addImage(imageDataUrl, format, pos.x, pos.y, itemWidthMm, itemHeightMm);

    if (showCutGuides) {
      doc.setDrawColor(180, 180, 180);
      doc.setLineWidth(0.1);
      doc.setLineDashPattern([1, 1], 0);
      doc.rect(pos.x, pos.y, itemWidthMm, itemHeightMm);
    }
  }

  return doc.output("blob");
}
