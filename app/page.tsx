"use client";

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WelcomeSection } from '@/components/sections/WelcomeSection';
import { CompassSection } from '@/components/sections/CompassSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { SpotlightCards } from '@/components/sections/SpotlightCards';
import { TimelineSection } from '@/components/sections/TimelineSection';
import { MapSection } from '@/components/sections/MapSection';
import { Preloader } from '@/components/shared/Preloader';

import { DottedSurface } from '@/components/ui/dotted-surface';

import AnimatedShaderHero from '@/components/ui/animated-shader-hero';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Disable scroll while loading
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      document.body.style.overflowX = 'hidden';
    }

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
      document.body.style.overflowX = 'hidden';
    };
  }, [loading]);

  return (
    <>
      <AnimatePresence>
        {loading && <Preloader />}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: loading ? 0 : 1 }} 
        transition={{ duration: 0.8, delay: 0.2 }}
        className={loading ? "h-screen overflow-hidden relative" : "relative"}
      >
        <AnimatedShaderHero
          trustBadge={{
            text: "Excellence in Premium Real Estate",
            icons: ["✨", "✨"]
          }}
          headline={{
            line1: "Find Your",
            line2: "Dream Home"
          }}
          subtitle="Explore the absolute pinnacle of luxury real estate portfolios."
          buttons={{
            primary: {
              text: "Explore Properties",
              onClick: () => {
                document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
              }
            },
            secondary: {
              text: "Contact Us",
              onClick: () => {
                const navBtn = document.querySelector('a[href="#contact"]');
                if (navBtn) (navBtn as HTMLElement).click();
              }
            }
          }}
        />
        
        <WelcomeSection />
        
        {/* Dynamic Premium 3D Dotted Surface Background for all sections below */}
        <div className="relative w-full">
            <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ clipPath: "inset(0 0 0 0)" }}>
                <div className="fixed top-0 left-0 w-full h-screen -z-10 bg-transparent">
                  <DottedSurface />
                </div>
            </div>
            <SpotlightCards />
            <CompassSection />
            <GallerySection />
            <MapSection />
            <TimelineSection />
        </div>
      </motion.div>
    </>
  );
}
