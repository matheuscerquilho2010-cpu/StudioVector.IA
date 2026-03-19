"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface DownloadButtonsProps {
  onDownload: (format: "svg" | "png" | "zip") => void;
  onReprocess: () => void;
  isProcessing: boolean;
}

export function DownloadButtons({
  onDownload,
  onReprocess,
  isProcessing,
}: DownloadButtonsProps) {
  return (
    <div className="space-y-3">
      <Button
        className="w-full"
        size="lg"
        onClick={() => onDownload("svg")}
      >
        <Download className="w-4 h-4 mr-2" />
        Baixar SVG
      </Button>
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          onClick={() => onDownload("png")}
        >
          PNG
        </Button>
        <Button
          variant="outline"
          onClick={() => onDownload("zip")}
        >
          ZIP
        </Button>
      </div>
      <Button
        variant="ghost"
        className="w-full"
        onClick={onReprocess}
        disabled={isProcessing}
      >
        Reprocessar
      </Button>
    </div>
  );
}
