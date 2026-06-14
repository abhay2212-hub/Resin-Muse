'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Info, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();

  return (
    <div className="fixed top-24 right-6 z-50 flex flex-col gap-3 pointer-events-none w-full max-w-sm">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            className="pointer-events-auto bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-black/5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              {toast.type === 'success' ? (
                <div className="w-8 h-8 rounded-full bg-[#F2D6E3] flex items-center justify-center text-[#8B6B74]">
                  <Check className="w-4 h-4" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full bg-[#DCC8F3] flex items-center justify-center text-[#8B6B74]">
                  <Info className="w-4 h-4" />
                </div>
              )}
              <p className="font-sans text-xs text-[#2D2A2A] font-light leading-relaxed">
                {toast.message}
              </p>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="text-[#2D2A2A]/40 hover:text-[#2D2A2A] transition-colors p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
