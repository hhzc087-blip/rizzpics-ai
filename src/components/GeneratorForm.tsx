"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, Loader2, Sparkles, X, ImageIcon, ChevronDown, Wand2, Download, TestTube2, RefreshCw } from "lucide-react";
import { generateImage } from "@/lib/api";
import { motion } from "framer-motion";
import ScanningOverlay from "./ui/ScanningOverlay";
import ResultSlider from "./ui/ResultSlider";
import RecentGenerations from "./RecentGenerations";

const VIBES = [
  {
    id: "suit",
    label: "Old Money / Suit",
    prompt: (age: number, gender: string) => `A realistic photo of a ${age} year old ${gender} wearing a tailored navy suit, holding a whiskey glass, sitting in a dimly lit high-end bar, soft cinematic lighting, 8k, photorealistic, texture of skin, confident expression, old money aesthetic`
  },
  {
    id: "streetwear",
    label: "Casual Streetwear",
    prompt: (age: number, gender: string) => `A realistic photo of a ${age} year old ${gender} wearing stylish high-end streetwear, bomber jacket and white tee, standing in a modern city street during golden hour, depth of field, 8k, photorealistic, cool vibe, fashion photography`
  },
  {
    id: "golden_hour",
    label: "Tinder Golden Hour",
    prompt: (age: number, gender: string) => `A realistic portrait of a ${age} year old ${gender} smiling confidently, wearing a linen shirt, outdoor sunset setting, warm golden lighting, blurred nature background, 8k, high quality, approachable, dating profile pic`
  },
  {
    id: "gym",
    label: "Gym Rat",
    prompt: (age: number, gender: string) => `A realistic photo of a ${age} year old ${gender} in athletic gear, standing in a high-end gym with dramatic lighting, showing fitness results, slight sweat sheen on skin, 8k, motivational atmosphere, sharp focus`
  }
];

const SIMULATION_MODES = [
  { id: "none", label: "No Simulation" },
  { id: "beard", label: "Grow a Beard" },
  { id: "jawline", label: "Chiseled Jawline" },
  { id: "eyes", label: "Hunter Eyes" },
  { id: "skin", label: "Clear Skin" },
];

const QUICK_FIXES = [
  { label: "Fix Eyes", prompt: "perfect symmetric eyes, highly detailed iris, sharp focus on eyes" },
  { label: "Less AI Filter", prompt: "raw photography style, natural skin texture, slight imperfections, less smoothed" },
  { label: "Better Lighting", prompt: "dramatic cinematic lighting, volumetric lighting, rim light, professional studio lighting" },
];

export default function GeneratorForm() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [gender, setGender] = useState("man");
  const [age, setAge] = useState<number>(25);
  const [selectedVibe, setSelectedVibe] = useState(VIBES[0].id);
  const [simulation, setSimulation] = useState("none");
  const [isLoading, setIsLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Local Storage Logic: Save resultImage when it changes
  useEffect(() => {
    if (resultImage) {
      try {
        const stored = localStorage.getItem("rizzpics_history");
        let history: string[] = stored ? JSON.parse(stored) : [];
        
        // Avoid duplicates at the top
        if (history[0] !== resultImage) {
          history.unshift(resultImage);
          // Limit to 10
          if (history.length > 10) history = history.slice(0, 10);
          localStorage.setItem("rizzpics_history", JSON.stringify(history));
          // Dispatch storage event for other components to update if needed
          window.dispatchEvent(new Event("storage"));
        }
      } catch (e) {
        console.error("Failed to save history", e);
      }
    }
  }, [resultImage]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setError(null);
      setResultImage(null);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type.startsWith("image/")) {
        setFile(droppedFile);
        setPreviewUrl(URL.createObjectURL(droppedFile));
        setError(null);
        setResultImage(null);
      }
    }
  };

  const clearFile = () => {
    setFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleGenerate = async (additionalPrompt?: string) => {
    if (!file) {
      setError("Please upload a photo first.");
      return;
    }

    // Extract orderId from URL
    const searchParams = new URLSearchParams(window.location.search);
    const orderId = searchParams.get("order_id") || searchParams.get("orderId");

    if (!orderId) {
      setError("Order ID missing. Please access via the link in your email.");
      return;
    }

    setIsLoading(true);
    setError(null);
    // Don't clear resultImage immediately if regenerating/fixing, allows for smoother transition? 
    // Actually, standard behavior is to show loading state.
    // We'll keep the old image visible until new one arrives? No, ScanningOverlay is better.
    setResultImage(null); 

    try {
      const vibe = VIBES.find(v => v.id === selectedVibe);
      let promptOverride = vibe ? vibe.prompt(age, gender) : "";
      
      if (additionalPrompt) {
        promptOverride += `, ${additionalPrompt}`;
      }

      const sim = simulation !== "none" ? simulation : undefined;

      const result = await generateImage(file, gender, age, promptOverride, sim, orderId);
      
      if (result.success && result.imageUrl) {
        // Flux via Replicate returns an array of output URLs
        const imageUrl = Array.isArray(result.imageUrl) ? result.imageUrl[0] : result.imageUrl;
        setResultImage(imageUrl);
      } else {
        throw new Error("Failed to get image URL from response");
      }
    } catch (err: any) {
      console.error("Generation error:", err);
      setError(err.message || "Something went wrong during generation. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Inputs */}
        <div className="space-y-6">
          
          {/* Image Upload Zone */}
          <div 
            className={`relative border-2 border-dashed rounded-2xl p-6 transition-all duration-300 group glass-panel
              ${previewUrl 
                ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5' 
                : 'border-[var(--color-border)] hover:border-[var(--color-primary)] hover:bg-[var(--color-muted)]'
              }`}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <input 
              type="file" 
              ref={fileInputRef}
              accept="image/*" 
              onChange={handleFileChange} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            
            {previewUrl ? (
              <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-black/50 box-glow">
                <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    clearFile();
                  }}
                  className="absolute top-2 right-2 p-1.5 bg-black/60 text-white rounded-full hover:bg-red-500/80 transition-colors z-20"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-[var(--color-primary)] transition-all duration-300 shadow-lg">
                  <Upload className="w-8 h-8 text-[var(--color-muted-foreground)] group-hover:text-[var(--color-primary)] transition-colors" />
                </div>
                <h3 className="text-lg font-bold mb-1 font-oswald tracking-wide">Upload Selfie</h3>
                <p className="text-sm text-[var(--color-muted-foreground)] mb-4">
                  Drag & drop or click to browse <br/>
                  <span className="text-xs opacity-70">(JPG, PNG max 10MB)</span>
                </p>
              </div>
            )}
          </div>

          {/* Form Inputs */}
          <div className="space-y-4 p-6 glass-panel rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-2 font-oswald tracking-wide text-[var(--color-primary)]">
              <Sparkles className="w-5 h-5" />
              Customize Your Look
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--color-muted-foreground)] uppercase tracking-wider text-xs">Your Gender</label>
                <div className="relative">
                  <select 
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full appearance-none bg-[var(--color-muted)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all"
                  >
                    <option value="man">Male</option>
                    <option value="woman">Female</option>
                    <option value="person">Non-binary</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-muted-foreground)] pointer-events-none" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--color-muted-foreground)] uppercase tracking-wider text-xs">Your Age</label>
                <input 
                  type="number" 
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value) || 25)}
                  min={18}
                  max={80}
                  className="w-full bg-[var(--color-muted)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[var(--color-muted-foreground)] uppercase tracking-wider text-xs">Target Vibe</label>
              <div className="grid grid-cols-2 gap-2">
                {VIBES.map((vibe) => (
                  <button
                    key={vibe.id}
                    onClick={() => setSelectedVibe(vibe.id)}
                    className={`relative px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 text-left border
                      ${selectedVibe === vibe.id 
                        ? 'bg-[var(--color-primary)]/10 border-[var(--color-primary)] text-[var(--color-primary)]' 
                        : 'bg-[var(--color-muted)] border-transparent hover:border-[var(--color-border)] text-[var(--color-muted-foreground)]'
                      }`}
                  >
                    {vibe.label}
                    {selectedVibe === vibe.id && (
                      <div className="absolute top-1/2 right-3 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--color-primary)] box-glow"></div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-[var(--color-secondary)] flex items-center gap-2 uppercase tracking-wider text-xs">
                <TestTube2 className="w-4 h-4" />
                Simulation Mode
              </label>
              <div className="relative">
                <select 
                  value={simulation}
                  onChange={(e) => setSimulation(e.target.value)}
                  className="w-full appearance-none bg-[var(--color-muted)] border border-[var(--color-secondary)] rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-secondary)] focus:border-transparent transition-all"
                >
                  {SIMULATION_MODES.map((mode) => (
                    <option key={mode.id} value={mode.id}>{mode.label}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-muted-foreground)] pointer-events-none" />
              </div>
            </div>

            <button 
              onClick={() => handleGenerate()}
              disabled={isLoading || !file}
              className="w-full mt-4 py-4 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-black font-bold text-lg shadow-[0_0_20px_rgba(163,230,53,0.3)] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all flex items-center justify-center gap-2 group uppercase tracking-wider font-oswald"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating Magic...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Generate Photos
                </>
              )}
            </button>
            
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl bg-red-500/10 border border-red-500/50 text-red-400 text-sm text-center font-bold flex flex-col items-center gap-2"
              >
                <span className="text-2xl">⚠️</span>
                {error}
              </motion.div>
            )}
          </div>
        </div>

        {/* Right Column: Output */}
        <div className="flex flex-col h-full">
            <div className="relative min-h-[400px] flex-1 glass-panel rounded-2xl overflow-hidden flex flex-col items-center justify-center p-8">
               {resultImage ? (
                 <div className="w-full h-full flex flex-col">
                   <div className="flex-1 min-h-0">
                      <ResultSlider originalImage={previewUrl || ""} generatedImage={resultImage} />
                   </div>
                   
                   {/* Quick Fix Section */}
                   <div className="mt-6 border-t border-[var(--color-border)] pt-4 animate-in fade-in slide-in-from-bottom-5">
                      <h4 className="text-xs font-bold text-[var(--color-muted-foreground)] uppercase tracking-wider mb-3 flex items-center gap-2">
                        <RefreshCw className="w-3 h-3" />
                        Not happy? Fix it:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {QUICK_FIXES.map((fix) => (
                          <button
                            key={fix.label}
                            onClick={() => handleGenerate(fix.prompt)}
                            disabled={isLoading}
                            className="px-3 py-1.5 text-xs font-bold bg-[var(--color-muted)] hover:bg-[var(--color-primary)] hover:text-black border border-[var(--color-border)] rounded-full transition-all disabled:opacity-50"
                          >
                            {fix.label}
                          </button>
                        ))}
                      </div>
                   </div>
                 </div>
               ) : (
                 <div className="text-center w-full max-w-xs h-full flex flex-col justify-center">
                    {isLoading ? (
                      <ScanningOverlay imageSrc={previewUrl || ""} />
                    ) : (
                      <>
                        <div className="w-20 h-20 mx-auto rounded-full bg-[var(--color-muted)] flex items-center justify-center mb-6 opacity-50 border border-[var(--color-border)]">
                          <ImageIcon className="w-10 h-10 text-[var(--color-muted-foreground)]" />
                        </div>
                        <h3 className="text-xl font-bold text-[var(--color-muted-foreground)] mb-2 font-oswald tracking-wide">Your Future Self Awaits</h3>
                        <p className="text-sm text-[var(--color-muted-foreground)]/60">
                          Upload a photo and select a vibe to generate your AI-enhanced profile picture.
                        </p>
                      </>
                    )}
                 </div>
               )}
            </div>

            {/* Session History */}
            <RecentGenerations 
              currentImage={resultImage} 
              onSelect={(url) => setResultImage(url)} 
            />
        </div>

      </div>
    </div>
  );
}
