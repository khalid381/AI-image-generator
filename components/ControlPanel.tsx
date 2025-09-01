
import React from 'react';
import type { GenerationOptions } from '../types';
import { MODELS, LEGACY_PRESETS, STYLES, GENERATION_MODES, ASPECT_RATIOS } from '../constants';

// --- Reusable Sub-components defined in the same file for simplicity ---

interface ToggleProps {
  label: string;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

const Toggle: React.FC<ToggleProps> = ({ label, enabled, onChange }) => (
  <div className="flex items-center justify-between">
    <span className="font-medium text-gray-300">{label}</span>
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-800 ${
        enabled ? 'bg-indigo-600' : 'bg-gray-600'
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
          enabled ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  </div>
);

interface ControlPanelProps {
  options: GenerationOptions;
  setOptions: React.Dispatch<React.SetStateAction<GenerationOptions>>;
  onGenerate: () => void;
  isLoading: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ options, setOptions, onGenerate, isLoading }) => {
  const handleOptionChange = <K extends keyof GenerationOptions,>(key: K, value: GenerationOptions[K]) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="w-full lg:w-[400px] bg-gray-800/50 backdrop-blur-sm p-6 rounded-r-2xl h-full overflow-y-auto flex flex-col space-y-6 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-gray-800">
      <h2 className="text-2xl font-bold text-white">Image Generation</h2>
      
      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">Image description</label>
        <textarea
          id="prompt"
          rows={4}
          className="w-full bg-gray-700 border border-gray-600 rounded-md p-2.5 text-white placeholder-gray-400 focus:ring-indigo-500 focus:border-indigo-500 transition"
          placeholder="e.g., A majestic lion wearing a crown, cinematic lighting"
          value={options.prompt}
          onChange={(e) => handleOptionChange('prompt', e.target.value)}
        />
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-300">Models and presets</h3>
        <div className="grid grid-cols-2 gap-2">
          {MODELS.map(model => (
            <button
              key={model.id}
              onClick={() => handleOptionChange('model', model.id)}
              className={`px-3 py-2 text-sm font-medium rounded-md transition ${
                options.model === model.id ? 'bg-indigo-600 text-white' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {model.name}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-300">Legacy</h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
          {LEGACY_PRESETS.map(preset => (
            <button
              key={preset.id}
              onClick={() => handleOptionChange('legacyPreset', preset.id)}
              className={`px-3 py-2 text-sm rounded-md transition ${
                options.legacyPreset === preset.id ? 'bg-indigo-600 text-white' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>
      
      <Toggle label="Prompt enhancer" enabled={options.enhancePrompt} onChange={(val) => handleOptionChange('enhancePrompt', val)} />

      <div>
        <label htmlFor="style" className="block text-sm font-medium text-gray-300 mb-2">Style</label>
        <select
          id="style"
          value={options.style}
          onChange={(e) => handleOptionChange('style', e.target.value as GenerationOptions['style'])}
          className="w-full bg-gray-700 border border-gray-600 rounded-md p-2.5 text-white focus:ring-indigo-500 focus:border-indigo-500 transition"
        >
          {STYLES.map(style => <option key={style} value={style} className="capitalize">{style.charAt(0).toUpperCase() + style.slice(1)}</option>)}
        </select>
      </div>

      <div>
        <h3 className="font-semibold text-gray-300 mb-2">Generation mode</h3>
        <div className="flex bg-gray-700 rounded-md p-1 space-x-1">
          {GENERATION_MODES.map(mode => (
            <button
              key={mode.id}
              onClick={() => handleOptionChange('generationMode', mode.id)}
              className={`w-full py-2 text-sm font-semibold rounded-md transition ${
                options.generationMode === mode.id ? 'bg-indigo-600 text-white' : 'hover:bg-gray-600'
              }`}
            >
              {mode.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-300 mb-2">Image dimensions</h3>
        <div className="grid grid-cols-4 gap-2">
          {ASPECT_RATIOS.map(ratio => (
            <button
              key={ratio.id}
              onClick={() => handleOptionChange('aspectRatio', ratio.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-md transition h-16 ${
                options.aspectRatio === ratio.id ? 'bg-indigo-600 text-white' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              <div className="h-6 w-6">{ratio.icon}</div>
              <span className="text-xs mt-1">{ratio.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="numImages" className="block text-sm font-medium text-gray-300 mb-2">Number of images: <span className="font-bold text-indigo-400">{options.numImages}</span></label>
        <input
          id="numImages"
          type="range"
          min="1"
          max="5"
          step="1"
          value={options.numImages}
          onChange={(e) => handleOptionChange('numImages', parseInt(e.target.value, 10))}
          className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-indigo-500"
        />
      </div>

      <div className="pt-4 mt-auto">
        <button
          onClick={onGenerate}
          disabled={isLoading || !options.prompt.trim()}
          className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            'Generate'
          )}
        </button>
      </div>
    </div>
  );
};
