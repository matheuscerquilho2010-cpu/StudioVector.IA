import { removeBackground } from '@imgly/background-removal';

export type VectorizeOptions = {
  colorMode: "color" | "black-and-white" | "grayscale";
  numberOfColors: number;
  smoothingLevel: number;
  removeBackground: boolean;
  upscale: boolean;
  outputFormat: "svg" | "png";
};

export async function vectorizeImage(
  file: File,
  options: VectorizeOptions,
  onProgress?: (progress: number) => void
): Promise<string> {
  return new Promise(async (resolve, reject) => {
    try {
      let sourceUrl = URL.createObjectURL(file);
      
      if (options.removeBackground) {
        if (onProgress) onProgress(5);
        // Run U-Net based background removal
        const bgRemovedBlob = await removeBackground(file);
        sourceUrl = URL.createObjectURL(bgRemovedBlob);
      }

      const img = new Image();
      img.onload = async () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Could not get canvas context"));

        // Scale down slightly if the image is huge to ensure processing doesn't freeze
        // Or upscale if requested
        const MAX_DIM = options.upscale ? 2400 : 1200;
        let width = img.width;
        let height = img.height;
        
        if (options.upscale) {
          width *= 2;
          height *= 2;
        }

        if (width > height && width > MAX_DIM) {
          height *= MAX_DIM / width;
          width = MAX_DIM;
        } else if (height > MAX_DIM) {
          width *= MAX_DIM / height;
          height = MAX_DIM;
        }

        canvas.width = width;
        canvas.height = height;
        
        // High quality smoothing for upscaling
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        
        ctx.drawImage(img, 0, 0, width, height);

        const imageData = ctx.getImageData(0, 0, width, height);
        const data = imageData.data;

        if (onProgress) onProgress(15);

        // 1. Collect a sample of pixels to find the palette using K-means
        const samples: {r: number, g: number, b: number}[] = [];
        const step = Math.max(1, Math.floor(data.length / 4 / 10000));
        for (let i = 0; i < data.length; i += 4 * step) {
          if (data[i + 3] >= 128) {
            samples.push({ r: data[i], g: data[i + 1], b: data[i + 2] });
          }
        }

        if (onProgress) onProgress(25);

      const k = Math.max(2, options.numberOfColors);
      let sortedColors: {r: number, g: number, b: number}[] = [];

      if (samples.length > 0) {
        // K-means++ initialization
        sortedColors.push({ ...samples[Math.floor(Math.random() * samples.length)] });
        
        for (let i = 1; i < k; i++) {
          let sumDist = 0;
          const distances = new Float32Array(samples.length);
          
          for (let j = 0; j < samples.length; j++) {
            const p = samples[j];
            let minDist = Infinity;
            for (const c of sortedColors) {
              const dist = (p.r - c.r) ** 2 + (p.g - c.g) ** 2 + (p.b - c.b) ** 2;
              if (dist < minDist) minDist = dist;
            }
            distances[j] = minDist;
            sumDist += minDist;
          }
          
          let target = Math.random() * sumDist;
          let selected = samples.length - 1;
          for (let j = 0; j < samples.length; j++) {
            target -= distances[j];
            if (target <= 0) {
              selected = j;
              break;
            }
          }
          sortedColors.push({ ...samples[selected] });
        }

        if (onProgress) onProgress(30);

        // K-means iterations
        const maxIterations = 10;
        for (let iter = 0; iter < maxIterations; iter++) {
          const clusters: {r: number, g: number, b: number}[][] = Array.from({ length: k }, () => []);
          
          for (const p of samples) {
            let minDist = Infinity;
            let bestCluster = 0;
            for (let i = 0; i < k; i++) {
              const c = sortedColors[i];
              const dist = (p.r - c.r) ** 2 + (p.g - c.g) ** 2 + (p.b - c.b) ** 2;
              if (dist < minDist) {
                minDist = dist;
                bestCluster = i;
              }
            }
            clusters[bestCluster].push(p);
          }

          let changed = false;
          for (let i = 0; i < k; i++) {
            const cluster = clusters[i];
            if (cluster.length === 0) continue;
            
            let sumR = 0, sumG = 0, sumB = 0;
            for (const p of cluster) {
              sumR += p.r;
              sumG += p.g;
              sumB += p.b;
            }
            
            const newR = Math.round(sumR / cluster.length);
            const newG = Math.round(sumG / cluster.length);
            const newB = Math.round(sumB / cluster.length);
            
            if (sortedColors[i].r !== newR || sortedColors[i].g !== newG || sortedColors[i].b !== newB) {
              changed = true;
              sortedColors[i] = { r: newR, g: newG, b: newB };
            }
          }
          
          if (!changed) break;
        }
      }

      if (options.colorMode === "black-and-white") {
        sortedColors.length = 0;
        sortedColors.push({ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 });
      } else if (options.colorMode === "grayscale") {
        for (let c of sortedColors) {
          const gray = Math.round(0.299 * c.r + 0.587 * c.g + 0.114 * c.b);
          c.r = c.g = c.b = gray;
        }
      }

      if (onProgress) onProgress(50);

      // 3. Map all pixels to the closest palette color
      // To speed up, we can cache the closest color for each exact RGB seen
      const cache = new Map<number, {r: number, g: number, b: number}>();

      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] < 128) {
          data[i + 3] = 0;
          continue;
        }

        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const key = (r << 16) | (g << 8) | b;

        let closest = cache.get(key);
        if (!closest) {
          let minDist = Infinity;
          for (const pc of sortedColors) {
            const dist = (r - pc.r) ** 2 + (g - pc.g) ** 2 + (b - pc.b) ** 2;
            if (dist < minDist) {
              minDist = dist;
              closest = pc;
            }
          }
          if (closest) cache.set(key, closest);
        }

        if (closest) {
          data[i] = closest.r;
          data[i + 1] = closest.g;
          data[i + 2] = closest.b;
          data[i + 3] = 255; // Make fully opaque
        }
      }

      if (onProgress) onProgress(90);

      ctx.putImageData(imageData, 0, 0);
      
      if (onProgress) onProgress(100);
      resolve(canvas.toDataURL("image/png"));
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = sourceUrl;
    } catch (err) {
      reject(err);
    }
  });
}
