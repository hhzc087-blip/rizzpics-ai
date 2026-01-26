"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowRight, Star, Flame } from "lucide-react";

interface UpsellModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UpsellModal({ isOpen, onClose }: UpsellModalProps) {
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
            <div className="bg-[#0a0a0a] border border-[var(--color-primary)] w-full max-w-lg p-0 rounded-3xl shadow-[0_0_80px_rgba(163,230,53,0.15)] pointer-events-auto relative overflow-hidden flex flex-col">
              
              {/* Header Banner */}
              <div className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-dark)] p-6 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-black uppercase tracking-wider mb-2">
                    <Flame className="w-3 h-3" /> Special Offer
                  </div>
                  <h3 className="text-3xl font-black text-black font-oswald uppercase italic leading-none">
                    Don't Just Look Good. <br/> STAY Good.
                  </h3>
                </div>
                
                <button 
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 hover:bg-black/10 rounded-full transition-colors text-black/60 hover:text-black cursor-pointer z-50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-8 space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-xl font-bold text-white">
                    Unlock Your Personalized <span className="text-[var(--color-primary)]">Mewing Plan</span>
                  </p>
                  <p className="text-gray-400 text-sm">
                    Plus get weekly AI check-ins to track your jawline progress.
                  </p>
                </div>

                <div className="space-y-3 bg-[#171717] p-6 rounded-2xl border border-[#262626]">
                  {[
                    "Daily Mewing & Fitness Routines",
                    "Unlimited AI Rizz Chatbot Access",
                    "Weekly Progress Analysis",
                    "Priority Support"
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-[var(--color-primary)]" />
                      </div>
                      <span className="text-gray-300 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="flex items-end justify-center gap-2">
                    <span className="text-4xl font-black text-white font-oswald">$9.99</span>
                    <span className="text-gray-500 mb-1.5 font-medium">/ month</span>
                  </div>
                  
                  <a 
                    href="https://rizzpics.lemonsqueezy.com/buy/..." // Replace with actual link
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-black font-bold text-lg shadow-[0_0_30px_rgba(163,230,53,0.4)] transition-all flex items-center justify-center gap-2 uppercase tracking-wider font-oswald group"
                  >
                    Start Transformation
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  
                  <button 
                    onClick={onClose}
                    className="w-full py-2 text-sm text-gray-500 hover:text-white transition-colors"
                  >
                    No thanks, I'll stay average
                  </button>
                </div>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
