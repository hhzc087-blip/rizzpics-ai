"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Lock, ArrowRight, Loader2, Mail } from "lucide-react";
import { supabase } from "@/lib/supabase";

interface EmailCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  redirectToCheckout: (email: string) => void;
}

export default function EmailCaptureModal({ isOpen, onClose, redirectToCheckout }: EmailCaptureModalProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setError(null);

    try {
      // 1. Save to Supabase
      const { error: dbError } = await supabase
        .from('leads')
        .insert([{ email, source: 'landing_page_analysis' }]);

      if (dbError) throw dbError;

      // 2. Redirect to Checkout
      redirectToCheckout(email);
    } catch (err: any) {
      console.error("Error saving lead:", err);
      // Even if DB fails, we might still want to let them pay? 
      // For now, let's show an error or fallback to just redirecting.
      // setError("Something went wrong. Please try again.");
      
      // Fallback: Just redirect anyway to not lose the sale
      redirectToCheckout(email);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-[#0a0a0a] border border-[#262626] w-full max-w-md p-8 rounded-3xl shadow-[0_0_50px_rgba(163,230,53,0.1)] pointer-events-auto relative overflow-hidden">
              
              {/* Decorative Glow */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-50"></div>

              <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-[#171717] rounded-full transition-colors text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-8">
                <div className="w-16 h-16 mx-auto bg-[var(--color-primary)]/10 rounded-full flex items-center justify-center mb-4 border border-[var(--color-primary)]/20 box-glow">
                  <Lock className="w-8 h-8 text-[var(--color-primary)]" />
                </div>
                <h3 className="text-2xl font-black text-white font-oswald uppercase tracking-wide mb-2">
                  Analysis Ready
                </h3>
                <p className="text-gray-400">
                  Your personalized Looksmaxxing Report is locked. Enter your email to unlock your results and preview.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-wider ml-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input 
                      type="email" 
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#171717] border border-[#262626] rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all font-sans"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-black font-bold text-lg shadow-[0_0_20px_rgba(163,230,53,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 uppercase tracking-wider font-oswald group"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Unlocking...
                    </>
                  ) : (
                    <>
                      Unlock Results
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
                
                {error && (
                  <p className="text-red-400 text-sm text-center">{error}</p>
                )}
              </form>

              <p className="mt-6 text-xs text-center text-gray-600">
                We respect your privacy. No spam, just gains.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
