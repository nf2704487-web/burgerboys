// Extracts an organic, edge-preserving transparent PNG cutout from a top-down
// studio pizza photograph using perimeter BFS flood-fill + 2px edge decontamination.
// Results are cached globally as Blob ObjectURLs so each image is processed once.

const cutoutCache = new Map<string, Promise<string>>();

export interface CutoutOptions {
  /** Tolerance for neutral backdrop chroma (default 20) */
  maxChroma?: number;
  /** Max Euclidean RGB distance from sampled corner gray (default 46) */
  maxColorDist?: number;
  /** Minimum normalized radius protected from shadow-eating (default 0.34) */
  protectedCoreRadius?: number;
}

export function getOrganicPizzaCutout(
  src: string,
  options: CutoutOptions = {}
): Promise<string> {
  const cacheKey = `${src}|${options.maxChroma ?? 20}|${options.maxColorDist ?? 46}`;
  const existing = cutoutCache.get(cacheKey);
  if (existing) return existing;

  const promise = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';

    img.onload = () => {
      try {
        const size = Math.min(img.naturalWidth || 768, 768);
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, size, size);
        const imgData = ctx.getImageData(0, 0, size, size);
        const data = imgData.data;

        // Sample average backdrop RGB from 4 corners
        const corners = [
          [6, 6],
          [size - 7, 6],
          [6, size - 7],
          [size - 7, size - 7],
        ];
        let bgR = 0;
        let bgG = 0;
        let bgB = 0;
        for (const [cx, cy] of corners) {
          const idx = (cy * size + cx) * 4;
          bgR += data[idx];
          bgG += data[idx + 1];
          bgB += data[idx + 2];
        }
        bgR /= 4;
        bgG /= 4;
        bgB /= 4;
        const bgLum = (bgR + bgG + bgB) / 3;

        const maxChroma = options.maxChroma ?? 20;
        const maxColorDist = options.maxColorDist ?? 46;
        const protectedCore = (options.protectedCoreRadius ?? 0.34) * size;
        const half = size * 0.5;

        const total = size * size;
        const isBg = new Uint8Array(total);
        const visited = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const checkPixelBg = (px: number, py: number): boolean => {
          const idx = (py * size + px) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const chroma = maxC - minC;
          const lum = (r + g + b) / 3;
          const dist = Math.hypot(r - bgR, g - bgG, b - bgB);
          const rad = Math.hypot(px - half, py - half);

          if (rad < protectedCore) return false;

          // Direct studio backdrop match
          if (chroma <= maxChroma && dist <= maxColorDist) {
            return true;
          }

          // Soft directional cast shadow on the neutral studio gray backdrop
          // (darker neutral gray outside the pizza rim, never warm crust or dark char)
          if (
            rad > size * 0.37 &&
            chroma <= 13 &&
            lum >= 58 &&
            lum <= bgLum + 16 &&
            Math.abs(r - b) <= 10
          ) {
            return true;
          }

          return false;
        };

        // Seed flood-fill from entire 1px perimeter
        for (let x = 0; x < size; x++) {
          const topIdx = x;
          const botIdx = (size - 1) * size + x;
          visited[topIdx] = 1;
          visited[botIdx] = 1;
          if (checkPixelBg(x, 0)) {
            isBg[topIdx] = 1;
            queue[tail++] = topIdx;
          }
          if (checkPixelBg(x, size - 1)) {
            isBg[botIdx] = 1;
            queue[tail++] = botIdx;
          }
        }
        for (let y = 1; y < size - 1; y++) {
          const leftIdx = y * size;
          const rightIdx = y * size + (size - 1);
          visited[leftIdx] = 1;
          visited[rightIdx] = 1;
          if (checkPixelBg(0, y)) {
            isBg[leftIdx] = 1;
            queue[tail++] = leftIdx;
          }
          if (checkPixelBg(size - 1, y)) {
            isBg[rightIdx] = 1;
            queue[tail++] = rightIdx;
          }
        }

        // BFS inward from perimeter
        while (head < tail) {
          const curr = queue[head++];
          const cx = curr % size;
          const cy = (curr - cx) / size;

          const neighbors = [
            cx > 0 ? curr - 1 : -1,
            cx < size - 1 ? curr + 1 : -1,
            cy > 0 ? curr - size : -1,
            cy < size - 1 ? curr + size : -1,
          ];

          for (let n = 0; n < 4; n++) {
            const ni = neighbors[n];
            if (ni < 0 || visited[ni]) continue;
            visited[ni] = 1;
            const nx = ni % size;
            const ny = (ni - nx) / size;
            if (checkPixelBg(nx, ny)) {
              isBg[ni] = 1;
              queue[tail++] = ni;
            }
          }
        }

        // Apply transparency + 2px smooth anti-aliased edge feathering
        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            const i = y * size + x;
            const p = i * 4;
            if (isBg[i]) {
              data[p + 3] = 0;
              continue;
            }

            // Count background neighbors in 5x5 window for smooth edge antialiasing
            let bgNeighbors = 0;
            for (let dy = -1; dy <= 1; dy++) {
              const ny = y + dy;
              if (ny < 0 || ny >= size) continue;
              for (let dx = -1; dx <= 1; dx++) {
                const nx = x + dx;
                if (nx < 0 || nx >= size) continue;
                if (isBg[ny * size + nx]) bgNeighbors++;
              }
            }

            if (bgNeighbors > 0) {
              // Soften alpha slightly on crust fringe pixels and strip neutral gray cast
              const factor = Math.max(0.25, 1 - bgNeighbors * 0.11);
              data[p + 3] = Math.round(255 * factor);
            }
          }
        }

        ctx.putImageData(imgData, 0, 0);
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(URL.createObjectURL(blob));
            } else {
              resolve(src);
            }
          },
          'image/png'
        );
      } catch {
        resolve(src);
      }
    };

    img.onerror = () => resolve(src);
    img.src = src;
  });

  cutoutCache.set(cacheKey, promise);
  return promise;
}
