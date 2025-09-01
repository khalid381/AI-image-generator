
import React, { useState } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { ImageDisplay } from './components/ImageDisplay';
import { generateImages } from './services/geminiService';
import type { GenerationOptions } from './types';

const App: React.FC = () => {
  const [options, setOptions] = useState<GenerationOptions>({
    prompt: '',
    model: 'lucid_origin',
    legacyPreset: 'none',
    enhancePrompt: true,
    style: 'cinematic',
    generationMode: 'fast',
    aspectRatio: '1:1',
    numImages: 1,
  });

  const [generatedImages, setGeneratedImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!options.prompt.trim()) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const images = await generateImages(options);
      setGeneratedImages(images);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen w-full flex flex-col lg:flex-row bg-gray-900 bg-cover bg-center"
      style={{ backgroundImage: "url('https://picsum.photos/seed/background/1920/1080')" }}
    >
      <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-lg"></div>
      <div className="relative flex flex-col lg:flex-row w-full h-full min-h-screen">
        <ControlPanel
          options={options}
          setOptions={setOptions}
          onGenerate={handleGenerate}
          isLoading={isLoading}
        />
        <ImageDisplay
          images={generatedImages}
          isLoading={isLoading}
          error={error}
          numImagesToLoad={options.numImages}
        />
      </div>
    </div>
  );
};

export default App;
