"use client";

import { motion } from 'framer-motion';
import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card";
import { useGlobalState } from '@/components/providers/GlobalProvider';

export function WelcomeSection() {
  const { content } = useGlobalState();
  const customEase = [0.25, 1, 0.5, 1];

  return (
    <section id="about" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10 w-full bg-obsidian">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 1, ease: customEase }}
      >
        <Card className="w-full min-h-[600px] bg-surface-1 border-border-glass relative overflow-hidden flex flex-col md:flex-row shadow-2xl rounded-3xl" style={{ willChange: "transform" }}>
          
          {/* Subtle Ambient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-gold-primary/5 via-transparent to-transparent pointer-events-none" />

          {/* Left content */}
          <div className="flex-1 p-10 md:p-20 relative z-10 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.2, delay: 0.2, ease: customEase }}
              style={{ willChange: "transform, opacity" }}
            >
              <div className="mb-8 inline-block px-5 py-2 rounded-full border border-gold-primary/20 bg-gold-primary/5">
                <span className="text-xs font-semibold tracking-widest text-gold-primary uppercase">
                  {content['welcome_badge'] || "The Foundation"}
                </span>
              </div>
              <h2 className="text-5xl md:text-6xl font-sans font-medium mb-8 leading-tight tracking-tight text-text-primary">
                {content['welcome_title_1'] || "Welcome"} <br />
                <span className="relative inline-block mt-3 text-gold-soft">
                  {content['welcome_title_2'] || "To Excellence"}
                  <motion.span 
                    className="absolute -bottom-3 left-0 h-[2px] bg-gold-primary"
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 1.5, ease: customEase }}
                  />
                </span>
              </h2>
              <p className="text-text-secondary/90 text-lg md:text-xl leading-relaxed max-w-lg font-light">
                {content['welcome_desc'] || "We believe that a home is more than just square footage. It's the canvas for your life's best moments. Discover curated spaces designed with an unmatched attention to detail."}
              </p>
            </motion.div>
          </div>

          {/* Right content - Spline 3D Scene */}
          <div className="flex-1 relative min-h-[400px] md:min-h-[600px] w-full bg-surface-2/30">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.5, delay: 0.4, ease: customEase }}
              className="absolute inset-0 w-full h-full"
            >
              <SplineScene 
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </Card>
      </motion.div>
    </section>
  );
}
