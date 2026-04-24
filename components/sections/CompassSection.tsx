"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { directions } from '@/lib/data/directions';
import { FacingDirection } from '@/lib/types';
import { Button } from '@/components/ui/button';

export function CompassSection() {
  const [activeDirection, setActiveDirection] = useState<FacingDirection | null>(null);

  const directionNodes = [
    { id: 'N' as FacingDirection, label: 'North', classes: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' },
    { id: 'E' as FacingDirection, label: 'East', classes: 'top-1/2 right-0 translate-x-1/2 -translate-y-1/2' },
    { id: 'S' as FacingDirection, label: 'South', classes: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2' },
    { id: 'W' as FacingDirection, label: 'West', classes: 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2' }
  ];

  return (
    <section id="compass" className="py-32 relative overflow-hidden bg-surface-1">
      {/* Sci-fi deep gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-surface-2 via-obsidian to-obsidian" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-24 animate-anti-gravity"
          style={{ animationDuration: '8s' }}
        >
          <h2 className="text-4xl md:text-6xl font-sans font-black text-white mb-4 tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] uppercase">
            The Navigation Core
          </h2>
          <p className="text-gold-primary font-bold max-w-2xl mx-auto text-lg tracking-widest uppercase drop-shadow-[0_0_10px_var(--gold-primary)]">
            Select a node to reveal spatial alignments
          </p>
        </motion.div>

        <div className="relative h-[600px] flex items-center justify-center">
          {/* Glowing rotating rings */}
          <motion.div 
            className="absolute w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full border border-gold-primary/30 z-10 animate-spin-slow shadow-[0_0_50px_rgba(0,243,255,0.1)]"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
          >
            {/* Inner neon rings */}
            <div className="absolute inset-8 rounded-full border-2 border-gold-soft border-dashed opacity-50 shadow-[0_0_20px_var(--gold-soft)]" />
            <div className="absolute inset-16 rounded-full border border-white/20" />
            
            {/* Center Core Logo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-surface-1 border-2 border-gold-primary flex items-center justify-center z-20 shadow-[0_0_40px_var(--gold-primary),_inset_0_0_20px_var(--gold-primary)]">
              <span className="font-sans font-bold text-2xl text-white tracking-widest animate-pulse drop-shadow-[0_0_10px_white]">CORE</span>
            </div>

            {/* Direction Nodes */}
            {directionNodes.map((node, i) => (
              <button
                key={node.id}
                onClick={() => setActiveDirection(node.id)}
                className={`absolute ${node.classes} w-20 h-20 rounded-full glass-panel flex flex-col items-center justify-center group hover:border-gold-primary transition-all z-30 animate-anti-gravity shadow-[0_0_20px_rgba(0,0,0,0.8)] border border-white/20 backdrop-blur-2xl hover:bg-gold-primary/20 hover:scale-110`}
                style={{ 
                  animationDelay: `${i * 0.5}s`,
                }}
              >
                <div className={`w-4 h-4 rounded-full mb-1 transition-all ${activeDirection === node.id ? 'bg-gold-primary shadow-[0_0_15px_var(--gold-primary)] scale-125' : 'bg-gold-soft group-hover:bg-gold-primary group-hover:shadow-[0_0_15px_var(--gold-primary)]'}`} />
                <span className="text-sm font-bold font-sans tracking-widest text-white">{node.id}</span>
              </button>
            ))}
          </motion.div>

          {/* Expanded Panel */}
          <AnimatePresence>
            {activeDirection && (
              <motion.div
                initial={{ opacity: 0, x: 100, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 100, scale: 0.9 }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="absolute right-0 md:right-0 top-1/2 -translate-y-1/2 w-full md:w-[500px] z-40"
              >
                <div className="glass-panel p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5),_inset_0_0_20px_rgba(0,243,255,0.1)] border border-gold-primary/50 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold-primary/20 rounded-full blur-[40px] pointer-events-none" />
                  
                  <button 
                    onClick={() => setActiveDirection(null)}
                    className="absolute top-4 right-4 text-white hover:text-gold-primary bg-white/5 p-2 rounded-full backdrop-blur-sm transition z-10 border border-white/10 hover:shadow-[0_0_10px_var(--gold-primary)]"
                  >
                    <X size={20} />
                  </button>
                  
                  <div className="mb-6 h-48 rounded-xl overflow-hidden relative border border-white/10 group">
                    <img 
                      src={directions[activeDirection].image} 
                      alt={directions[activeDirection].name}
                      className="w-full h-full object-cover mix-blend-luminosity opacity-80 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent flex items-end p-6">
                      <h3 className="text-4xl font-sans font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                        {directions[activeDirection].name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-text-primary mb-6 leading-relaxed bg-surface-1/50 p-4 rounded-lg border-l-2 border-gold-primary text-sm font-medium shadow-inner">
                    {directions[activeDirection].description}
                  </p>

                  <div className="mb-6">
                    <h4 className="text-gold-primary font-bold mb-3 text-sm uppercase tracking-widest drop-shadow-[0_0_5px_var(--gold-primary)] flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-gold-primary animate-pulse" /> Alignment Benefits
                    </h4>
                    <ul className="space-y-3">
                      {directions[activeDirection].benefits.slice(0, 3).map((benefit, idx) => (
                        <li key={idx} className="text-sm flex items-start text-text-primary">
                          <span className="text-gold-soft mr-2 mt-1">⯈</span>
                          <span className="opacity-90">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full group py-6 text-sm tracking-widest font-bold shadow-[0_0_20px_rgba(0,243,255,0.3)] bg-gold-primary/20 hover:bg-gold-primary hover:text-obsidian border border-gold-primary transition-all">
                    INITIATE SEARCH FOR {directions[activeDirection].id}
                    <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
