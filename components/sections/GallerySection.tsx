"use client";

import { useState, useCallback, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useGlobalState } from '@/components/providers/GlobalProvider';
import { PropertyCard } from '@/components/shared/PropertyCard';
import { PropertyType } from '@/lib/types';

const tabs: PropertyType[] = ['Villa', 'Apartment', 'Plot'];

export function GallerySection() {
  const { filteredProperties: properties } = useGlobalState();
  const [activeTab, setActiveTab] = useState<PropertyType>('Villa');
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  const filteredProperties = properties.filter(p => p.type === activeTab);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (emblaApi) {
      emblaApi.reInit();
    }
  }, [activeTab, emblaApi]);

  return (
    <section id="properties" className="py-24 bg-obsidian relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-soft/10 rounded-full blur-[100px] animate-pulse-blur mix-blend-screen" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-sans font-black text-white mb-4 tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
              Spatial Inventory
            </h2>
            <p className="text-gold-soft font-medium text-lg max-w-xl opacity-80 uppercase tracking-widest drop-shadow-[0_0_5px_var(--gold-soft)]">
              Scan properties across selected architecture nodes
            </p>
          </div>

          <div className="flex bg-surface-2 p-1 rounded-full mt-6 md:mt-0 relative overflow-hidden border border-border-glass shadow-[inset_0_0_20px_rgba(0,243,255,0.1)]">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-bold tracking-widest uppercase transition-colors z-10 ${
                  activeTab === tab ? 'text-obsidian drop-shadow-md' : 'text-text-secondary hover:text-white'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTabBadge"
                    className="absolute inset-0 bg-gold-primary rounded-full -z-10 shadow-[0_0_15px_var(--gold-primary)]"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {tab}s
              </button>
            ))}
          </div>
        </motion.div>

        <div className="relative">
          <div className="overflow-visible" ref={emblaRef}>
            <div className="flex -ml-4 py-10">
              <AnimatePresence mode='popLayout'>
                 {filteredProperties.map((property, idx) => (
                   <motion.div 
                     key={property.id}
                     initial={{ opacity: 0, scale: 0.9, y: 20 }}
                     animate={{ opacity: 1, scale: 1, y: 0 }}
                     exit={{ opacity: 0, scale: 0.9, y: -20 }}
                     transition={{ duration: 0.3 }}
                     className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4 pb-8 h-[550px]"
                   >
                     <PropertyCard property={property} index={idx} />
                   </motion.div>
                 ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex justify-end gap-4 mt-6">
            <button 
              onClick={scrollPrev}
              className="w-14 h-14 rounded-full glass-panel flex items-center justify-center hover:bg-gold-primary hover:text-obsidian transition-all group backdrop-blur-md border border-white/20 shadow-[0_0_15px_rgba(0,243,255,0.1)] hover:shadow-[0_0_25px_var(--gold-primary)] hover:scale-110"
            >
              <ChevronLeft size={28} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={scrollNext}
              className="w-14 h-14 rounded-full glass-panel flex items-center justify-center hover:bg-gold-primary hover:text-obsidian transition-all group backdrop-blur-md border border-white/20 shadow-[0_0_15px_rgba(0,243,255,0.1)] hover:shadow-[0_0_25px_var(--gold-primary)] hover:scale-110"
            >
              <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
