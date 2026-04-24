import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useGlobalState } from '@/components/providers/GlobalProvider';
import { ParticlesText } from '@/components/ui/ParticlesText';

export function HeroSection() {
  const { scrollY } = useScroll();
  const { searchTerm, setSearchTerm, content } = useGlobalState();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const [phase, setPhase] = useState<'stack' | 'merged'>('stack');

  useEffect(() => {
    // Transition to the merged sentence after the initial stagger completes
    const timer = setTimeout(() => {
      setPhase('merged');
    }, 3500); // Wait for stagger + delay
    return () => clearTimeout(timer);
  }, []);

  // Easing inspired by editorial, high-end momentum
  const customEase = [0.25, 1, 0.5, 1];

  const wordVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.4,
        duration: 1.2,
        ease: customEase
      }
    }),
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.8, ease: customEase }
    }
  };

  const mergedVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 1.5, ease: customEase }
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-obsidian">
      {/* Optimized Particles */}
      <ParticlesText words={["Find", "Your", "Home", "Dream", "Home"]} />

      {/* Simplified, High-Performance Gradient Background (Replaces heavy DOM filters) */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{ 
          background: 'radial-gradient(circle at 50% 50%, rgba(201, 168, 76, 0.05) 0%, rgba(10, 10, 10, 1) 70%)',
          willChange: 'opacity'
        }}
      />

      {/* Hero Content */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-20 flex flex-col items-center text-center px-6 max-w-5xl mx-auto mt-24"
      >
        
        {/* Animated Hero Text Area */}
        <div className="h-[240px] md:h-[280px] flex flex-col items-center justify-center mb-10 w-full relative">
          <AnimatePresence mode="wait">
            {phase === 'stack' ? (
              <motion.div 
                key="stack"
                className="flex flex-col items-center gap-2"
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {["Find", "Your", "Home"].map((word, i) => (
                  <motion.h1 
                    key={word}
                    custom={i}
                    variants={wordVariants}
                    className="text-6xl md:text-8xl font-sans font-medium text-white tracking-tight leading-none"
                    style={{ willChange: "transform, opacity" }}
                  >
                    {word}
                  </motion.h1>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="merged"
                variants={mergedVariants}
                initial="hidden"
                animate="visible"
                className="absolute w-full"
              >
                <h1 className="text-5xl md:text-7xl font-sans font-medium text-gradient tracking-tight leading-tight px-4" style={{ willChange: "transform, opacity" }}>
                  Find Your Dream Home
                </h1>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: phase === 'merged' ? 1 : 0, y: phase === 'merged' ? 0 : 15 }}
          transition={{ duration: 1.2, ease: customEase }}
          className="text-lg md:text-xl text-text-secondary/80 mb-14 max-w-2xl leading-relaxed tracking-wide font-light"
          style={{ willChange: "transform, opacity" }}
        >
          {content['hero_desc'] || "Discover editorial-grade properties crafted for the visionary. Step into the future of luxury real estate."}
        </motion.p>

        {/* Global Search Bar (Human Touch: asymmetric shadow, subtle focus transition) */}
        <motion.div
           initial={{ opacity: 0, y: 15 }}
           animate={{ opacity: phase === 'merged' ? 1 : 0, y: phase === 'merged' ? 0 : 15 }}
           transition={{ duration: 1.2, delay: 0.2, ease: customEase }}
           className="w-full max-w-2xl mb-12 relative group"
           style={{ willChange: "transform, opacity" }}
        >
          <div className="relative flex items-center bg-surface-1/40 backdrop-blur-md border border-border-glass rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.12)] group-focus-within:border-gold-primary/50 group-focus-within:bg-surface-1/60 transition-all duration-400 ease-out">
            <div className="pl-6 text-text-secondary group-focus-within:text-gold-primary transition-colors duration-400 delay-75">
              <Search size={20} strokeWidth={1.5} />
            </div>
            <input 
              type="text" 
              placeholder="Search by city, title or architecture..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent px-5 py-5 text-lg text-white font-light focus:outline-none placeholder:text-text-secondary/40"
            />
            <div className="pr-2">
              <Button 
                onClick={() => document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })} 
                className="rounded-xl px-8 h-12 hover:scale-[1.02] transition-transform duration-300 ease-out font-medium bg-gold-primary text-obsidian"
              >
                {content['hero_btn_scan'] || "Explore"}
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'merged' ? 1 : 0 }}
        transition={{ duration: 1.5, delay: 0.5, ease: customEase }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center opacity-70 hover:opacity-100 cursor-pointer transition-opacity duration-300"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-text-secondary mb-4">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="text-gold-primary/70" size={20} strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
}
