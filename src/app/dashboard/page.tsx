"use client";

import { useState } from "react";
import GeneratorForm from "@/components/GeneratorForm";
import LooksmaxReport from "@/components/LooksmaxReport";
import EmailCaptureModal from "@/components/EmailCaptureModal";
import UpsellModal from "@/components/UpsellModal";
import { Flame, LogOut, Upload, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function DashboardPage() {
  // State machine: 'upload' -> 'analyzing' -> 'locked' -> 'email' -> 'results' -> 'generate'
  const [step, setStep] = useState<"upload" | "analyzing" | "locked" | "results" | "generate">("upload");
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showUpsellModal, setShowUpsellModal] = useState(false);
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const handleAnalysisUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadFile(file);
      setStep("analyzing");

      const formData = new FormData();
      formData.append("image", file);

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        setAnalysisData(data);
        // Simulate a delay for dramatic effect
        setTimeout(() => {
          setStep("locked");
          setShowEmailModal(true);
        }, 2000);
      } catch (err) {
        console.error("Analysis failed", err);
        setStep("upload"); // Reset on error
      }
    }
  };

  const handleEmailCaptured = (email: string) => {
    setShowEmailModal(false);
    setStep("results");
    // Show Upsell Modal shortly after results are revealed
    setTimeout(() => setShowUpsellModal(true), 5000);
  };

  return (
    <main className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)] flex flex-col">
      {/* Dashboard Navbar */}
      <nav className="w-full border-b border-[var(--color-border)] bg-[var(--color-card)]/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-[var(--color-primary)]" />
            <span className="font-bold tracking-tight">RizzPics.ai <span className="text-[var(--color-primary)] ml-1 text-xs uppercase px-2 py-0.5 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20">Pro</span></span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-[var(--color-muted-foreground)] hidden md:block">Welcome back, King</span>
            <button className="p-2 hover:bg-[var(--color-muted)] rounded-full transition-colors" title="Log Out">
              <LogOut className="w-5 h-5 text-[var(--color-muted-foreground)]" />
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 w-full max-w-7xl mx-auto px-6 py-12">
        
        {/* Step 1: Initial Analysis Upload */}
        {step === "upload" && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in zoom-in duration-500">
            <div>
              <h1 className="text-4xl md:text-6xl font-black font-oswald text-white mb-4 uppercase tracking-wide">
                First, let's <span className="text-[var(--color-primary)]">Rate Your Face</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Upload a clear selfie to get your Looksmaxxing Score and personalized improvement plan.
              </p>
            </div>

            <div className="relative group cursor-pointer">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleAnalysisUpload}
                className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer"
              />
              <div className="w-64 h-64 border-2 border-dashed border-[var(--color-primary)] rounded-3xl flex flex-col items-center justify-center bg-[var(--color-primary)]/5 group-hover:bg-[var(--color-primary)]/10 transition-all box-glow">
                <div className="w-20 h-20 bg-[var(--color-primary)] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="w-10 h-10 text-black" />
                </div>
                <span className="font-bold text-[var(--color-primary)] uppercase tracking-widest">Upload Selfie</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Analyzing Animation */}
        {step === "analyzing" && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
            <div className="relative w-32 h-32">
              <div className="absolute inset-0 border-4 border-[var(--color-muted)] rounded-full"></div>
              <div className="absolute inset-0 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div>
              <Loader2 className="absolute inset-0 m-auto w-12 h-12 text-[var(--color-primary)] animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold font-oswald animate-pulse">Scanning Facial Symmetry...</h2>
          </div>
        )}

        {/* Step 3: Locked Results (Behind Modal) */}
        {step === "locked" && (
          <div className="relative min-h-[80vh] overflow-hidden blur-xl pointer-events-none select-none">
             {/* Fake blurred report */}
             <div className="opacity-50">
                <LooksmaxReport data={{
                  scores: { jawline: 8, skin: 7, hair: 6, eyes: 8, masculinity: 7 },
                  roast_title: "Calculating...",
                  advice: "Analysis locked."
                }} />
             </div>
          </div>
        )}

        {/* Step 4: Results & Next Steps */}
        {step === "results" && analysisData && (
          <div className="space-y-16 animate-in fade-in slide-in-from-bottom-10 duration-700">
            
            {/* The Report Card */}
            <LooksmaxReport data={analysisData} />

            {/* Transition to Generator */}
            <div className="text-center space-y-6 pt-12 border-t border-[var(--color-border)]">
              <h2 className="text-3xl md:text-4xl font-bold font-oswald text-white uppercase tracking-wide">
                Ready to <span className="text-[var(--color-secondary)]">Ascend?</span>
              </h2>
              <p className="text-gray-400 max-w-xl mx-auto">
                Now that you know your stats, use our AI to generate your best possible photos for dating apps.
              </p>
              
              <button 
                onClick={() => setStep("generate")}
                className="px-8 py-4 bg-[var(--color-secondary)] hover:bg-fuchsia-600 text-white font-bold rounded-xl shadow-[0_0_30px_rgba(217,70,239,0.4)] transition-all uppercase tracking-wider font-oswald text-lg"
              >
                Create AI Photos
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Generator Form (The Original Feature) */}
        {step === "generate" && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            className="space-y-8"
          >
            <div className="mb-12 text-center">
              <h1 className="text-3xl md:text-4xl font-bold mb-3 font-oswald uppercase">Create Your New Profile</h1>
              <p className="text-[var(--color-muted-foreground)]">Select your vibe and let our AI generate your high-value photos.</p>
            </div>
            <GeneratorForm />
          </motion.div>
        )}

      </div>

      {/* Modals */}
      <EmailCaptureModal 
        isOpen={showEmailModal} 
        onClose={() => {}} // Prevent closing without email
        redirectToCheckout={handleEmailCaptured} // Override to just advance step for now
      />
      
      <UpsellModal 
        isOpen={showUpsellModal} 
        onClose={() => setShowUpsellModal(false)} 
      />

    </main>
  );
}
