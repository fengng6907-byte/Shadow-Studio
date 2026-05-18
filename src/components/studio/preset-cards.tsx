"use client";

import { Card } from "@/components/ui/card";
import { STUDIO_PRESETS, type StudioPreset } from "@/lib/presets";

interface PresetCardsProps {
  selectedPreset: string | null;
  onSelect: (preset: StudioPreset) => void;
}

const PRESET_COLORS: Record<string, string> = {
  "nordic-wood": "from-amber-900/40 to-orange-900/20",
  "luxury-marble": "from-slate-300/30 to-gray-100/10",
  "dark-moody": "from-gray-900/60 to-black/40",
  "botanical-garden": "from-emerald-900/40 to-green-800/20",
  "gradient-studio": "from-pink-500/20 to-violet-500/20",
  "concrete-urban": "from-stone-700/30 to-gray-600/20",
};

export function PresetCards({ selectedPreset, onSelect }: PresetCardsProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Scene Presets
      </h3>
      <div className="grid grid-cols-2 gap-2.5">
        {STUDIO_PRESETS.map((preset) => (
          <Card
            key={preset.id}
            className={`group cursor-pointer overflow-hidden rounded-lg border transition-all duration-200 ${
              selectedPreset === preset.id
                ? "border-violet-500 ring-1 ring-violet-500/30"
                : "border-border/40 hover:border-border/80"
            }`}
            onClick={() => onSelect(preset)}
          >
            <div
              className={`flex h-20 items-end bg-gradient-to-br p-2.5 ${
                PRESET_COLORS[preset.id] || "from-gray-800/40 to-gray-700/20"
              }`}
            >
              <span className="text-[11px] font-medium leading-tight">
                {preset.name}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
