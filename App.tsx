import React, { useState, useCallback } from 'react';
import { generateImage } from './services/geminiService';
import type { AspectRatio, ImageStyle } from './types';
import { IMAGE_STYLES, ASPECT_RATIOS } from './constants';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import ImageDisplay from './components/ImageDisplay';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState<ImageStyle>(IMAGE_STYLES[0]);
  const [selectedAspectRatio, setSelectedAspectRatio] = useState<AspectRatio>(ASPECT_RATIOS[0]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleGenerateClick = useCallback(async () => {
    if (!prompt) {
      setError('الرجاء إدخال نص لوصف الصورة.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const fullPrompt = `${prompt}, ${selectedStyle.prompt}`;
      const imageB64 = await generateImage(fullPrompt, selectedAspectRatio.value);
      setGeneratedImage(`data:image/jpeg;base64,${imageB64}`);
    } catch (err) {
      console.error(err);
      setError('حدث خطأ أثناء إنشاء الصورة. الرجاء المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, selectedStyle, selectedAspectRatio]);

  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `ai-image-${Date.now()}.jpeg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          <div className="lg:col-span-4 bg-gray-800/50 rounded-2xl p-4 sm:p-6 shadow-2xl border border-gray-700 backdrop-blur-sm">
            <ControlPanel
              prompt={prompt}
              setPrompt={setPrompt}
              selectedStyle={selectedStyle}
              setSelectedStyle={setSelectedStyle}
              selectedAspectRatio={selectedAspectRatio}
              setSelectedAspectRatio={setSelectedAspectRatio}
              isLoading={isLoading}
              onGenerate={handleGenerateClick}
            />
          </div>
          <div className="lg:col-span-8 bg-gray-800/50 rounded-2xl p-4 sm:p-6 shadow-2xl border border-gray-700 backdrop-blur-sm flex items-center justify-center">
            <ImageDisplay
              isLoading={isLoading}
              error={error}
              generatedImage={generatedImage}
              onDownload={handleDownload}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;