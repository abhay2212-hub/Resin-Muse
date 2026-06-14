'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import lottie from 'lottie-web';
import animationData from '../../as1/112.json';

export default function Loader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    // Automatically hide the loader after 3.2 seconds
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showLoader || !containerRef.current) return;

    // Load Lottie animation
    const anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: animationData,
    });

    // Clean up
    return () => {
      anim.destroy();
    };
  }, [showLoader]);

  return (
    <AnimatePresence>
      {showLoader && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-[#FDF3F5] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Lottie Animation Container */}
          <div className="relative w-80 h-80 md:w-96 md:h-96 flex items-center justify-center">
            <div ref={containerRef} className="w-full h-full" />
          </div>

          {/* Luxury Text Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1.0, ease: 'easeOut' }}
            className="relative z-10 text-center pointer-events-none -mt-8"
          >
            <h1 className="font-serif text-[#2D2A2A] text-2xl md:text-3xl tracking-[0.25em] uppercase font-light">
              Resin Muse
            </h1>
            <p className="font-sans text-[#8B6B74]/80 text-[10px] tracking-[0.2em] uppercase mt-2">
              Handcrafted Luxury
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
