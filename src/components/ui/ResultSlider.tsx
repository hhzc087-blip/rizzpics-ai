"use client";

import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";
import { Download, Loader2 } from "lucide-react";
import { useState } from "react";

interface ResultSliderProps {
  originalImage: string;
  generatedImage: string;
}

export default function ResultSlider({ originalImage, generatedImage }: ResultSliderProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    try {
      setIsDownloading(true);
      const response = await fetch(generatedImage);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = "rizzpics-enhanced.png"; // Force PNG extension
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to download image. Please try right-clicking and 'Save Image As'.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center animate-in fade-in zoom-in duration-500">
      <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden shadow-2xl border border-[var(--color-border)] group box-glow">
        <ReactCompareSlider
          itemOne={
            <ReactCompareSliderImage 
              src={originalImage} 
              alt="Original" 
            />
          }
          itemTwo={
            <ReactCompareSliderImage 
              src={generatedImage} 
              alt="Rizz'd Up" 
            />
          }
          style={{ width: "100%", height: "100%" }}
          handle={
            <div className="w-1 h-full bg-white relative cursor-ew-resize shadow-[0_0_15px_rgba(255,255,255,0.8)]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg text-[var(--color-primary)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </div>
            </div>
          }
        />
        
        {/* Labels */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider pointer-events-none">
          Original
        </div>
        <div className="absolute top-4 right-4 bg-[var(--color-primary)] px-3 py-1 rounded-full text-xs font-bold text-black uppercase tracking-wider pointer-events-none shadow-[0_0_10px_var(--color-primary)]">
          Rizz'd Up
        </div>

        {/* Overlay Actions (Only on Hover) */}
        <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className="px-4 py-2 bg-white text-black font-bold rounded-lg flex items-center gap-2 hover:bg-gray-200 transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isDownloading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {isDownloading ? "Saving..." : "Save HD"}
          </button>
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <h3 className="text-xl font-bold text-white mb-1 font-oswald tracking-wide">Transformation Complete ⚡</h3>
        <p className="text-[var(--color-muted-foreground)] text-sm">Slide to see the difference.</p>
      </div>
    </div>
  );
}
