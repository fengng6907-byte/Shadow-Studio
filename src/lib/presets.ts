export interface StudioPreset {
  id: string;
  name: string;
  prompt: string;
  negativePrompt: string;
  thumbnail: string;
}

export const STUDIO_PRESETS: StudioPreset[] = [
  {
    id: "nordic-wood",
    name: "Nordic Minimalist Wood",
    prompt:
      "Product photography on a light Scandinavian oak wood surface, soft diffused natural light from the left, minimal clean background, warm neutral tones, professional studio lighting, 8k quality",
    negativePrompt: "cluttered, dark, busy background, text, watermark",
    thumbnail: "/presets/nordic-wood.svg",
  },
  {
    id: "luxury-marble",
    name: "Luxury Marble Base",
    prompt:
      "Product photography on a premium white Carrara marble surface with subtle grey veining, elegant luxury studio setting, soft rim lighting, clean reflections, high-end commercial photography, 8k quality",
    negativePrompt: "cheap, plastic, cluttered, text, watermark",
    thumbnail: "/presets/luxury-marble.svg",
  },
  {
    id: "dark-moody",
    name: "Dark Moody Studio",
    prompt:
      "Product photography on a dark matte black surface, dramatic studio lighting with single key light, deep shadows, cinematic mood, professional commercial shot, 8k quality",
    negativePrompt: "bright, overexposed, cluttered, text, watermark",
    thumbnail: "/presets/dark-moody.svg",
  },
  {
    id: "botanical-garden",
    name: "Botanical Garden",
    prompt:
      "Product photography surrounded by lush green tropical leaves and soft botanicals, natural earthy tones, organic aesthetic, soft dappled sunlight, editorial style, 8k quality",
    negativePrompt: "artificial, plastic plants, cluttered, text, watermark",
    thumbnail: "/presets/botanical.svg",
  },
  {
    id: "gradient-studio",
    name: "Gradient Studio",
    prompt:
      "Product photography floating on a smooth gradient background transitioning from soft pink to lavender, modern editorial style, clean diffused studio lighting, contemporary product shot, 8k quality",
    negativePrompt: "harsh shadows, cluttered, text, watermark, noisy",
    thumbnail: "/presets/gradient.svg",
  },
  {
    id: "concrete-urban",
    name: "Concrete Urban",
    prompt:
      "Product photography on a raw concrete surface with industrial aesthetic, urban minimal style, directional window light, modern architectural setting, 8k quality",
    negativePrompt: "colorful, busy, cluttered, text, watermark",
    thumbnail: "/presets/concrete.svg",
  },
];
