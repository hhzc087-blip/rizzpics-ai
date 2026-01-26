"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ScanningOverlayProps {
  imageSrc: string;
}

const SCAN_STEPS = [
  "Mapping facial geometry...",
  "Analyzing skin texture...",
  "Enhancing lighting...",
  "Rendering 8k output...",
  "Finalizing masterpiece..."
];

export default function ScanningOverlay({ imageSrc }: ScanningOverlayProps) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % SCAN_STEPS.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden bg-black flex flex-col items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={imageSrc} alt="Scanning" className="w-full h-full object-cover opacity-50 blur-sm" />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 z-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      <div className="absolute inset-0 z-10 border border-[var(--color-primary)]/30 rounded-xl">
        {/* Corner Markers */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[var(--color-primary)]"></div>
        <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[var(--color-primary)]"></div>
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[var(--color-primary)]"></div>
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[var(--color-primary)]"></div>
      </div>

      {/* Laser Scan Line */}
      <motion.div
        className="absolute left-0 right-0 z-20 h-1 bg-[var(--color-primary)] shadow-[0_0_20px_var(--color-primary)]"
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 3, ease: "linear", repeat: Infinity }}
      />

      {/* Face Detection Box (Center) */}
      <div className="relative z-20 w-48 h-48 border-2 border-dashed border-[var(--color-primary)] rounded-lg flex items-center justify-center animate-pulse">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[var(--color-primary)]/50"></div>
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-[var(--color-primary)]/50"></div>
      </div>

      {/* Status Text */}
      <div className="relative z-30 mt-8 text-center">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-[var(--color-primary)] font-mono font-bold text-lg tracking-widest uppercase bg-black/80 px-4 py-2 rounded-full border border-[var(--color-primary)]/30 shadow-[0_0_15px_rgba(163,230,53,0.2)]"
        >
          {SCAN_STEPS[currentStep]}
        </motion.div>
      </div>
    </div>
  );
}
