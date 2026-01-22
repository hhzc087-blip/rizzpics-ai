"use client";

import { useState } from "react";
import { Upload, Loader2, Sparkles, Flame, ArrowDown } from "lucide-react";
import Typewriter from 'typewriter-effect';

export default function RoastSection() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [roast, setRoast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setRoast(null);
      setError(null);
    }
  };

  const handleRoast = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setRoast(null);

    const formData = new FormData();
    formData.append("image", file);

    try {
      const response = await fetch("/api/roast", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong");
      }

      setRoast(data.roast);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const scrollToGenerator = () => {
    const generatorSection = document.getElementById("generator-section");
    if (generatorSection) {
      generatorSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[var(--color-muted)] rounded-3xl p-8 md:p-12 border border-[var(--color-border)] relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-[var(--color-primary)] opacity-10 blur-[80px] rounded-full pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-500 text-sm font-bold mb-6 border border-red-500/20">
          <Flame className="w-4 h-4" />
          <span>ROAST ME FOR FREE</span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-extrabold mb-6">
          Is Your Profile Keeping You Single? <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Let AI Roast It First.</span>
        </h2>
        
        <p className="text-[var(--color-muted-foreground)] max-w-xl mb-10 text-lg">
          Upload your current profile picture and our AI will brutally (but honestly) tell you why you're still single. Dare to try?
        </p>

        <div className="w-full max-w-md bg-[var(--color-card)] rounded-2xl p-6 border border-[var(--color-border)] shadow-xl">
          <div className="mb-6 border-2 border-dashed border-[var(--color-border)] rounded-xl p-8 hover:border-[var(--color-primary)] transition-colors cursor-pointer relative group">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex flex-col items-center justify-center gap-3 text-[var(--color-muted-foreground)] group-hover:text-[var(--color-foreground)] transition-colors">
              {file ? (
                <>
                  <img src={URL.createObjectURL(file)} alt="Preview" className="w-20 h-20 object-cover rounded-lg mb-2" />
                  <span className="font-medium text-sm truncate max-w-full px-4">{file.name}</span>
                  <span className="text-xs text-[var(--color-primary)]">Click to change</span>
                </>
              ) : (
                <>
                  <Upload className="w-10 h-10 mb-2" />
                  <span className="font-medium">Click to upload photo</span>
                  <span className="text-xs">JPG, PNG up to 5MB</span>
                </>
              )}
            </div>
          </div>

          <button 
            onClick={handleRoast}
            disabled={!file || loading}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-lg transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Roasting...
              </>
            ) : (
              <>
                <Flame className="w-5 h-5" />
                Roast My Profile
              </>
            )}
          </button>

          {error && (
            <div className="mt-4 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}
        </div>

        {roast && (
          <div className="mt-10 w-full max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="relative p-8 rounded-2xl bg-[var(--color-card)] border border-[var(--color-primary)] shadow-[0_0_50px_rgba(37,99,235,0.15)]">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[var(--color-primary)] text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                AI ROAST RESULT
              </div>
              <div className="flex gap-4">
                <div className="shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center text-white font-bold text-xl">
                    <Flame className="w-6 h-6" />
                  </div>
                </div>
                <div className="text-left flex-1">
                  <div className="text-lg leading-relaxed font-medium text-gray-200">
                    <Typewriter
                      onInit={(typewriter: any) => {
                        typewriter.typeString(roast)
                          .start();
                      }}
                      options={{
                        delay: 30,
                        cursor: '▋',
                      }}
                    />
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-[var(--color-border)] flex flex-col md:flex-row items-center justify-between gap-4 animate-in fade-in slide-in-from-top-2 duration-1000 delay-500 fill-mode-forwards opacity-0" style={{ animationDelay: '2s' }}>
                    <p className="text-sm text-[var(--color-muted-foreground)] font-medium">
                      Ouch. Ready to fix that?
                    </p>
                    <button 
                      onClick={scrollToGenerator}
                      className="px-6 py-2 bg-[var(--color-primary)] hover:bg-blue-600 text-white rounded-full font-bold text-sm transition-colors flex items-center gap-2"
                    >
                      Recover from this burn ($19)
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
