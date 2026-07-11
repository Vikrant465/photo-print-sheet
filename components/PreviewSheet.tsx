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
  pageWidthMm,
  pageHeightMm,
  marginMm,
  gapMm,
  copies,
  showCutGuides,
  trimToContent,
}: {
  imageDataUrl: string | null;
  itemWidthMm: number;
  itemHeightMm: number;
  pageWidthMm: number;
  pageHeightMm: number;
  marginMm: number;
  gapMm: number;
  copies: number;
  showCutGuides: boolean;
  trimToContent: boolean;
}) {
  let positions;
  let displayPageWidthMm: number;
  let displayPageHeightMm: number;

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
    displayPageWidthMm = tight.pageWidthMm;
    displayPageHeightMm = tight.pageHeightMm;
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
    displayPageWidthMm = pageWidthMm;
    displayPageHeightMm = pageHeightMm;
  }

  return (
    <div
      className="relative mx-auto w-full max-w-[360px] border border-neutral-300 bg-white shadow-sm"
      style={{ aspectRatio: `${displayPageWidthMm} / ${displayPageHeightMm}` }}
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
                ? "absolute outline-1 outline-dashed outline-neutral-400"
                : "absolute"
            }
            style={{
              left: `${(pos.x / displayPageWidthMm) * 100}%`,
              top: `${(pos.y / displayPageHeightMm) * 100}%`,
              width: `${(itemWidthMm / displayPageWidthMm) * 100}%`,
              height: `${(itemHeightMm / displayPageHeightMm) * 100}%`,
              objectFit: "cover",
            }}
          />
        ))}
    </div>
  );
}