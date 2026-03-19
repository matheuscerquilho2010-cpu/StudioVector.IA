"use client";

import { VectorizeOptions } from "@/lib/vectorize";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Wand2, X } from "lucide-react";
import { DownloadButtons } from "./DownloadButtons";
import { cn } from "@/lib/utils";

interface SettingsPanelProps {
  options: VectorizeOptions;
  onChange: (options: VectorizeOptions) => void;
  onProcess: () => void;
  isProcessing: boolean;
  hasImage: boolean;
  isVectorized: boolean;
  onDownload: (format: "svg" | "png" | "zip") => void;
  extractedColors?: string[];
  removedColors?: string[];
  onToggleColor?: (color: string) => void;
  onRemoveAllColors?: () => void;
}

export function SettingsPanel({
  options,
  onChange,
  onProcess,
  isProcessing,
  hasImage,
  isVectorized,
  onDownload,
  extractedColors = [],
  removedColors = [],
  onToggleColor,
  onRemoveAllColors,
}: SettingsPanelProps) {
  return (
    <div className="flex flex-col h-full space-y-6 p-6 bg-white border border-zinc-200 rounded-xl shadow-sm overflow-y-auto">
      <div>
        <h2 className="text-lg font-semibold text-zinc-900">Configurações</h2>
        <p className="text-sm text-zinc-500">Ajuste os parâmetros de vetorização</p>
      </div>

      <div className="space-y-6 flex-1">
        {/* Color Mode */}
        <div className="space-y-2">
          <Label>Modo de Cor</Label>
          <Select
            value={options.colorMode}
            onValueChange={(value: any) =>
              onChange({ ...options, colorMode: value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecionar modo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="color">Cores</SelectItem>
              <SelectItem value="black-and-white">Preto e Branco</SelectItem>
              <SelectItem value="grayscale">Tons de Cinza</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Number of Colors */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Cores ({options.numberOfColors})</Label>
          </div>
          <Slider
            value={[options.numberOfColors]}
            min={2}
            max={64}
            step={1}
            onValueChange={(value) =>
              onChange({ ...options, numberOfColors: value[0] })
            }
            disabled={options.colorMode === "black-and-white"}
          />
        </div>

        {/* Smoothing Level */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Suavização ({options.smoothingLevel})</Label>
          </div>
          <Slider
            value={[options.smoothingLevel]}
            min={0}
            max={100}
            step={1}
            onValueChange={(value) =>
              onChange({ ...options, smoothingLevel: value[0] })
            }
          />
        </div>

        {/* Remove Background */}
        <div className="flex items-center justify-between pt-2">
          <div className="space-y-0.5">
            <Label>Remover Fundo</Label>
            <p className="text-xs text-zinc-500">Remoção de fundo com IA (U-Net)</p>
          </div>
          <Switch
            checked={options.removeBackground}
            onCheckedChange={(checked) =>
              onChange({ ...options, removeBackground: checked })
            }
          />
        </div>

        {/* Upscale / Improve Quality */}
        <div className="flex items-center justify-between pt-2">
          <div className="space-y-0.5">
            <Label>Melhorar Qualidade</Label>
            <p className="text-xs text-zinc-500">Upscale com IA (2x resolução)</p>
          </div>
          <Switch
            checked={options.upscale}
            onCheckedChange={(checked) =>
              onChange({ ...options, upscale: checked })
            }
          />
        </div>

        {/* Extracted Colors Palette */}
        {isVectorized && extractedColors.length > 0 && (
          <div className="space-y-3 pt-4 border-t border-zinc-100">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Paleta de Cores</Label>
                <p className="text-xs text-zinc-500">Clique em uma cor para removê-la</p>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={onRemoveAllColors}
                className="h-8 text-xs text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Remover Todas
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {extractedColors.map((color) => {
                const isRemoved = removedColors.includes(color);
                return (
                  <button
                    key={color}
                    onClick={() => onToggleColor?.(color)}
                    className={cn(
                      "relative w-8 h-8 rounded-full border border-zinc-200 shadow-sm transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2",
                      isRemoved && "opacity-40 grayscale"
                    )}
                    style={{ backgroundColor: color }}
                    title={`Toggle ${color}`}
                  >
                    {isRemoved && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <X className="w-4 h-4 text-zinc-900 drop-shadow-md" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="pt-6 border-t border-zinc-100 space-y-4">
        {!isVectorized ? (
          <Button
            className="w-full"
            size="lg"
            onClick={onProcess}
            disabled={!hasImage || isProcessing}
          >
            {isProcessing ? (
              "Processando..."
            ) : (
              <>
                <Wand2 className="w-4 h-4 mr-2" />
                Vetorizar Imagem
              </>
            )}
          </Button>
        ) : (
          <DownloadButtons
            onDownload={onDownload}
            onReprocess={onProcess}
            isProcessing={isProcessing}
          />
        )}
      </div>
    </div>
  );
}
