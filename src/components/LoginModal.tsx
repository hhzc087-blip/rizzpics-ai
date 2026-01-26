"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Lock } from "lucide-react";
import { useRouter } from "next/navigation";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [orderId, setOrderId] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;
    
    // Redirect to Dashboard with Order ID
    router.push(`/dashboard?order_id=${orderId.trim()}`);
    onClose();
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
            <div className="bg-[#0a0a0a] border border-[#262626] w-full max-w-md p-8 rounded-3xl shadow-[0_0_50px_rgba(255,255,255,0.05)] pointer-events-auto relative overflow-hidden">
              
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-[#171717] rounded-full transition-colors text-gray-400 hover:text-white cursor-pointer z-50"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-8">
                <div className="w-16 h-16 mx-auto bg-[#171717] rounded-full flex items-center justify-center mb-4 border border-[#262626]">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-black text-white font-oswald uppercase tracking-wide mb-2">
                  Access Dashboard
                </h3>
                <p className="text-gray-400 text-sm">
                  Enter the Order ID from your email receipt to access your credits.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                    Order ID
                  </label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. 123456"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    className="w-full bg-[#171717] border border-[#262626] rounded-xl px-4 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all font-sans"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 rounded-xl bg-white hover:bg-gray-200 text-black font-bold text-lg shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all flex items-center justify-center gap-2 uppercase tracking-wider font-oswald group"
                >
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
