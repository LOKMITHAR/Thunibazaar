import { useEffect, useState } from 'react';

/**
 * Loads a garment image and optionally applies a realistic fabric colour tint
 * onto an offscreen canvas so Konva renders it synchronously and exports cleanly.
 */
export function useGarmentImage(src, tintHex) {
  const [imageObj, setImageObj] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!src) {
      setImageObj(null);
      setIsLoading(false);
      return;
    }

    let cancelled = false;
    setIsLoading(true);

    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;

      if (!tintHex) {
        setImageObj(img);
        setIsLoading(false);
        return;
      }

      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');

        ctx.drawImage(img, 0, 0);

        // Apply subtle fabric tint while keeping shadows/folds
        ctx.globalCompositeOperation = 'multiply';
        ctx.fillStyle = tintHex;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Preserve original alpha mask if image has transparency
        ctx.globalCompositeOperation = 'destination-in';
        ctx.drawImage(img, 0, 0);

        setImageObj(canvas);
      } catch {
        setImageObj(img);
      }
      setIsLoading(false);
    };

    img.onerror = () => {
      if (!cancelled) {
        setImageObj(null);
        setIsLoading(false);
      }
    };

    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src, tintHex]);

  return { imageObj, isLoading };
}
