"use client";

import { useCallback, useState } from "react";
import { Card } from "@/components/ui/card";

interface UploadDropzoneProps {
  onFileSelected: (file: File, previewUrl: string) => void;
  previewUrl: string | null;
}

export function UploadDropzone({
  onFileSelected,
  previewUrl,
}: UploadDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const url = URL.createObjectURL(file);
      onFileSelected(file, url);
    },
    [onFileSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  if (previewUrl) {
    return (
      <Card className="relative overflow-hidden rounded-xl border-border/40 bg-card/50">
        <div className="flex aspect-square items-center justify-center bg-[repeating-conic-gradient(#1a1a1a_0%_25%,#222_0%_50%)] bg-[length:20px_20px] p-6">
          <img
            src={previewUrl}
            alt="Uploaded product"
            className="max-h-full max-w-full object-contain drop-shadow-2xl"
          />
        </div>
        <button
          onClick={() => onFileSelected(null as unknown as File, "")}
          className="absolute right-3 top-3 rounded-full bg-background/80 p-1.5 text-muted-foreground backdrop-blur-sm transition-colors hover:text-foreground"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </Card>
    );
  }

  return (
    <Card
      className={`relative cursor-pointer rounded-xl border-2 border-dashed transition-all duration-200 ${
        isDragging
          ? "border-violet-500 bg-violet-500/5"
          : "border-border/60 bg-card/30 hover:border-border hover:bg-card/50"
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => document.getElementById("file-input")?.click()}
    >
      <div className="flex aspect-square flex-col items-center justify-center gap-4 p-8">
        <div className="rounded-2xl bg-muted/50 p-4">
          <svg
            className="h-8 w-8 text-muted-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
            />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-sm font-medium">
            Drop your product image here
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            PNG with transparency works best
          </p>
        </div>
      </div>
      <input
        id="file-input"
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />
    </Card>
  );
}
