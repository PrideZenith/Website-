const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_UPLOAD_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
]);
const SAFE_RASTER_DATA_URL_RE = /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/;
const SAFE_IMAGE_URL_RE =
  /^(https:\/\/[^\s]+|data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+)$/;

export function isSafeRasterDataUrl(value: unknown): value is string {
  return typeof value === 'string' && SAFE_RASTER_DATA_URL_RE.test(value);
}

export function isSafeImageUrl(value: unknown): value is string {
  return typeof value === 'string' && SAFE_IMAGE_URL_RE.test(value.trim());
}

/**
 * Safely decodes and re-encodes an uploaded image (including SVG logos) through
 * Canvas into a compact raster data URL guaranteed to stay under `maxChars`
 * for Firestore document storage.
 */
export function compressImageToBudget(
  file: File,
  options: {
    maxWidth: number;
    maxChars: number;
    mimeType: 'image/jpeg' | 'image/png';
    quality?: number;
  }
): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!ALLOWED_UPLOAD_MIME_TYPES.has(file.type)) {
      reject(
        new Error('Unsupported file type. Please upload a PNG, JPG, WebP, GIF, or SVG image.')
      );
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      reject(new Error('Image file is too large. Maximum allowed size is 10 MB.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected file.'));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Invalid image file.'));
        return;
      }

      const img = new Image();
      img.onload = () => {
        const baseWidth = img.width > 0 ? img.width : options.maxWidth;
        const baseHeight = img.height > 0 ? img.height : options.maxWidth;
        const initialScale = baseWidth > options.maxWidth ? options.maxWidth / baseWidth : 1;

        const attemptMimeTypes: Array<'image/jpeg' | 'image/png'> =
          options.mimeType === 'image/png' ? ['image/png', 'image/jpeg'] : ['image/jpeg'];
        const scaleSteps = [initialScale, initialScale * 0.78, initialScale * 0.6, initialScale * 0.45];
        const qualitySteps = [options.quality ?? 0.78, 0.65, 0.52, 0.42];

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Image processing is not supported in this browser.'));
          return;
        }

        for (const mime of attemptMimeTypes) {
          for (const scale of scaleSteps) {
            const width = Math.max(1, Math.round(baseWidth * scale));
            const height = Math.max(1, Math.round(baseHeight * scale));
            canvas.width = width;
            canvas.height = height;
            if (mime === 'image/jpeg') {
              ctx.fillStyle = '#FFFFFF';
              ctx.fillRect(0, 0, width, height);
            } else {
              ctx.clearRect(0, 0, width, height);
            }
            ctx.drawImage(img, 0, 0, width, height);

            const qList = mime === 'image/jpeg' ? qualitySteps : [1];
            for (const q of qList) {
              const output = canvas.toDataURL(mime, q);
              if (isSafeRasterDataUrl(output) && output.length <= options.maxChars) {
                resolve(output);
                return;
              }
            }
          }
        }

        reject(
          new Error(
            'Could not compress this image small enough for cloud storage. Try a smaller image or paste an HTTPS image URL instead.'
          )
        );
      };
      img.onerror = () => reject(new Error('Unsupported or corrupted image format.'));
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}
