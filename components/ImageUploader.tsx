"use client";

import { useState, useCallback } from "react";
import { UploadCloud, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  onUpload: (file: File) => void;
  className?: string;
}

export function ImageUploader({ onUpload, className }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file && file.type.startsWith("image/")) {
        onUpload(file);
      }
    },
    [onUpload]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file && file.type.startsWith("image/")) {
        onUpload(file);
      }
    },
    [onUpload]
  );

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl transition-colors",
        isDragging
          ? "border-zinc-900 bg-zinc-50"
          : "border-zinc-300 bg-white hover:bg-zinc-50",
        className
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept="image/*"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        onChange={handleFileChange}
      />
      <div className="flex flex-col items-center justify-center space-y-4 text-center">
        <div className="p-4 bg-zinc-100 rounded-full">
          <UploadCloud className="w-8 h-8 text-zinc-600" />
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-900">
            Clique para enviar ou arraste e solte
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            SVG, PNG, JPG ou GIF (máx. 10MB)
          </p>
        </div>
      </div>
    </div>
  );
}
