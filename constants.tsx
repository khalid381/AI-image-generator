
import React from 'react';
import type { Model, LegacyPreset, Style, GenerationMode, AspectRatio } from './types';

export const MODELS: { id: Model; name: string }[] = [
  { id: 'lucid_origin', name: 'Lucid Origin' },
  { id: 'gpt_image', name: 'GPT Image' },
  { id: 'google_image', name: 'Google Image' },
  { id: 'flux_1', name: 'Flux 1' },
];

export const LEGACY_PRESETS: { id: LegacyPreset; name: string }[] = [
  { id: 'anime', name: 'Anime' },
  { id: 'cinematic', name: 'Cinematic' },
  { id: 'concept_art', name: 'Concept Art' },
  { id: 'graphic_design', name: 'Graphic Design' },
  { id: 'photography', name: 'Photography' },
];

export const STYLES: Style[] = ['cinematic', 'dynamic', 'films', 'history', 'kids', 'portrait'];

export const GENERATION_MODES: { id: GenerationMode; name: string }[] = [
  { id: 'fast', name: 'Fast' },
  { id: 'ultra', name: 'Ultra' },
];

export const ASPECT_RATIOS: { id: AspectRatio; name: string; icon: JSX.Element }[] = [
  { id: '2:3', name: '2:3', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="7" y="4" width="10" height="16" rx="1"/></svg> },
  { id: '1:1', name: '1:1', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="5" width="14" height="14" rx="1"/></svg> },
  { id: '16:9', name: '16:9', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="7" width="18" height="10" rx="1"/></svg> },
  { id: '9:16', name: '9:16', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="3" width="8" height="18" rx="1"/></svg> },
];
