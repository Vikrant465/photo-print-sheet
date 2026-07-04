"use client";

import { A4_WIDTH_MM, A4_HEIGHT_MM } from "@/lib/sizes";
import { calculateGridLayout } from "@/lib/layout";

// Fixed on-screen pixel width for the preview; height follows the A4 ratio.
const PREVIEW_WIDTH_PX = 360;
const SCALE = PREVIEW_WIDTH_PX / A4_WIDTH_MM;

export default function PreviewSheet({
  imageDataUrl,
  itemWidthMm,
  itemHeightMm,
  marginMm,
  gapMm,
  copies,
  showCutGuides,
}: {
  imageDataUrl: string | null;
  itemWidthMm: number;
  itemHeightMm: number;
  marginMm: number;
  gapMm: number;
  copies: number;
  showCutGuides: boolean;
}) {
  const { positions } = calculateGridLayout({
    pageWidthMm: A4_WIDTH_MM,
    pageHeightMm: A4_HEIGHT_MM,
    itemWidthMm,
    itemHeightMm,
    marginMm,
    gapMm,
    requestedCopies: copies,
  });

  return (
    <div
      className="relative border border-neutral-300 bg-white shadow-sm"
      style={{
        width: PREVIEW_WIDTH_PX,
        height: A4_HEIGHT_MM * SCALE,
      }}
    >
      {imageDataUrl &&
        positions.map((pos, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={imageDataUrl}
            alt=""
            className={showCutGuides ? "absolute outline outline-1 outline-dashed outline-neutral-400" : "absolute"}
            style={{
              left: pos.x * SCALE,
              top: pos.y * SCALE,
              width: itemWidthMm * SCALE,
              height: itemHeightMm * SCALE,
              objectFit: "cover",
            }}
          />
        ))}
    </div>
  );
}
