"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Trash2 } from "lucide-react";

interface RecentGenerationsProps {
  onSelect: (url: string) => void;
  currentImage: string | null;
}

export default function RecentGenerations({ onSelect, currentImage }: RecentGenerationsProps) {
  const [history, setHistory] = useState<string[]>([]);

  // Load history on mount and when currentImage changes (as a signal that a new one might have been added)
  useEffect(() => {
    const loadHistory = () => {
      try {
        const stored = localStorage.getItem("rizzpics_history");
        if (stored) {
          setHistory(JSON.parse(stored));
        }
      } catch (e) {
        console.error("Failed to load history", e);
      }
    };

    loadHistory();
    
    // Listen for storage events (in case updated from another tab/component)
    window.addEventListener("storage", loadHistory);
    return () => window.removeEventListener("storage", loadHistory);
  }, [currentImage]);

  const clearHistory = (e: React.MouseEvent) => {
    e.stopPropagation();
    localStorage.removeItem("rizzpics_history");
    setHistory([]);
  };

  if (history.length === 0) return null;

  return (
    <div className="w-full mt-6 animate-in slide-in-from-bottom-5 duration-500">
      <div className="flex items-center justify-between mb-3 px-1">
        <h4 className="text-sm font-bold text-[var(--color-muted-foreground)] uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Recent Generations
        </h4>
        <button 
          onClick={clearHistory}
          className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors"
        >
          <Trash2 className="w-3 h-3" />
          Clear
        </button>
      </div>
      
      <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x">
        {history.map((url, index) => (
          <motion.button
            key={`${url}-${index}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelect(url)}
            className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all snap-start
              ${currentImage === url 
                ? 'border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/20' 
                : 'border-[var(--color-border)] hover:border-[var(--color-muted-foreground)] opacity-70 hover:opacity-100'
              }`}
          >
            <img src={url} alt={`Gen ${index + 1}`} className="w-full h-full object-cover" />
          </motion.button>
        ))}
      </div>
    </div>
  );
}
