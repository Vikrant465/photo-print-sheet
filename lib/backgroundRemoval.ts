import * as bodyPix from "@tensorflow-models/body-pix";
import "@tensorflow/tfjs-backend-webgl";
import "@tensorflow/tfjs-core";
import "@tensorflow/tfjs-converter";

let netPromise: Promise<bodyPix.BodyPix> | null = null;

// The model (a few MB) is fetched once on first use and cached by the
// browser afterwards. This lazy singleton means switching background colors
// repeatedly doesn't reload the model each time.
function getNet() {
  if (!netPromise) {
    netPromise = bodyPix.load({
      architecture: "MobileNetV1",
      outputStride: 16,
      multiplier: 0.75,
      quantBytes: 2,
    });
  }
  return netPromise;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function hexToRgb(hex: string) {
  const clean = hex.replace("#", "");
  const value = parseInt(clean, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

// BodyPix returns a hard binary mask (each pixel is exactly 0 or 1), which
// on its own would produce a jagged, "cut out with scissors" edge. Painting
// that mask onto a canvas and applying a small canvas blur softens it into
// something close to a natural anti-aliased edge before we use it as a
// per-pixel blend weight — this is what keeps hair/edges looking intact.
function buildSoftMask(binaryData: Uint8Array, width: number, height: number, blurPx: number): ImageData {
  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = width;
  maskCanvas.height = height;
  const maskCtx = maskCanvas.getContext("2d");
  if (!maskCtx) throw new Error("Canvas context unavailable");

  const maskImageData = maskCtx.createImageData(width, height);
  for (let i = 0; i < binaryData.length; i++) {
    maskImageData.data[i * 4] = 255;
    maskImageData.data[i * 4 + 1] = 255;
    maskImageData.data[i * 4 + 2] = 255;
    maskImageData.data[i * 4 + 3] = binaryData[i] ? 255 : 0;
  }

  if (blurPx <= 0) return maskImageData;

  maskCtx.putImageData(maskImageData, 0, 0);

  const blurredCanvas = document.createElement("canvas");
  blurredCanvas.width = width;
  blurredCanvas.height = height;
  const blurredCtx = blurredCanvas.getContext("2d");
  if (!blurredCtx) throw new Error("Canvas context unavailable");
  blurredCtx.filter = `blur(${blurPx}px)`;
  blurredCtx.drawImage(maskCanvas, 0, 0);

  return blurredCtx.getImageData(0, 0, width, height);
}

// Replaces the background of `imageDataUrl` with a flat color while keeping
// the person intact. Always run this on the ORIGINAL cropped photo (never on
// a previously-recolored result) so switching colors repeatedly never
// compounds quality loss or re-segments an already-flattened image.
export async function replaceBackground(imageDataUrl: string, backgroundHex: string): Promise<string> {
  const net = await getNet();
  const image = await loadImage(imageDataUrl);

  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");
  ctx.drawImage(image, 0, 0);

  const segmentation = await net.segmentPerson(canvas, {
    internalResolution: "medium",
    segmentationThreshold: 0.7,
  });

  let personPixelCount = 0;
  for (let i = 0; i < segmentation.data.length; i++) personPixelCount += segmentation.data[i];
  if (personPixelCount === 0) {
    throw new Error("NO_PERSON_DETECTED");
  }

  // Blur radius scales gently with image size so edge softness looks
  // consistent whether the crop is small (passport size) or large.
  const blurPx = Math.max(1, Math.round(Math.min(canvas.width, canvas.height) * 0.01));
  const maskImageData = buildSoftMask(segmentation.data, segmentation.width, segmentation.height, blurPx);

  const original = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const output = ctx.createImageData(canvas.width, canvas.height);
  const bg = hexToRgb(backgroundHex);

  for (let i = 0; i < original.data.length; i += 4) {
    const personProbability = maskImageData.data[i + 3] / 255;
    const bgWeight = 1 - personProbability;

    output.data[i] = Math.round(original.data[i] * personProbability + bg.r * bgWeight);
    output.data[i + 1] = Math.round(original.data[i + 1] * personProbability + bg.g * bgWeight);
    output.data[i + 2] = Math.round(original.data[i + 2] * personProbability + bg.b * bgWeight);
    output.data[i + 3] = 255;
  }

  ctx.putImageData(output, 0, 0);
  return canvas.toDataURL("image/jpeg", 0.95);
}