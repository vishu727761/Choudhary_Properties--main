"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGlobalState } from '@/components/providers/GlobalProvider';
import { Property } from '@/lib/types';

interface InquiryModalProps {
  property: Property;
  isOpen: boolean;
  onClose: () => void;
}

export function InquiryModal({ property, isOpen, onClose }: InquiryModalProps) {
  const { addInquiry } = useGlobalState();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: `Hi, I'm interested in ${property.title}. Please provide more details.`
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addInquiry({
      ...formData,
      propertyId: property.id,
      propertyName: property.title
    });
    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: `Hi, I'm interested in ${property.title}. Please provide more details.` });
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-obsidian/80 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative glass-panel w-full max-w-lg rounded-3xl overflow-hidden border border-border-glass shadow-[0_0_50px_rgba(0,243,255,0.15)]"
          >
            {isSubmitted ? (
              <div className="p-12 text-center space-y-4">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                  className="w-20 h-20 bg-gold-primary/20 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle size={40} className="text-gold-primary" />
                </motion.div>
                <h2 className="text-2xl font-black text-gradient">Request Sent!</h2>
                <p className="text-text-secondary">Your request has been sent successfully. The owner will contact you shortly.</p>
              </div>
            ) : (
              <>
                <div className="p-8 border-b border-border-glass bg-surface-glass">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-bold text-gold-primary uppercase tracking-widest block mb-1">Inquiry Form</span>
                      <h2 className="text-2xl font-black text-white">{property.title}</h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-surface-2 rounded-full transition-all">
                      <X size={20} className="text-text-secondary" />
                    </button>
                  </div>
                  <p className="text-sm text-text-secondary">Fill out the form below and we'll get back to you within 24 hours.</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-4">
                  <div className="space-y-4">
                    <div className="grid gap-2">
                      <label className="text-xs font-bold text-text-secondary uppercase">Full Name</label>
                      <input 
                        required
                        className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary transition-all text-sm"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <label className="text-xs font-bold text-text-secondary uppercase">Email</label>
                        <input 
                          required
                          type="email"
                          className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary transition-all text-sm"
                          value={formData.email}
                          onChange={e => setFormData({...formData, email: e.target.value})}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div className="grid gap-2">
                        <label className="text-xs font-bold text-text-secondary uppercase">Phone</label>
                        <input 
                          required
                          type="tel"
                          className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 focus:outline-none focus:border-gold-primary transition-all text-sm"
                          value={formData.phone}
                          onChange={e => setFormData({...formData, phone: e.target.value})}
                          placeholder="+91 00000 00000"
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <label className="text-xs font-bold text-text-secondary uppercase">Your Message</label>
                      <textarea 
                        required
                        className="bg-surface-1 border border-border-glass rounded-xl px-4 py-3 h-24 focus:outline-none focus:border-gold-primary transition-all text-sm resize-none"
                        value={formData.message}
                        onChange={e => setFormData({...formData, message: e.target.value})}
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full py-6 mt-4 gap-2 text-lg font-bold group">
                    <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    Submit Request
                  </Button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
