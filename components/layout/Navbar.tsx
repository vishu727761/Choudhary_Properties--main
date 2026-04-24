"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useGlobalState } from '@/components/providers/GlobalProvider';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { searchTerm, setSearchTerm } = useGlobalState();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, type: "spring" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled 
          ? 'glass-panel border-border-glass py-4' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative h-12 sm:h-14 md:h-16 w-auto group-hover:scale-105 transition-transform flex items-center">
            <img 
              src="/logo.png" 
              alt="Choudhary Properties" 
              className="h-full w-auto object-contain"
            />
          </div>
        </Link>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { name: 'Home', href: '#' },
            { name: 'Properties', href: '#properties' },
            { name: 'Compass', href: '#compass' },
            { name: 'About', href: '#about' },
            { name: 'Contact', href: '#contact' }
          ].map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              onClick={(e) => {
                if (item.href.startsWith('#')) {
                  e.preventDefault();
                  const targetId = item.href === '#' ? null : item.href.slice(1);
                  if (targetId) {
                    const el = document.getElementById(targetId);
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }
              }}
              className="text-sm font-medium text-text-secondary hover:text-gold-primary transition-colors relative group"
            >
              {item.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* DESKTOP RIGHT ACTIONS */}
        <div className="hidden md:flex items-center gap-4 relative">
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 300, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="overflow-hidden flex items-center bg-surface-2 border border-border-glass rounded-full px-4 py-2"
              >
                <Search size={16} className="text-text-secondary mr-2 min-w-[16px]" />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search properties, cities..." 
                  className="bg-transparent border-none outline-none text-sm text-text-primary w-full placeholder:text-text-secondary pr-2"
                  autoFocus
                />
                <button className="text-gold-soft hover:text-gold-primary min-w-[16px]">
                  <SlidersHorizontal size={16} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-glass transition-colors text-text-primary"
          >
            {isSearchOpen ? <X size={20} /> : <Search size={20} />}
          </button>
          
          <Button 
            className="rounded-full rounded-tl-lg shadow-[0_0_15px_rgba(201,168,76,0.3)]"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            List Property
          </Button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button 
          className="md:hidden text-text-primary p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden glass-panel border-t border-border-glass mt-4"
          >
            <div className="px-6 py-8 flex flex-col gap-6 text-center">
               {[
                { name: 'Home', href: '#' },
                { name: 'Properties', href: '#properties' },
                { name: 'Compass', href: '#compass' },
                { name: 'About', href: '#about' },
                { name: 'Contact', href: '#contact' }
              ].map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    if (item.href.startsWith('#')) {
                      e.preventDefault();
                      const targetId = item.href === '#' ? null : item.href.slice(1);
                      if (targetId) {
                        const el = document.getElementById(targetId);
                        if (el) {
                          el.scrollIntoView({ behavior: 'smooth' });
                        }
                      } else {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }
                  }}
                  className="text-lg font-medium text-text-primary"
                >
                  {item.name}
                </a>
              ))}
              <Button 
                className="w-full mt-4"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                List Property
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
