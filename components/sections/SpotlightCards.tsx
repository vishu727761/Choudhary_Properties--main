"use client";

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { PropertyCard } from '@/components/shared/PropertyCard';
import { useGlobalState } from '@/components/providers/GlobalProvider';

export function SpotlightCards() {
  const { filteredProperties: properties } = useGlobalState();
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const featuredProperties = properties.filter(p => p.isFeatured).slice(0, 3);
  const customEase = [0.25, 1, 0.5, 1];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      // Use requestAnimationFrame for mouse move to prevent layout thrashing
      requestAnimationFrame(() => {
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      });
    }
  };

  return (
    <section className="py-32 bg-surface-1 relative overflow-hidden">
      {/* Optimized background ambient glow, removed huge blurs */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[600px] pointer-events-none opacity-40" 
        style={{ 
          background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 60%)',
          willChange: 'opacity'
        }} 
      />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: customEase }}
          className="text-center mb-24"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="mb-6 inline-block px-5 py-2 rounded-full border border-gold-primary/20 bg-gold-primary/5">
            <span className="text-xs font-semibold tracking-widest text-gold-primary uppercase">
              Curated Portfolio
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-medium text-text-primary mb-6 tracking-tight">
            Exclusive Residences
          </h2>
          <p className="text-text-secondary/90 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Rarely available. Extraordinarily aligned. Explore the absolute pinnacle of our spatial portfolio, curated for the visionary.
          </p>
        </motion.div>

        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          className="relative grid md:grid-cols-3 gap-10 pb-12"
        >
          {/* Subtle Spotlight Effect overlay */}
          <div 
            className="pointer-events-none absolute -inset-10 opacity-0 transition-opacity duration-700 group-hover:opacity-100 z-10 hidden md:block"
            style={{
              background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(201, 168, 76, 0.05), transparent 40%)`,
              willChange: 'background'
            }}
          />

          {featuredProperties.map((property, idx) => (
            <motion.div 
               key={property.id} 
               className="relative z-20 group h-[550px]"
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true, amount: 0.1 }}
               transition={{ duration: 1, delay: idx * 0.2, ease: customEase }}
            >
              <div 
                className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 z-30"
                style={{
                  background: `radial-gradient(400px circle at ${mousePosition.x - (idx * (containerRef.current?.getBoundingClientRect().width || 0) / 3)}px ${mousePosition.y}px, rgba(201, 168, 76, 0.2), transparent 40%)`,
                  willChange: 'opacity, background'
                }}
              />
              <PropertyCard property={property} index={idx} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
