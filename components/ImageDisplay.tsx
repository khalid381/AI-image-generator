
import React from 'react';
import type { GenerationOptions } from '../types';

interface ImageDisplayProps {
  images: string[];
  isLoading: boolean;
  error: string | null;
  numImagesToLoad: number;
}

const WelcomeScreen: React.FC = () => (
  <div className="text-center text-gray-400">
    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-20 w-20 mb-4" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
    </svg>
    <h2 className="text-2xl font-semibold text-white">Start Your Creation</h2>
    <p className="mt-2">Use the panel on the left to describe the image you want to create.</p>
  </div>
);

const SkeletonLoader: React.FC = () => (
  <div className="aspect-square bg-gray-700 rounded-lg animate-pulse"></div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
    <div className="text-center text-red-400 bg-red-900/20 p-6 rounded-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 mb-4" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <h3 className="text-xl font-semibold text-red-300">Generation Failed</h3>
        <p className="mt-2 text-sm">{message}</p>
  </div>
);


export const ImageDisplay: React.FC<ImageDisplayProps> = ({ images, isLoading, error, numImagesToLoad }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: numImagesToLoad }).map((_, index) => (
            <SkeletonLoader key={index} />
          ))}
        </div>
      );
    }

    if (error) {
        return <ErrorDisplay message={error} />;
    }

    if (images.length > 0) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((src, index) => (
            <div key={index} className="group relative aspect-square overflow-hidden rounded-lg">
              <img src={src} alt={`Generated image ${index + 1}`} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
               <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <a href={src} download={`generated-image-${index + 1}.png`} className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-white/30 transition">
                   Download
                 </a>
              </div>
            </div>
          ))}
        </div>
      );
    }

    return <WelcomeScreen />;
  };

  return (
    <div className="flex-1 p-6 lg:p-10 flex items-center justify-center">
      <div className="w-full max-w-7xl">
        {renderContent()}
      </div>
    </div>
  );
};
