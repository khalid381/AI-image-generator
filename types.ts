
export type Model = 'lucid_origin' | 'gpt_image' | 'google_image' | 'flux_1';
export type LegacyPreset = 'none' | 'anime' | 'cinematic' | 'concept_art' | 'graphic_design' | 'photography';
export type Style = 'cinematic' | 'dynamic' | 'films' | 'history' | 'kids' | 'portrait';
export type GenerationMode = 'fast' | 'ultra';
export type AspectRatio = '2:3' | '1:1' | '16:9' | '9:16';
export type GeminiAspectRatio = '3:4' | '1:1' | '16:9' | '9:16';

export interface GenerationOptions {
  prompt: string;
  model: Model;
  legacyPreset: LegacyPreset;
  enhancePrompt: boolean;
  style: Style;
  generationMode: GenerationMode;
  aspectRatio: AspectRatio;
  numImages: number;
}
