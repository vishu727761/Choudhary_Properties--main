"use client";

import { motion } from 'framer-motion';

export function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[999] flex items-center justify-center bg-obsidian overflow-hidden"
    >
      {/* Sci-fi background elements for the preloader */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-primary/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(var(--gold-primary) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <motion.div 
        className="relative z-10 flex flex-col items-center text-center"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="mb-8 relative flex items-center justify-center w-48 h-48 md:w-56 md:h-56">
          <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-gold-primary animate-spin shadow-[0_0_20px_rgba(201,168,76,0.6)]" />
          <div className="absolute inset-0 rounded-full border-b-2 border-l-2 border-gold-soft animate-spin shadow-[0_0_20px_rgba(201,168,76,0.6)]" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
          <div className="z-10 absolute inset-3 rounded-full overflow-hidden flex items-center justify-center bg-obsidian p-2 shadow-inner">
            <img src="/logo.png" alt="Choudhary Properties" className="w-[120%] h-[120%] object-contain scale-110" />
          </div>
        </div>

        <motion.h1 
          className="text-3xl md:text-5xl font-sans font-black text-white tracking-widest uppercase relative"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <span className="text-gradient drop-shadow-[0_0_15px_rgba(0,243,255,0.4)]">Choudhary Properties</span>
          <br />
          <span className="text-lg md:text-2xl mt-4 block text-gold-soft tracking-[0.4em]">Welcomes You</span>
        </motion.h1>

        <motion.div 
          className="mt-10 h-1 w-48 bg-surface-2 rounded-full overflow-hidden shadow-[0_0_10px_rgba(0,243,255,0.2)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.div 
            className="h-full bg-gradient-to-r from-gold-primary to-gold-soft shadow-[0_0_10px_var(--gold-primary)]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
