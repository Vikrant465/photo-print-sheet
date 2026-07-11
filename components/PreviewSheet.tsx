// "use client";

// import { A4_WIDTH_MM, A4_HEIGHT_MM } from "@/lib/sizes";
// import { calculateGridLayout, calculateTightGridLayout } from "@/lib/layout";

// // Everything below is expressed as a PERCENTAGE of the container's own
// // width/height, not fixed pixels. That makes this fully responsive: the
// // outer div can be any width (set by its parent / Tailwind classes) and the
// // photos inside it scale and reposition automatically via CSS, with no
// // window-resize listeners or JS recalculation needed.

// export default function PreviewSheet({
//   imageDataUrl,
//   itemWidthMm,
//   itemHeightMm,
//   marginMm,
//   gapMm,
//   copies,
//   showCutGuides,
//   trimToContent,
// }: {
//   imageDataUrl: string | null;
//   itemWidthMm: number;
//   itemHeightMm: number;
//   marginMm: number;
//   gapMm: number;
//   copies: number;
//   showCutGuides: boolean;
//   trimToContent: boolean;
// }) {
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

//   return (
//     <div
//       className="relative mx-auto w-full max-w-[360px] border border-neutral-300 bg-white shadow-sm"
//       style={{ aspectRatio: `${pageWidthMm} / ${pageHeightMm}` }}
//     >
//       {imageDataUrl &&
//         positions.map((pos, i) => (
//           // eslint-disable-next-line @next/next/no-img-element
//           <img
//             key={i}
//             src={imageDataUrl}
//             alt=""
//             className={
//               showCutGuides
//                 ? "absolute outline outline-1 outline-dashed outline-neutral-400"
//                 : "absolute"
//             }
//             style={{
//               left: `${(pos.x / pageWidthMm) * 100}%`,
//               top: `${(pos.y / pageHeightMm) * 100}%`,
//               width: `${(itemWidthMm / pageWidthMm) * 100}%`,
//               height: `${(itemHeightMm / pageHeightMm) * 100}%`,
//               objectFit: "cover",
//             }}
//           />
//         ))}
//     </div>
//   );
// }




















// "use client";

// import { A4_WIDTH_MM, A4_HEIGHT_MM } from "@/lib/sizes";
// import { calculateGridLayout } from "@/lib/layout";

// // Everything below is expressed as a PERCENTAGE of the container's own
// // width/height, not fixed pixels. That makes this fully responsive: the
// // outer div can be any width (set by its parent / Tailwind classes) and the
// // photos inside it scale and reposition automatically via CSS, with no
// // window-resize listeners or JS recalculation needed.

// export default function PreviewSheet({
//   imageDataUrl,
//   itemWidthMm,
//   itemHeightMm,
//   marginMm,
//   gapMm,
//   copies,
//   showCutGuides,
// }: {
//   imageDataUrl: string | null;
//   itemWidthMm: number;
//   itemHeightMm: number;
//   marginMm: number;
//   gapMm: number;
//   copies: number;
//   showCutGuides: boolean;
// }) {
//   const { positions } = calculateGridLayout({
//     pageWidthMm: A4_WIDTH_MM,
//     pageHeightMm: A4_HEIGHT_MM,
//     itemWidthMm,
//     itemHeightMm,
//     marginMm,
//     gapMm,
//     requestedCopies: copies,
//   });

//   return (
//     <div
//       className="relative mx-auto w-full max-w-[360px] border border-neutral-300 bg-white shadow-sm"
//       style={{ aspectRatio: `${A4_WIDTH_MM} / ${A4_HEIGHT_MM}` }}
//     >
//       {imageDataUrl &&
//         positions.map((pos, i) => (
//           // eslint-disable-next-line @next/next/no-img-element
//           <img
//             key={i}
//             src={imageDataUrl}
//             alt=""
//             className={
//               showCutGuides
//                 ? "absolute outline outline-1 outline-dashed outline-neutral-400"
//                 : "absolute"
//             }
//             style={{
//               left: `${(pos.x / A4_WIDTH_MM) * 100}%`,
//               top: `${(pos.y / A4_HEIGHT_MM) * 100}%`,
//               width: `${(itemWidthMm / A4_WIDTH_MM) * 100}%`,
//               height: `${(itemHeightMm / A4_HEIGHT_MM) * 100}%`,
//               objectFit: "cover",
//             }}
//           />
//         ))}
//     </div>
//   );
// }
"use client";
import { calculateGridLayout, calculateTightGridLayout } from "@/lib/layout";

// Everything below is expressed as a PERCENTAGE of the container's own
// width/height, not fixed pixels. That makes this fully responsive: the
// outer div can be any width (set by its parent / Tailwind classes) and the
// photos inside it scale and reposition automatically via CSS, with no
// window-resize listeners or JS recalculation needed.

export default function PreviewSheet({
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
}: {
  imageDataUrl: string | null;
  itemWidthMm: number;
  itemHeightMm: number;
  marginMm: number;
  gapMm: number;
  copies: number;
  showCutGuides: boolean;
  trimToContent: boolean;
  sheetWidthMm: number;
  sheetHeightMm: number;
}) {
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

  return (
    <div
      className="relative mx-auto w-full max-w-[360px] border border-neutral-300 bg-white shadow-sm"
      style={{ aspectRatio: `${pageWidthMm} / ${pageHeightMm}` }}
    >
      {imageDataUrl &&
        positions.map((pos, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={imageDataUrl}
            alt=""
            className={
              showCutGuides
                ? "absolute outline-1 outline-dashed outline-neutral-700 "
                : "absolute"
            }
            style={{
              left: `${(pos.x / pageWidthMm) * 100}%`,
              top: `${(pos.y / pageHeightMm) * 100}%`,
              width: `${(itemWidthMm / pageWidthMm) * 100}%`,
              height: `${(itemHeightMm / pageHeightMm) * 100}%`,
              objectFit: "cover",
            }}
          />
        ))}
    </div>
  );
}