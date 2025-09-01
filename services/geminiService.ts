
import { GoogleGenAI } from "@google/genai";
import type { GenerationOptions, GeminiAspectRatio, AspectRatio } from './types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const mapAspectRatio = (ratio: AspectRatio): GeminiAspectRatio => {
  if (ratio === '2:3') return '3:4';
  return ratio as GeminiAspectRatio;
};

export const generateImages = async (options: GenerationOptions): Promise<string[]> => {
  try {
    // Construct a more descriptive prompt
    const promptParts = [
      options.prompt,
      options.legacyPreset !== 'none' ? options.legacyPreset : '',
      `${options.style} style`
    ];
    let finalPrompt = promptParts.filter(p => p).join(', ');

    if (options.enhancePrompt) {
      finalPrompt = `Breathtaking masterpiece, high resolution, cinematic photography of: ${finalPrompt}`;
    }

    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: finalPrompt,
      config: {
        numberOfImages: options.numImages,
        outputMimeType: 'image/png',
        aspectRatio: mapAspectRatio(options.aspectRatio),
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      return response.generatedImages.map(img => `data:image/png;base64,${img.image.imageBytes}`);
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error generating images:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate images. ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating images.");
  }
};
