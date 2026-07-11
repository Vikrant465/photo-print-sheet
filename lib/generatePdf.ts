// import jsPDF from "jspdf";
// import { calculateGridLayout, calculateTightGridLayout } from "./layout";

// export function generatePrintSheetPdf(params: {
//   imageDataUrl: string; // cropped image as a data URL (JPEG or PNG)
//   itemWidthMm: number;
//   itemHeightMm: number;
//   marginMm: number;
//   gapMm: number;
//   copies: number;
//   showCutGuides: boolean;
//   trimToContent: boolean; // true = shrink page to just fit the copies, no blank page space
//   sheetWidthMm: number; // selected page size (A4/Letter/A3/custom)
//   sheetHeightMm: number;
// }): Blob {
//   const {
//     imageDataUrl,
//     itemWidthMm,
//     itemHeightMm,
//     marginMm,
//     gapMm,
//     copies,
//     showCutGuides,
//     trimToContent,
//     sheetWidthMm,
//     sheetHeightMm,
//   } = params;

//   let positions;
//   let pageWidthMm: number;
//   let pageHeightMm: number;

//   if (trimToContent) {
//     const tight = calculateTightGridLayout({
//       referenceWidthMm: sheetWidthMm,
//       itemWidthMm,
//       itemHeightMm,
//       marginMm,
//       gapMm,
//       requestedCopies: copies,
//     });
//     positions = tight.positions;
//     pageWidthMm = tight.pageWidthMm;
//     pageHeightMm = tight.pageHeightMm;
//   } else {
//     const full = calculateGridLayout({
//       pageWidthMm: sheetWidthMm,
//       pageHeightMm: sheetHeightMm,
//       itemWidthMm,
//       itemHeightMm,
//       marginMm,
//       gapMm,
//       requestedCopies: copies,
//     });
//     positions = full.positions;
//     pageWidthMm = sheetWidthMm;
//     pageHeightMm = sheetHeightMm;
//   }

//   // unit: "mm" is the key choice here — every coordinate we hand to jsPDF
//   // below is in real millimeters, matching our layout calculator exactly,
//   // so there is no pixel<->physical conversion anywhere in this function.
//   // Always pass an explicit [width, height] array rather than a named format
//   // string ("a4", "letter", ...) — this way trimmed pages, custom pages, and
//   // every built-in preset all go through the exact same code path.
//   const doc = new jsPDF({
//     orientation: pageWidthMm > pageHeightMm ? "landscape" : "portrait",
//     unit: "mm",
//     format: [pageWidthMm, pageHeightMm],
//   });

//   const imageFormat = imageDataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";

//   for (const pos of positions) {
//     doc.addImage(imageDataUrl, imageFormat, pos.x, pos.y, itemWidthMm, itemHeightMm);

//     if (showCutGuides) {
//       doc.setDrawColor(180, 180, 180);
//       doc.setLineWidth(0.1);
//       doc.setLineDashPattern([1, 1], 0);
//       doc.rect(pos.x, pos.y, itemWidthMm, itemHeightMm);
//     }
//   }

//   return doc.output("blob");
// }
import jsPDF from "jspdf";
import { calculateGridLayout, calculateTightGridLayout } from "./layout";

export function generatePrintSheetPdf(params: {
  imageDataUrl: string; // cropped image as a data URL (JPEG or PNG)
  itemWidthMm: number;
  itemHeightMm: number;
  pageWidthMm: number; // the chosen PAGE size (4x6 / A4 / A3 / custom) — independent of item size
  pageHeightMm: number;
  marginMm: number;
  gapMm: number;
  copies: number;
  showCutGuides: boolean;
  trimToContent: boolean; // true = shrink page to just fit the copies, no blank paper space
}): Blob {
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

  // unit: "mm" is the key choice here — every coordinate we hand to jsPDF
  // below is in real millimeters, matching our layout calculator exactly.
  // format is always a custom [width, height] array now (not a named
  // constant like "a4"), since the page can be any of 4x6/A4/A3/custom.
  const doc = new jsPDF({
    orientation: finalPageWidthMm > finalPageHeightMm ? "landscape" : "portrait",
    unit: "mm",
    format: [finalPageWidthMm, finalPageHeightMm],
  });

  const imageFormat = imageDataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";

  for (const pos of positions) {
    doc.addImage(imageDataUrl, imageFormat, pos.x, pos.y, itemWidthMm, itemHeightMm);

    if (showCutGuides) {
      doc.setDrawColor(180, 180, 180);
      doc.setLineWidth(0.1);
      doc.setLineDashPattern([1, 1], 0);
      doc.rect(pos.x, pos.y, itemWidthMm, itemHeightMm);
    }
  }

  return doc.output("blob");
}