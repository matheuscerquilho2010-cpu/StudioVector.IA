"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { Hexagon, ArrowLeft } from "lucide-react";
import { ImageUploader } from "@/components/ImageUploader";
import { VectorPreview } from "@/components/VectorPreview";
import { SettingsPanel } from "@/components/SettingsPanel";
import { ProcessingLoader } from "@/components/ProcessingLoader";
import { vectorizeImage, VectorizeOptions } from "@/lib/vectorize";
import { extractDominantColors, removeColorsFromImage } from "@/lib/color-utils";

export default function ToolPage() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [baseVectorImageUrl, setBaseVectorImageUrl] = useState<string | null>(null);
  const [vectorImageUrl, setVectorImageUrl] = useState<string | null>(null);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const [extractedColors, setExtractedColors] = useState<string[]>([]);
  const [removedColors, setRemovedColors] = useState<string[]>([]);

  const [options, setOptions] = useState<VectorizeOptions>({
    colorMode: "color",
    numberOfColors: 16,
    smoothingLevel: 50,
    removeBackground: false,
    upscale: false,
    outputFormat: "svg",
  });

  const handleUpload = useCallback((file: File) => {
    setOriginalFile(file);
    const url = URL.createObjectURL(file);
    setOriginalImageUrl(url);
    setBaseVectorImageUrl(null);
    setVectorImageUrl(null); // Reset vector preview when new image is uploaded
    setExtractedColors([]);
    setRemovedColors([]);
  }, []);

  const handleProcess = useCallback(async () => {
    if (!originalFile || !originalImageUrl) return;
    
    setIsProcessing(true);
    setProgress(0);
    
    try {
      const resultUrl = await vectorizeImage(originalFile, options, (p) => {
        setProgress(p);
      });
      setBaseVectorImageUrl(resultUrl);
      setVectorImageUrl(resultUrl);
      
      // Extract colors after vectorization from the RESULT image
      const colors = await extractDominantColors(resultUrl, options.numberOfColors);
      setExtractedColors(colors);
      setRemovedColors([]);
    } catch (error) {
      console.error("Vectorization failed:", error);
      // Handle error (e.g., show toast)
    } finally {
      setIsProcessing(false);
    }
  }, [originalFile, originalImageUrl, options]);

  const handleToggleColor = useCallback(async (color: string) => {
    if (!baseVectorImageUrl) return;
    
    setRemovedColors((prev) => {
      const newRemoved = prev.includes(color)
        ? prev.filter((c) => c !== color)
        : [...prev, color];
      
      // Update the vector preview image with removed colors
      removeColorsFromImage(baseVectorImageUrl, newRemoved).then((newUrl) => {
        setVectorImageUrl(newUrl);
      });
      
      return newRemoved;
    });
  }, [baseVectorImageUrl]);

  const handleRemoveAllColors = useCallback(async () => {
    if (!baseVectorImageUrl) return;
    
    setRemovedColors(extractedColors);
    
    // Update the vector preview image with all colors removed
    removeColorsFromImage(baseVectorImageUrl, extractedColors).then((newUrl) => {
      setVectorImageUrl(newUrl);
    });
  }, [baseVectorImageUrl, extractedColors]);

  const handleDownload = useCallback((format: "svg" | "png" | "zip") => {
    if (!vectorImageUrl) return;
    
    // In a real app, we would download the actual file.
    // Here we just trigger a download of the mock URL.
    const a = document.createElement("a");
    a.href = vectorImageUrl;
    a.download = `vectorized-image.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }, [vectorImageUrl]);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-900 font-sans">
      {/* Tool Header */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-zinc-500 hover:text-zinc-900 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div className="h-4 w-px bg-zinc-200" />
            <Link href="/" className="flex items-center space-x-2">
              <Hexagon className="w-5 h-5 text-zinc-900 fill-zinc-900" />
              <span className="text-lg font-bold tracking-tight text-zinc-900">
                Área de Trabalho Vectorify
              </span>
            </Link>
          </div>
          <div className="text-sm font-medium text-zinc-500">
            {originalFile ? originalFile.name : "Nenhuma imagem selecionada"}
          </div>
        </div>
      </header>

      {/* Main Tool Area */}
      <main className="flex-1 container mx-auto p-4 md:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-8rem)] min-h-[600px]">
          
          {/* Left / Center: Preview Area */}
          <div className="lg:col-span-8 xl:col-span-9 flex flex-col space-y-4 h-full">
            {!originalImageUrl ? (
              <div className="flex-1 flex items-center justify-center bg-white border border-zinc-200 rounded-xl shadow-sm p-8">
                <div className="max-w-md w-full">
                  <ImageUploader onUpload={handleUpload} />
                </div>
              </div>
            ) : isProcessing ? (
              <div className="flex-1 bg-white border border-zinc-200 rounded-xl shadow-sm p-4">
                <ProcessingLoader progress={progress} />
              </div>
            ) : (
              <div className="flex-1 bg-white border border-zinc-200 rounded-xl shadow-sm p-4 relative">
                <VectorPreview 
                  originalImage={originalImageUrl} 
                  vectorImage={vectorImageUrl} 
                />
                
                {/* Floating action to upload new image */}
                <div className="absolute top-6 left-6 z-20">
                  <label className="cursor-pointer inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-zinc-200 bg-white hover:bg-zinc-100 hover:text-zinc-900 h-9 px-3 shadow-sm">
                    Enviar Nova Imagem
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file && file.type.startsWith("image/")) {
                          handleUpload(file);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Right: Settings Panel */}
          <div className="lg:col-span-4 xl:col-span-3 h-full">
            <SettingsPanel 
              options={options}
              onChange={setOptions}
              onProcess={handleProcess}
              isProcessing={isProcessing}
              hasImage={!!originalImageUrl}
              isVectorized={!!vectorImageUrl}
              onDownload={handleDownload}
              extractedColors={extractedColors}
              removedColors={removedColors}
              onToggleColor={handleToggleColor}
              onRemoveAllColors={handleRemoveAllColors}
            />
          </div>
          
        </div>
      </main>
    </div>
  );
}
