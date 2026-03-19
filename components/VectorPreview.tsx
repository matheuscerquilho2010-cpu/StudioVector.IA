"use client";

import Image from "next/image";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { ZoomIn, ZoomOut, Maximize } from "lucide-react";

interface VectorPreviewProps {
  originalImage: string | null;
  vectorImage: string | null;
}

export function VectorPreview({
  originalImage,
  vectorImage,
}: VectorPreviewProps) {
  if (!originalImage) {
    return (
      <div className="flex items-center justify-center w-full h-full min-h-[400px] bg-zinc-50 rounded-xl border border-zinc-200">
        <p className="text-zinc-500">Envie uma imagem para ver a prévia</p>
      </div>
    );
  }

  if (originalImage && !vectorImage) {
    return (
      <div className="relative w-full h-full min-h-[400px] bg-zinc-100 rounded-xl overflow-hidden">
        <Image
          src={originalImage}
          alt="Original"
          fill
          className="object-contain"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full h-full min-h-[400px]">
      {/* Original Image */}
      <div className="relative w-full h-full min-h-[300px] bg-zinc-100 rounded-xl overflow-hidden border border-zinc-200 group">
        <div className="absolute top-3 left-3 z-10 px-2 py-1 bg-black/60 text-white text-xs font-medium rounded backdrop-blur-sm">
          Original
        </div>
        <TransformWrapper initialScale={1} minScale={0.5} maxScale={8}>
          {({ zoomIn, zoomOut, resetTransform }) => (
            <>
              <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 bg-white/90 p-1 rounded-lg shadow-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => zoomIn()} className="p-1.5 hover:bg-zinc-100 rounded text-zinc-700" title="Aproximar">
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button onClick={() => zoomOut()} className="p-1.5 hover:bg-zinc-100 rounded text-zinc-700" title="Afastar">
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button onClick={() => resetTransform()} className="p-1.5 hover:bg-zinc-100 rounded text-zinc-700" title="Redefinir Zoom">
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
              <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full">
                <div className="relative w-full h-full">
                  <Image
                    src={originalImage}
                    alt="Original"
                    fill
                    className="object-contain"
                    draggable={false}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </TransformComponent>
            </>
          )}
        </TransformWrapper>
      </div>

      {/* Vectorized Image */}
      <div 
        className="relative w-full h-full min-h-[300px] rounded-xl overflow-hidden border border-zinc-200 group"
        style={{
          backgroundImage: 'conic-gradient(#e4e4e7 90deg, transparent 90deg 180deg, #e4e4e7 180deg 270deg, transparent 270deg 360deg)',
          backgroundSize: '16px 16px',
          backgroundPosition: '0 0, 8px 8px',
          backgroundColor: '#f4f4f5'
        }}
      >
        <div className="absolute top-3 left-3 z-10 px-2 py-1 bg-black/60 text-white text-xs font-medium rounded backdrop-blur-sm">
          Vetorizada
        </div>
        <TransformWrapper initialScale={1} minScale={0.5} maxScale={8}>
          {({ zoomIn, zoomOut, resetTransform }) => (
            <>
              <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1 bg-white/90 p-1 rounded-lg shadow-sm backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => zoomIn()} className="p-1.5 hover:bg-zinc-100 rounded text-zinc-700" title="Aproximar">
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button onClick={() => zoomOut()} className="p-1.5 hover:bg-zinc-100 rounded text-zinc-700" title="Afastar">
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button onClick={() => resetTransform()} className="p-1.5 hover:bg-zinc-100 rounded text-zinc-700" title="Redefinir Zoom">
                  <Maximize className="w-4 h-4" />
                </button>
              </div>
              <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full">
                <div className="relative w-full h-full">
                  <Image
                    src={vectorImage!}
                    alt="Vectorized"
                    fill
                    className="object-contain"
                    draggable={false}
                    referrerPolicy="no-referrer"
                  />
                </div>
              </TransformComponent>
            </>
          )}
        </TransformWrapper>
      </div>
    </div>
  );
}
