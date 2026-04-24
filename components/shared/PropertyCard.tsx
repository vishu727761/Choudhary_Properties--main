"use client";

import { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Heart, MapPin, Maximize } from 'lucide-react';
import { Property, FacingDirection } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { InquiryModal } from '@/components/modals/InquiryModal';

export function PropertyCard({ property, index = 0 }: { property: Property, index?: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Anti-gravity delay to stagger the floating animations based on index
  const floatDelay = index * 0.2;

  // 3D Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const facingColors: Record<FacingDirection, string> = {
    N: 'text-blue-400 border-blue-400/50 shadow-[0_0_10px_rgba(96,165,250,0.5)]',
    E: 'text-green-400 border-green-400/50 shadow-[0_0_10px_rgba(74,222,128,0.5)]',
    W: 'text-orange-400 border-orange-400/50 shadow-[0_0_10px_rgba(251,146,60,0.5)]',
    S: 'text-purple-400 border-purple-400/50 shadow-[0_0_10px_rgba(192,132,252,0.5)]',
  };

  return (
    <>
      <motion.div
        style={{ perspective: 1000, animationDelay: `${floatDelay}s` } as any}
        className={`animate-anti-gravity h-full`}
      >
        <motion.div 
          ref={cardRef}
          className="glass-panel rounded-2xl overflow-hidden cursor-pointer h-full flex flex-col transition-shadow duration-500 border border-border-glass backdrop-blur-xl bg-surface-glass group/card"
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          whileHover={{ boxShadow: '0 0 40px rgba(0,243,255,0.3), inset 0 0 20px rgba(176,38,255,0.2)' }}
        >
          <div className="relative h-64 overflow-hidden" style={{ transform: "translateZ(30px)" }}>
            <motion.img 
              src={property.image} 
              alt={property.title}
              className="w-full h-full object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
              animate={{ scale: isHovered ? 1.1 : 1 }}
              transition={{ duration: 0.6 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-1 via-transparent to-transparent opacity-80" />
            
            <div className="absolute top-4 left-4 flex gap-2">
              {property.isFeatured && (
                <Badge className="bg-gold-primary/20 text-gold-primary border border-gold-primary shadow-[0_0_15px_var(--gold-primary)] backdrop-blur-md">
                  Featured
                </Badge>
              )}
              <Badge className={`${facingColors[property.facing]} bg-obsidian/80 backdrop-blur-md`}>
                {property.facing} Facing
              </Badge>
            </div>
            <button 
              className="absolute top-4 right-4 p-2 rounded-full glass-panel hover:bg-gold-soft/20 transition-colors border border-white/10 z-10"
              onClick={(e) => {
                e.stopPropagation();
                setIsLiked(!isLiked);
              }}
            >
              <Heart 
                size={18} 
                className={isLiked ? "fill-accent-rose text-accent-rose drop-shadow-[0_0_10px_rgba(255,0,85,0.8)]" : "text-white"} 
              />
            </button>
          </div>

          <div className="p-6 flex flex-col flex-grow relative overflow-hidden" style={{ transform: "translateZ(40px)" }}>
            {isHovered && (
              <div className="absolute inset-0 bg-gradient-to-tr from-gold-primary/5 to-transparent pointer-events-none" />
            )}
            
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-sans text-xl font-bold text-text-primary pr-2 drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">
                {property.title}
              </h3>
              <span className="text-gold-primary font-bold whitespace-nowrap drop-shadow-[0_0_8px_var(--gold-primary)] bg-gold-primary/10 px-2 py-1 rounded-md text-sm border border-gold-primary/30">
                {property.priceLabel}
              </span>
            </div>

            <div className="flex items-center text-text-secondary text-sm mb-4">
              <MapPin size={14} className="mr-1 text-gold-soft" />
              <span className="text-gold-soft/80">{property.city}</span>
              <span className="mx-2">•</span>
              <Maximize size={14} className="mr-1 text-gold-soft" />
              <span className="text-gold-soft/80">{property.area} sqft</span>
            </div>

            <p className="text-sm text-text-secondary line-clamp-2 mb-4 flex-grow opacity-80">
              {property.description}
            </p>

            <div className="pt-4 border-t border-border-glass mt-auto flex justify-between items-center relative z-10 gap-3">
              <Button 
                onClick={(e) => {
                  e.stopPropagation();
                  setIsInquiryOpen(true);
                }}
                className="bg-gold-primary/10 text-gold-primary border border-gold-primary/30 hover:bg-gold-primary hover:text-obsidian px-3 h-9 text-[10px] uppercase font-bold"
              >
                Inquire
              </Button>
              <Link href={`/properties/${property.id}`} className="flex-grow">
                <Button variant="ghost" className="w-full text-gold-primary hover:text-white hover:bg-gold-primary/20 hover:shadow-[0_0_15px_var(--gold-primary)] px-2 h-9 text-[10px] uppercase tracking-wider backdrop-blur-md">
                  View Details
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <InquiryModal 
        property={property} 
        isOpen={isInquiryOpen} 
        onClose={() => setIsInquiryOpen(false)} 
      />
    </>
  );
}
