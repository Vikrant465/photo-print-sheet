// export type RgbColor = { r: number; g: number; b: number };

// export function hexToRgb(hex: string): RgbColor {
//   const clean = hex.replace("#", "");
//   const value = parseInt(clean, 16);
//   return { r: (value >> 16) & 255, g: (value >> 8) & 255, b: value & 255 };
// }

// function colorDistance(a: RgbColor, b: RgbColor): number {
//   return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2);
// }

// // Max possible Euclidean distance between two RGB colors — used to convert
// // a friendly 0-100 "tolerance" slider into an actual distance threshold.
// const MAX_RGB_DISTANCE = Math.sqrt(255 ** 2 * 3);

// // Loads an image and returns its pixel data via an offscreen canvas. Used
// // both to sample the color the user taps on and to run the chroma-key math.
// export function loadImageAsImageData(src: string): Promise<ImageData> {
//   return new Promise((resolve, reject) => {
//     const img = new Image();
//     img.onload = () => {
//       const canvas = document.createElement("canvas");
//       canvas.width = img.naturalWidth;
//       canvas.height = img.naturalHeight;
//       const ctx = canvas.getContext("2d");
//       if (!ctx) {
//         reject(new Error("Canvas context unavailable"));
//         return;
//       }
//       ctx.drawImage(img, 0, 0);
//       resolve(ctx.getImageData(0, 0, canvas.width, canvas.height));
//     };
//     img.onerror = () => reject(new Error("Failed to load image"));
//     img.src = src;
//   });
// }

// export function imageDataToDataUrl(imageData: ImageData): string {
//   const canvas = document.createElement("canvas");
//   canvas.width = imageData.width;
//   canvas.height = imageData.height;
//   const ctx = canvas.getContext("2d");
//   if (!ctx) throw new Error("Canvas context unavailable");
//   ctx.putImageData(imageData, 0, 0);
//   return canvas.toDataURL("image/jpeg", 0.95);
// }

// // The core operation: for every pixel, measure how close its color is to
// // the user-sampled background color. Close matches get replaced with the
// // target background color; distant matches (the person) are kept as-is.
// // A feathered zone between "definitely background" and "definitely person"
// // blends the two smoothly, avoiding a jagged hard-edged cutout — this is
// // the same principle real chroma-key/green-screen tools use, just without
// // requiring a literal green screen.
// export function applyChromaKey(params: {
//   sourceImageData: ImageData;
//   keyColor: RgbColor; // the background color the user sampled/tapped
//   targetColor: RgbColor; // the new background color to paint in
//   tolerancePercent: number; // 0-100, how close a pixel must be to keyColor to count as background
//   featherPercent?: number; // 0-100, portion of the tolerance range used for soft blending at the edge
// }): ImageData {
//   const { sourceImageData, keyColor, targetColor, tolerancePercent, featherPercent = 30 } = params;

//   const threshold = (tolerancePercent / 100) * MAX_RGB_DISTANCE;
//   const feather = Math.max(1, (featherPercent / 100) * threshold);

//   const output = new ImageData(
//     new Uint8ClampedArray(sourceImageData.data),
//     sourceImageData.width,
//     sourceImageData.height
//   );

//   for (let i = 0; i < sourceImageData.data.length; i += 4) {
//     const pixel: RgbColor = {
//       r: sourceImageData.data[i],
//       g: sourceImageData.data[i + 1],
//       b: sourceImageData.data[i + 2],
//     };
//     const distance = colorDistance(pixel, keyColor);

//     // personWeight: 0 = fully background (paint target color), 1 = fully
//     // keep the original pixel. The zone in between blends smoothly.
//     let personWeight: number;
//     if (distance <= threshold - feather) {
//       personWeight = 0;
//     } else if (distance >= threshold + feather) {
//       personWeight = 1;
//     } else {
//       personWeight = (distance - (threshold - feather)) / (2 * feather);
//     }

//     const bgWeight = 1 - personWeight;
//     output.data[i] = Math.round(pixel.r * personWeight + targetColor.r * bgWeight);
//     output.data[i + 1] = Math.round(pixel.g * personWeight + targetColor.g * bgWeight);
//     output.data[i + 2] = Math.round(pixel.b * personWeight + targetColor.b * bgWeight);
//     output.data[i + 3] = 255;
//   }

//   return output;
// }
// Simple color-distance based chroma key: any pixel within `tolerancePercent`
// of the sampled `keyColor` gets replaced with `targetColor`. This trades the
// precision of the old ML segmentation approach for something that runs
// instantly, client-side, with no model download — good enough for photos
// shot against a fairly flat, evenly-lit background.

export type RgbColor = { r: number; g: number; b: number };

export function hexToRgb(hex: string): RgbColor {
  const clean = hex.replace("#", "");
  const value = parseInt(clean, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

function colorDistance(a: RgbColor, b: RgbColor): number {
  // Euclidean distance in RGB space, normalized to a 0-441.7 range (the max
  // possible distance between two RGB colors), so tolerance can be expressed
  // as an intuitive 0-100 percent.
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return Math.sqrt(dr * dr + dg * dg + db * db);
}

const MAX_RGB_DISTANCE = Math.sqrt(255 * 255 * 3);

export function loadImageAsImageData(dataUrl: string): Promise<ImageData> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Canvas context unavailable"));
        return;
      }
      ctx.drawImage(img, 0, 0);
      resolve(ctx.getImageData(0, 0, canvas.width, canvas.height));
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = dataUrl;
  });
}

export function imageDataToDataUrl(imageData: ImageData): string {
  const canvas = document.createElement("canvas");
  canvas.width = imageData.width;
  canvas.height = imageData.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");
  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL("image/png");
}

export function applyChromaKey(params: {
  sourceImageData: ImageData;
  keyColor: RgbColor;
  targetColor: RgbColor;
  tolerancePercent: number; // 0-100
}): ImageData {
  const { sourceImageData, keyColor, targetColor, tolerancePercent } = params;

  // Work on a fresh copy so the original sampled buffer is never mutated —
  // repeated swatch/tolerance changes always re-key from the pristine crop.
  const output = new ImageData(
    new Uint8ClampedArray(sourceImageData.data),
    sourceImageData.width,
    sourceImageData.height
  );

  const thresholdDistance = (tolerancePercent / 100) * MAX_RGB_DISTANCE;
  const data = output.data;

  for (let i = 0; i < data.length; i += 4) {
    const pixel: RgbColor = { r: data[i], g: data[i + 1], b: data[i + 2] };
    const distance = colorDistance(pixel, keyColor);

    if (distance <= thresholdDistance) {
      // Soft edge: pixels near the tolerance boundary blend partway between
      // the original and target color instead of a hard cutoff, which keeps
      // hair/edge pixels from looking jagged.
      const blend = 1 - distance / thresholdDistance;
      data[i] = Math.round(pixel.r + (targetColor.r - pixel.r) * blend);
      data[i + 1] = Math.round(pixel.g + (targetColor.g - pixel.g) * blend);
      data[i + 2] = Math.round(pixel.b + (targetColor.b - pixel.b) * blend);
    }
  }

  return output;
}