// // Pure function: given a page size, item size, margin, and gap (all in mm),
// // compute how many copies fit in a grid and the x/y position of each one.
// // No React or DOM dependency here — keeps this logic independently testable
// // and reusable by both the on-screen preview and the PDF generator.

// export type GridPosition = { x: number; y: number };

// export type GridLayout = {
//   columns: number;
//   rows: number;
//   maxCopies: number;
//   positions: GridPosition[]; // top-left corner of each item, in mm
// };

// export function calculateGridLayout(params: {
//   pageWidthMm: number;
//   pageHeightMm: number;
//   itemWidthMm: number;
//   itemHeightMm: number;
//   marginMm: number;
//   gapMm: number;
//   requestedCopies: number;
// }): GridLayout {
//   const { pageWidthMm, pageHeightMm, itemWidthMm, itemHeightMm, marginMm, gapMm, requestedCopies } = params;

//   const usableWidth = pageWidthMm - marginMm * 2;
//   const usableHeight = pageHeightMm - marginMm * 2;

//   // How many items fit per row/column, accounting for the gap between items
//   // (n items need (n-1) gaps, so we solve for n via floor division on the
//   // "item + gap" unit, then check the last item doesn't need a trailing gap).
//   const columns = Math.max(0, Math.floor((usableWidth + gapMm) / (itemWidthMm + gapMm)));
//   const rows = Math.max(0, Math.floor((usableHeight + gapMm) / (itemHeightMm + gapMm)));

//   const maxCopies = columns * rows;
//   const copies = Math.max(0, Math.min(requestedCopies, maxCopies));

//   const positions: GridPosition[] = [];
//   for (let i = 0; i < copies; i++) {
//     const col = i % columns;
//     const row = Math.floor(i / columns);
//     const x = marginMm + col * (itemWidthMm + gapMm);
//     const y = marginMm + row * (itemHeightMm + gapMm);
//     positions.push({ x, y });
//   }

//   return { columns, rows, maxCopies, positions };
// }

// Pure function: given a page size, item size, margin, and gap (all in mm),
// compute how many copies fit in a grid and the x/y position of each one.
// No React or DOM dependency here — keeps this logic independently testable
// and reusable by both the on-screen preview and the PDF generator.

export type GridPosition = { x: number; y: number };

export type GridLayout = {
  columns: number;
  rows: number;
  maxCopies: number;
  positions: GridPosition[]; // top-left corner of each item, in mm
};

export function calculateGridLayout(params: {
  pageWidthMm: number;
  pageHeightMm: number;
  itemWidthMm: number;
  itemHeightMm: number;
  marginMm: number;
  gapMm: number;
  requestedCopies: number;
}): GridLayout {
  const { pageWidthMm, pageHeightMm, itemWidthMm, itemHeightMm, marginMm, gapMm, requestedCopies } = params;

  const usableWidth = pageWidthMm - marginMm * 2;
  const usableHeight = pageHeightMm - marginMm * 2;

  // How many items fit per row/column, accounting for the gap between items
  // (n items need (n-1) gaps, so we solve for n via floor division on the
  // "item + gap" unit, then check the last item doesn't need a trailing gap).
  const columns = Math.max(0, Math.floor((usableWidth + gapMm) / (itemWidthMm + gapMm)));
  const rows = Math.max(0, Math.floor((usableHeight + gapMm) / (itemHeightMm + gapMm)));

  const maxCopies = columns * rows;
  const copies = Math.max(0, Math.min(requestedCopies, maxCopies));

  const positions: GridPosition[] = [];
  for (let i = 0; i < copies; i++) {
    const col = i % columns;
    const row = Math.floor(i / columns);
    const x = marginMm + col * (itemWidthMm + gapMm);
    const y = marginMm + row * (itemHeightMm + gapMm);
    positions.push({ x, y });
  }

  return { columns, rows, maxCopies, positions };
}

export type TightGridLayout = GridLayout & {
  pageWidthMm: number;
  pageHeightMm: number;
};

// Instead of assuming a fixed A4 page, this computes the SMALLEST page that
// still fits the requested number of copies — using the same "how many
// columns fit within a reference width" logic (so density per row stays
// consistent with what you'd see on A4), but trims both width (if fewer
// than a full row is requested) and height (if fewer than a full page of
// rows is requested) down to just what's needed. This is what eliminates
// the blank paper in the exported PDF/JPEG.
export function calculateTightGridLayout(params: {
  referenceWidthMm: number; // e.g. A4 width, just to cap max columns sensibly
  itemWidthMm: number;
  itemHeightMm: number;
  marginMm: number;
  gapMm: number;
  requestedCopies: number;
}): TightGridLayout {
  const { referenceWidthMm, itemWidthMm, itemHeightMm, marginMm, gapMm, requestedCopies } = params;

  const usableReferenceWidth = referenceWidthMm - marginMm * 2;
  const maxColumnsOnReference = Math.max(
    1,
    Math.floor((usableReferenceWidth + gapMm) / (itemWidthMm + gapMm))
  );

  const copies = Math.max(0, requestedCopies);
  const columns = Math.max(1, Math.min(copies, maxColumnsOnReference)) || 1;
  const rows = Math.ceil(copies / columns) || 1;

  const pageWidthMm = marginMm * 2 + columns * itemWidthMm + (columns - 1) * gapMm;
  const pageHeightMm = marginMm * 2 + rows * itemHeightMm + (rows - 1) * gapMm;

  const positions: GridPosition[] = [];
  for (let i = 0; i < copies; i++) {
    const col = i % columns;
    const row = Math.floor(i / columns);
    const x = marginMm + col * (itemWidthMm + gapMm);
    const y = marginMm + row * (itemHeightMm + gapMm);
    positions.push({ x, y });
  }

  return {
    columns,
    rows,
    maxCopies: columns * rows,
    positions,
    pageWidthMm,
    pageHeightMm,
  };
}