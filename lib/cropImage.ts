export type PixelCropArea = { x: number; y: number; width: number; height: number };

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// Renders the selected crop area onto a canvas at its native resolution
// (no upscaling/downscaling here) and returns it as a data URL, plus its
// pixel dimensions so the caller can run the 300 DPI resolution check.
export async function getCroppedImage(
  imageSrc: string,
  cropAreaPx: PixelCropArea
): Promise<{ dataUrl: string; widthPx: number; heightPx: number }> {
  const image = await loadImage(imageSrc);

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(cropAreaPx.width);
  canvas.height = Math.round(cropAreaPx.height);

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas context unavailable");

  ctx.drawImage(
    image,
    cropAreaPx.x,
    cropAreaPx.y,
    cropAreaPx.width,
    cropAreaPx.height,
    0,
    0,
    canvas.width,
    canvas.height
  );

  const dataUrl = canvas.toDataURL("image/jpeg", 0.95);
  return { dataUrl, widthPx: canvas.width, heightPx: canvas.height };
}
