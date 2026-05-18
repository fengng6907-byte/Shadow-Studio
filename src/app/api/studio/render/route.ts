import { NextRequest, NextResponse } from "next/server";
import { createClient, createServiceClient } from "@/lib/supabase/server";
import { createFalClient } from "@fal-ai/client";

function getFal() {
  return createFalClient({ credentials: process.env.FAL_KEY });
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { sourceImageUrl, prompt, negativePrompt, preset, productName } =
      await request.json();

    if (!sourceImageUrl || !prompt) {
      return NextResponse.json(
        { error: "sourceImageUrl and prompt are required" },
        { status: 400 }
      );
    }

    const serviceClient = createServiceClient();

    const { data: profile, error: profileError } = await serviceClient
      .from("profiles")
      .select("credits")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json(
        { error: "Profile not found" },
        { status: 404 }
      );
    }

    if (profile.credits < 1) {
      return NextResponse.json(
        { error: "Insufficient credits" },
        { status: 402 }
      );
    }

    const fal = getFal();
    const result = await fal.subscribe("fal-ai/flux/inpainting", {
      input: {
        image_url: sourceImageUrl,
        prompt,
        negative_prompt: negativePrompt || "",
      },
    });

    const renderedImageUrl = (result.data as Record<string, unknown>)?.images
      ? ((result.data as Record<string, unknown>).images as Array<{ url: string }>)[0]?.url
      : null;

    if (!renderedImageUrl) {
      return NextResponse.json(
        { error: "Image generation failed" },
        { status: 500 }
      );
    }

    // Atomically deduct credit and log scene
    const { error: deductError } = await serviceClient.rpc("deduct_credit", {
      p_user_id: user.id,
    });

    if (deductError) {
      // Fallback: direct update if RPC doesn't exist yet
      await serviceClient
        .from("profiles")
        .update({ credits: profile.credits - 1 })
        .eq("id", user.id);
    }

    await serviceClient.from("studio_scenes").insert({
      user_id: user.id,
      product_name: productName || "Untitled",
      source_image_url: sourceImageUrl,
      rendered_image_url: renderedImageUrl,
      selected_preset: preset || "custom",
    });

    return NextResponse.json({
      renderedImageUrl,
      creditsRemaining: profile.credits - 1,
    });
  } catch (error) {
    console.error("Render error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
