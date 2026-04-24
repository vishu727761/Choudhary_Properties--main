"use client";

import { useParams, useRouter } from 'next/navigation';
import { useGlobalState } from '@/components/providers/GlobalProvider';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  MapPin, 
  Maximize, 
  ShieldCheck, 
  Calendar, 
  Zap, 
  CheckCircle2,
  Phone,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { InquiryModal } from '@/components/modals/InquiryModal';

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { properties } = useGlobalState();
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const property = properties.find(p => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-obsidian text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Property Not Found</h1>
          <Button onClick={() => router.push('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian text-text-primary pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Back Link */}
        <button 
          onClick={() => router.back()}
          className="flex items-center gap-2 text-text-secondary hover:text-gold-primary transition-all mb-8 group"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Back to Listings
        </button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Images */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="aspect-[4/3] rounded-3xl overflow-hidden glass-panel border border-border-glass relative group">
              <img 
                src={property.image} 
                alt={property.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute top-6 left-6 flex gap-2">
                {property.isFeatured && (
                  <Badge className="bg-gold-primary/20 text-gold-primary border border-gold-primary shadow-[0_0_15px_var(--gold-primary)]">
                    Elite Listing
                  </Badge>
                )}
                <Badge className="bg-obsidian/80 backdrop-blur-md border-gold-soft/50 text-gold-soft">
                  {property.type}
                </Badge>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
               {[1, 2, 3].map((_, i) => (
                 <div key={i} className="aspect-square rounded-2xl overflow-hidden glass-panel border border-border-glass opacity-60 hover:opacity-100 transition-all cursor-pointer">
                   <img src={property.image} className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all" />
                 </div>
               ))}
            </div>
          </motion.div>

          {/* Right: Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="text-gold-primary font-bold tracking-widest text-sm uppercase">Reference: {property.id}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-border-glass" />
                <span className="text-text-secondary text-sm">Added on {new Date().toLocaleDateString()}</span>
              </div>
              <h1 className="text-5xl font-black text-white mb-4 leading-tight">{property.title}</h1>
              <div className="flex items-center gap-4 text-xl">
                <div className="flex items-center gap-2 text-gold-primary font-bold drop-shadow-[0_0_10px_var(--gold-primary)]">
                  <span className="text-3xl">{property.priceLabel}</span>
                </div>
                <span className="text-text-secondary">/ total price</span>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 glass-panel rounded-2xl border border-border-glass">
              <div className="text-center md:border-r border-border-glass last:border-0">
                <p className="text-[10px] uppercase tracking-widest text-text-secondary mb-1">Location</p>
                <div className="flex items-center justify-center gap-1 font-bold text-white">
                  <MapPin size={14} className="text-gold-primary" />
                  {property.city}
                </div>
              </div>
              <div className="text-center md:border-r border-border-glass last:border-0">
                <p className="text-[10px] uppercase tracking-widest text-text-secondary mb-1">Architecture</p>
                <div className="flex items-center justify-center gap-1 font-bold text-white">
                  <Zap size={14} className="text-gold-primary" />
                  {property.area} sqft
                </div>
              </div>
              <div className="text-center md:border-r border-border-glass last:border-0">
                <p className="text-[10px] uppercase tracking-widest text-text-secondary mb-1">Vastu Score</p>
                <div className="flex items-center justify-center gap-1 font-bold text-white">
                   <ShieldCheck size={14} className="text-gold-primary" />
                   {property.vastuScore}/5
                </div>
              </div>
              <div className="text-center md:border-r border-border-glass last:border-0">
                <p className="text-[10px] uppercase tracking-widest text-text-secondary mb-1">Facing</p>
                <div className="flex items-center justify-center gap-1 font-bold text-white">
                   <ArrowRight size={14} className="text-gold-primary" />
                   {property.facing}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-8 h-px bg-gold-primary" />
                Description
              </h3>
              <p className="text-text-secondary leading-relaxed text-lg italic">
                "{property.description}"
              </p>
            </div>

            <div className="space-y-4">
               <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="w-8 h-px bg-gold-primary" />
                Elite Features
              </h3>
              <div className="grid grid-cols-2 gap-y-3 gap-x-6">
                {property.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 group">
                    <div className="w-6 h-6 rounded-full bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center shrink-0 group-hover:bg-gold-primary/20 transition-all">
                      <CheckCircle2 size={12} className="text-gold-primary" />
                    </div>
                    <span className="text-text-secondary group-hover:text-text-primary transition-all">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-border-glass flex flex-col md:flex-row gap-6">
              <Button 
                onClick={() => setIsInquiryOpen(true)}
                className="flex-grow py-8 text-xl font-black gap-3 shadow-[0_0_30px_rgba(0,243,255,0.2)] hover:shadow-[0_0_50px_rgba(0,243,255,0.4)] transition-all"
              >
                <Phone size={24} />
                Contact Owner Now
              </Button>
              <div className="flex items-center gap-4 px-6 py-4 glass-panel rounded-xl border border-border-glass">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gold-primary/30">
                  <img src="https://ui-avatars.com/api/?name=Admin&background=00f3ff&color=030014" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-text-secondary">Owner/Manager</p>
                  <p className="font-bold text-white">Choudhary Properties</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel p-4 rounded-xl border border-border-glass flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold-soft/10 flex items-center justify-center text-gold-soft">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="text-xs text-text-secondary">RERA Verified</p>
                  <p className="text-sm font-bold">{property.rera}</p>
                </div>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-border-glass flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gold-soft/10 flex items-center justify-center text-gold-soft">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-xs text-text-secondary">Possession</p>
                  <p className="text-sm font-bold">{property.possession}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <InquiryModal 
        property={property} 
        isOpen={isInquiryOpen} 
        onClose={() => setIsInquiryOpen(false)} 
      />
    </div>
  );
}
