"use client";

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { MapPin, Info } from 'lucide-react';
import { useGlobalState } from '@/components/providers/GlobalProvider';

// Dynamic import for Leaflet components to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false });

export function MapSection() {
  const { filteredProperties } = useGlobalState();
  const [L, setL] = useState<any>(null);

  useEffect(() => {
    // Only fetch Leaflet on the client
    import('leaflet').then((mod) => {
      setL(mod);
    });
  }, []);

  if (!L) return null;

  // Custom icon setup
  const customIcon = L.icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png', // Or a local neon icon
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });

  return (
    <section id="map" className="py-24 bg-obsidian relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-primary to-transparent opacity-30" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-12"
        >
          <div className="mb-4 inline-block px-4 py-1.5 rounded-full border border-gold-primary/30 bg-gold-primary/10">
            <span className="text-xs font-bold tracking-[0.3em] text-gold-primary uppercase flex items-center gap-2">
              <MapPin size={12} /> Global Discovery Grid
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-black text-white mb-4 tracking-tighter">
            Spatial Navigation
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Explore our curated inventory in the physical realm. Interact with architecture nodes 
            mapped across local sectors.
          </p>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="h-[600px] w-full rounded-3xl overflow-hidden glass-panel border border-border-glass shadow-[0_0_50px_rgba(0,0,0,0.5)] relative"
        >
          {/* Neon overlay for the map container */}
          <div className="absolute inset-0 z-10 pointer-events-none border-[12px] border-obsidian/40" />
          
          <MapContainer 
            center={[30.7333, 76.7794]} 
            zoom={13} 
            className="h-full w-full grayscale-[0.8] invert-[0.1]"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            {filteredProperties.map((prop) => (
              prop.lat && prop.lng && (
                <Marker 
                  key={prop.id} 
                  position={[prop.lat, prop.lng]} 
                  icon={customIcon}
                >
                  <Popup>
                    <div className="bg-surface-2 p-1 text-text-primary rounded-lg min-w-[200px]">
                      <div className="h-24 w-full rounded-lg overflow-hidden mb-2">
                        <img src={prop.image} className="h-full w-full object-cover" />
                      </div>
                      <h4 className="font-bold text-obsidian text-sm">{prop.title}</h4>
                      <p className="text-xs text-text-secondary mb-2">{prop.city} • {prop.priceLabel}</p>
                      <button 
                        onClick={() => window.location.href = `/properties/${prop.id}`}
                        className="w-full py-2 bg-obsidian text-white rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-gold-primary hover:text-obsidian transition-all"
                      >
                        View System Data
                      </button>
                    </div>
                  </Popup>
                </Marker>
              )
            ))}
          </MapContainer>
        </motion.div>
      </div>
    </section>
  );
}
