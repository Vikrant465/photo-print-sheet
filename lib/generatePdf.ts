// // import jsPDF from "jspdf";
// // import { A4_WIDTH_MM, A4_HEIGHT_MM } from "./sizes";
// // import { calculateGridLayout } from "./layout";

// // export function generatePrintSheetPdf(params: {
// //   imageDataUrl: string; // cropped image as a data URL (JPEG or PNG)
// //   itemWidthMm: number;
// //   itemHeightMm: number;
// //   marginMm: number;
// //   gapMm: number;
// //   copies: number;
// //   showCutGuides: boolean;
// // }): Blob {
// //   const { imageDataUrl, itemWidthMm, itemHeightMm, marginMm, gapMm, copies, showCutGuides } = params;

// //   const { positions } = calculateGridLayout({
// //     pageWidthMm: A4_WIDTH_MM,
// //     pageHeightMm: A4_HEIGHT_MM,
// //     itemWidthMm,
// //     itemHeightMm,
// //     marginMm,
// //     gapMm,
// //     requestedCopies: copies,
// //   });

// //   // unit: "mm" is the key choice here — every coordinate we hand to jsPDF
// //   // below is in real millimeters, matching our layout calculator exactly,
// //   // so there is no pixel<->physical conversion anywhere in this function.
// //   const doc = new jsPDF({
// //     orientation: "portrait",
// //     unit: "mm",
// //     format: "a4",
// //   });

// //   const format = imageDataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";

// //   for (const pos of positions) {
// //     doc.addImage(imageDataUrl, format, pos.x, pos.y, itemWidthMm, itemHeightMm);

// //     if (showCutGuides) {
// //       doc.setDrawColor(180, 180, 180);
// //       doc.setLineWidth(0.1);
// //       doc.setLineDashPattern([1, 1], 0);
// //       doc.rect(pos.x, pos.y, itemWidthMm, itemHeightMm);
// //     }
// //   }

// //   return doc.output("blob");
// // }

// import jsPDF from "jspdf";
// import { A4_WIDTH_MM, A4_HEIGHT_MM } from "./sizes";
// import { calculateGridLayout, calculateTightGridLayout } from "./layout";

// export function generatePrintSheetPdf(params: {
//   imageDataUrl: string; // cropped image as a data URL (JPEG or PNG)
//   itemWidthMm: number;
//   itemHeightMm: number;
//   marginMm: number;
//   gapMm: number;
//   copies: number;
//   showCutGuides: boolean;
//   trimToContent: boolean; // true = shrink page to just fit the copies, no blank A4 space
// }): Blob {
//   const { imageDataUrl, itemWidthMm, itemHeightMm, marginMm, gapMm, copies, showCutGuides, trimToContent } =
//     params;

//   let positions;
//   let pageWidthMm: number;
//   let pageHeightMm: number;

//   if (trimToContent) {
//     const tight = calculateTightGridLayout({
//       referenceWidthMm: A4_WIDTH_MM,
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
//       pageWidthMm: A4_WIDTH_MM,
//       pageHeightMm: A4_HEIGHT_MM,
//       itemWidthMm,
//       itemHeightMm,
//       marginMm,
//       gapMm,
//       requestedCopies: copies,
//     });
//     positions = full.positions;
//     pageWidthMm = A4_WIDTH_MM;
//     pageHeightMm = A4_HEIGHT_MM;
//   }

//   // unit: "mm" is the key choice here — every coordinate we hand to jsPDF
//   // below is in real millimeters, matching our layout calculator exactly,
//   // so there is no pixel<->physical conversion anywhere in this function.
//   // format takes a custom [width, height] array in trim mode instead of "a4".
//   const doc = new jsPDF({
//     orientation: "portrait",
//     unit: "mm",
//     format: trimToContent ? [pageWidthMm, pageHeightMm] : "a4",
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
















// import jsPDF from "jspdf";
// import { A4_WIDTH_MM, A4_HEIGHT_MM } from "./sizes";
// import { calculateGridLayout } from "./layout";

// export function generatePrintSheetPdf(params: {
//   imageDataUrl: string; // cropped image as a data URL (JPEG or PNG)
//   itemWidthMm: number;
//   itemHeightMm: number;
//   marginMm: number;
//   gapMm: number;
//   copies: number;
//   showCutGuides: boolean;
// }): Blob {
//   const { imageDataUrl, itemWidthMm, itemHeightMm, marginMm, gapMm, copies, showCutGuides } = params;

//   const { positions } = calculateGridLayout({
//     pageWidthMm: A4_WIDTH_MM,
//     pageHeightMm: A4_HEIGHT_MM,
//     itemWidthMm,
//     itemHeightMm,
//     marginMm,
//     gapMm,
//     requestedCopies: copies,
//   });

//   // unit: "mm" is the key choice here — every coordinate we hand to jsPDF
//   // below is in real millimeters, matching our layout calculator exactly,
//   // so there is no pixel<->physical conversion anywhere in this function.
//   const doc = new jsPDF({
//     orientation: "portrait",
//     unit: "mm",
//     format: "a4",
//   });

//   const format = imageDataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";

//   for (const pos of positions) {
//     doc.addImage(imageDataUrl, format, pos.x, pos.y, itemWidthMm, itemHeightMm);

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
  marginMm: number;
  gapMm: number;
  copies: number;
  showCutGuides: boolean;
  trimToContent: boolean; // true = shrink page to just fit the copies, no blank page space
  sheetWidthMm: number; // selected page size (A4/Letter/A3/custom)
  sheetHeightMm: number;
}): Blob {
  const {
    imageDataUrl,
    itemWidthMm,
    itemHeightMm,
    marginMm,
    gapMm,
    copies,
    showCutGuides,
    trimToContent,
    sheetWidthMm,
    sheetHeightMm,
  } = params;

  let positions;
  let pageWidthMm: number;
  let pageHeightMm: number;

  if (trimToContent) {
    const tight = calculateTightGridLayout({
      referenceWidthMm: sheetWidthMm,
      itemWidthMm,
      itemHeightMm,
      marginMm,
      gapMm,
      requestedCopies: copies,
    });
    positions = tight.positions;
    pageWidthMm = tight.pageWidthMm;
    pageHeightMm = tight.pageHeightMm;
  } else {
    const full = calculateGridLayout({
      pageWidthMm: sheetWidthMm,
      pageHeightMm: sheetHeightMm,
      itemWidthMm,
      itemHeightMm,
      marginMm,
      gapMm,
      requestedCopies: copies,
    });
    positions = full.positions;
    pageWidthMm = sheetWidthMm;
    pageHeightMm = sheetHeightMm;
  }

  // unit: "mm" is the key choice here — every coordinate we hand to jsPDF
  // below is in real millimeters, matching our layout calculator exactly,
  // so there is no pixel<->physical conversion anywhere in this function.
  // Always pass an explicit [width, height] array rather than a named format
  // string ("a4", "letter", ...) — this way trimmed pages, custom pages, and
  // every built-in preset all go through the exact same code path.
  const doc = new jsPDF({
    orientation: pageWidthMm > pageHeightMm ? "landscape" : "portrait",
    unit: "mm",
    format: [pageWidthMm, pageHeightMm],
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