"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Header } from "./header";
import { UploadDropzone } from "./upload-dropzone";
import { PresetCards } from "./preset-cards";
import { PreviewCanvas } from "./preview-canvas";
import { AuthGate } from "./auth-gate";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { StudioPreset } from "@/lib/presets";
import type { User } from "@supabase/supabase-js";

export function Workspace() {
  const supabase = createClient();

  const [user, setUser] = useState<User | null>(null);
  const [credits, setCredits] = useState(0);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourcePreviewUrl, setSourcePreviewUrl] = useState<string | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<StudioPreset | null>(
    null
  );
  const [productName, setProductName] = useState("");

  const [renderedUrl, setRenderedUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProfile = useCallback(
    async (userId: string) => {
      const { data } = await supabase
        .from("profiles")
        .select("credits")
        .eq("id", userId)
        .single();
      if (data) setCredits(data.credits);
    },
    [supabase]
  );

  useEffect(() => {
    const init = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
      if (user) await fetchProfile(user.id);
      setLoading(false);
    };
    init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) await fetchProfile(currentUser.id);
      else setCredits(0);
    });

    return () => subscription.unsubscribe();
  }, [supabase, fetchProfile]);

  const handleTopUp = async () => {
    setCheckoutLoading(true);
    try {
      const res = await fetch("/api/stripe/checkout", { method: "POST" });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else setError(data.error || "Failed to create checkout session");
    } catch {
      setError("Network error");
    }
    setCheckoutLoading(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setCredits(0);
  };

  const handleFileSelected = (file: File, previewUrl: string) => {
    if (!previewUrl) {
      setSourceFile(null);
      setSourcePreviewUrl(null);
      setRenderedUrl(null);
      return;
    }
    setSourceFile(file);
    setSourcePreviewUrl(previewUrl);
    setRenderedUrl(null);
  };

  const handleGenerate = async () => {
    if (!sourceFile || !selectedPreset) return;

    setIsGenerating(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", sourceFile);
      const uploadRes = await fetch("/api/fal/proxy", {
        method: "PUT",
        body: formData,
      });

      let sourceImageUrl = sourcePreviewUrl;
      if (uploadRes.ok) {
        const uploadData = await uploadRes.json();
        if (uploadData.url) sourceImageUrl = uploadData.url;
      }

      const res = await fetch("/api/studio/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourceImageUrl,
          prompt: selectedPreset.prompt,
          negativePrompt: selectedPreset.negativePrompt,
          preset: selectedPreset.id,
          productName: productName || "Untitled",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Generation failed");
        return;
      }

      setRenderedUrl(data.renderedImageUrl);
      setCredits(data.creditsRemaining);
    } catch {
      setError("Network error during generation");
    } finally {
      setIsGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-transparent border-t-violet-500" />
      </div>
    );
  }

  if (!user) return <AuthGate />;

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        credits={credits}
        email={user.email ?? null}
        onTopUp={handleTopUp}
        onSignOut={handleSignOut}
        loading={checkoutLoading}
      />

      <main className="mx-auto flex w-full max-w-screen-2xl flex-1 gap-6 p-6">
        {/* Left Panel — Controls */}
        <div className="flex w-[380px] shrink-0 flex-col gap-5">
          <div>
            <h2 className="mb-1 text-sm font-semibold">Product Image</h2>
            <p className="mb-3 text-xs text-muted-foreground">
              Upload a transparent PNG of your product
            </p>
            <UploadDropzone
              onFileSelected={handleFileSelected}
              previewUrl={sourcePreviewUrl}
            />
          </div>

          <Separator className="bg-border/30" />

          {sourcePreviewUrl && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Product Name
                </label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g. Premium Headphones"
                  className="w-full rounded-lg border border-border/60 bg-background px-3 py-2 text-sm outline-none transition-colors focus:border-violet-500 focus:ring-1 focus:ring-violet-500/30"
                />
              </div>

              <PresetCards
                selectedPreset={selectedPreset?.id ?? null}
                onSelect={setSelectedPreset}
              />

              <Button
                onClick={handleGenerate}
                disabled={
                  !selectedPreset || isGenerating || credits < 1
                }
                className="w-full rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 py-5 font-medium hover:from-violet-500 hover:to-indigo-500 disabled:opacity-40"
              >
                {isGenerating
                  ? "Generating..."
                  : credits < 1
                    ? "No Credits — Top Up"
                    : `Generate Scene (1 credit)`}
              </Button>

              {error && (
                <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">
                  {error}
                </p>
              )}
            </>
          )}
        </div>

        {/* Right Panel — Preview */}
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Studio Preview</h2>
            {renderedUrl && (
              <span className="text-xs text-muted-foreground">
                {selectedPreset?.name}
              </span>
            )}
          </div>
          <PreviewCanvas
            renderedUrl={renderedUrl}
            isGenerating={isGenerating}
            sourceUrl={sourcePreviewUrl}
          />
        </div>
      </main>
    </div>
  );
}
