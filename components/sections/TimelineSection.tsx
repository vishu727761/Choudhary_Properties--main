"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, Map, FileSignature, Key, Home } from 'lucide-react';

const steps = [
  { id: 1, icon: Search, title: 'Discovery & Vastu Match', desc: 'We align properties with your astrological and elemental needs.' },
  { id: 2, icon: Map, title: 'Experiential Site Visit', desc: 'Feel the energy of the space during curated prime times.' },
  { id: 3, icon: FileSignature, title: 'Seamless Booking', desc: 'Transparent negotiations and customized financial structuring.' },
  { id: 4, icon: Key, title: 'Legal & Documentation', desc: 'Stringent multi-tier legal checks ensuring absolute peace of mind.' },
  { id: 5, icon: Home, title: 'Auspicious Ownership', desc: 'Handover ceremony aligned with auspicious planetary timings.' },
];

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="py-24 bg-obsidian relative" ref={containerRef}>
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-text-primary mb-4">
            The Journey Home
          </h2>
          <p className="text-text-secondary text-lg">
            A frictionless, five-step pipeline structured for absolute clarity.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-surface-2 rounded-full hidden md:block" />
          <motion.div 
            className="absolute left-1/2 -translate-x-1/2 top-0 w-1 bg-gradient-to-b from-gold-primary to-accent-rose rounded-full hidden md:block origin-top"
            style={{ height: lineHeight }}
          />

          <div className="space-y-12 md:space-y-0 relative">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={step.id} className={`flex flex-col md:flex-row items-center justify-between md:h-40 w-full ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  {/* Content */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`md:w-5/12 ${isEven ? 'md:text-left' : 'md:text-right'} flex flex-col ${!isEven ? 'md:items-end' : 'md:items-start'} items-center text-center`}
                  >
                    <span className="text-gold-soft font-playfair font-bold text-xl mb-2">Step 0{step.id}</span>
                    <h3 className="text-2xl font-bold text-text-primary mb-2">{step.title}</h3>
                    <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-sm">{step.desc}</p>
                  </motion.div>

                  {/* Icon Node */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="relative z-10 w-16 h-16 rounded-full glass-panel flex items-center justify-center my-6 md:my-0 shadow-[0_0_20px_rgba(201,168,76,0.2)] border-gold-soft/50"
                  >
                    <div className="absolute inset-2 rounded-full bg-surface-1 flex items-center justify-center">
                      <step.icon size={24} className="text-gold-primary" />
                    </div>
                  </motion.div>

                  {/* Empty space for alignment */}
                  <div className="hidden md:block md:w-5/12" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
