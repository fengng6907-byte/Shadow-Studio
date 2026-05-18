"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface PreviewCanvasProps {
  renderedUrl: string | null;
  isGenerating: boolean;
  sourceUrl: string | null;
}

export function PreviewCanvas({
  renderedUrl,
  isGenerating,
  sourceUrl,
}: PreviewCanvasProps) {
  const handleDownload = async () => {
    if (!renderedUrl) return;
    const response = await fetch(renderedUrl);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shadowstudio-render-${Date.now()}.png`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isGenerating) {
    return (
      <Card className="flex aspect-[4/3] items-center justify-center rounded-xl border-border/40 bg-card/30">
        <div className="flex flex-col items-center gap-4">
          <div className="relative h-12 w-12">
            <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-violet-500" />
            <div className="absolute inset-1 animate-spin rounded-full border-2 border-transparent border-b-indigo-400" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium">Generating scene...</p>
            <p className="mt-1 text-xs text-muted-foreground">
              This usually takes 10-20 seconds
            </p>
          </div>
        </div>
      </Card>
    );
  }

  if (renderedUrl) {
    return (
      <Card className="group relative overflow-hidden rounded-xl border-border/40 bg-card/30">
        <div className="flex aspect-[4/3] items-center justify-center bg-[repeating-conic-gradient(#1a1a1a_0%_25%,#222_0%_50%)] bg-[length:20px_20px] p-4">
          <img
            src={renderedUrl}
            alt="Generated studio scene"
            className="max-h-full max-w-full rounded-md object-contain shadow-2xl"
          />
        </div>
        <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            size="sm"
            variant="secondary"
            onClick={handleDownload}
            className="rounded-full bg-background/80 backdrop-blur-sm"
          >
            <svg className="mr-1.5 h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Download
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="flex aspect-[4/3] items-center justify-center rounded-xl border-border/40 bg-card/30">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="rounded-2xl bg-muted/30 p-4">
          <svg
            className="h-8 w-8 text-muted-foreground/50"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
            />
          </svg>
        </div>
        <div>
          <p className="text-sm text-muted-foreground">
            {sourceUrl
              ? "Select a preset and click Generate"
              : "Upload a product image to get started"}
          </p>
        </div>
      </div>
    </Card>
  );
}
