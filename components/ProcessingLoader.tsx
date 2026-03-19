"use client";

import { Loader2 } from "lucide-react";

interface ProcessingLoaderProps {
  progress: number;
}

export function ProcessingLoader({ progress }: ProcessingLoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full min-h-[400px] bg-zinc-50 rounded-xl border border-zinc-200">
      <Loader2 className="w-12 h-12 text-zinc-900 animate-spin mb-6" />
      <h3 className="text-lg font-semibold text-zinc-900 mb-2">
        Vetorizando Imagem...
      </h3>
      <div className="w-64 h-2 bg-zinc-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-zinc-900 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-sm text-zinc-500 mt-3">{Math.round(progress)}% concluído</p>
    </div>
  );
}
