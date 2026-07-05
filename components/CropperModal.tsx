"use client";

import { useCallback, useState } from "react";
import Cropper, { Area } from "react-easy-crop";
import { getCroppedImage } from "@/lib/cropImage";
import { useLanguage } from "@/context/LanguageContext";
import { useTranslations } from "@/lib/translations";

export default function CropperModal({
  imageSrc,
  aspectRatio,
  onCancel,
  onConfirm,
}: {
  imageSrc: string;
  aspectRatio: number; // widthMm / heightMm
  onCancel: () => void;
  onConfirm: (result: { dataUrl: string; widthPx: number; heightPx: number }) => void;
}) {
  const { language } = useLanguage();
  const t = useTranslations(language);

  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const onCropComplete = useCallback((_croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  async function handleConfirm() {
    if (!croppedAreaPixels) return;
    setIsProcessing(true);
    try {
      const result = await getCroppedImage(imageSrc, croppedAreaPixels);
      onConfirm(result);
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/80">
      <div className="relative flex-1">
        <Cropper
          image={imageSrc}
          crop={crop}
          zoom={zoom}
          aspect={aspectRatio}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropComplete}
        />
      </div>

      <div className="flex flex-col gap-3 bg-neutral-900 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:gap-4">
        <label className="flex flex-1 items-center gap-3 text-sm text-white">
          {t.cropZoomLabel}
          <input
            type="range"
            min={1}
            max={4}
            step={0.01}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="h-8 flex-1 touch-none"
          />
        </label>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 rounded-md border border-white/30 px-4 py-3 text-sm text-white active:bg-white/10 sm:flex-none sm:py-2"
          >
            {t.cropCancel}
          </button>
          <button
            onClick={handleConfirm}
            disabled={isProcessing}
            className="flex-1 rounded-md bg-blue-600 px-4 py-3 text-sm font-medium text-white active:bg-blue-700 disabled:opacity-50 sm:flex-none sm:py-2"
          >
            {isProcessing ? t.cropProcessing : t.cropConfirm}
          </button>
        </div>
      </div>
    </div>
  );
}