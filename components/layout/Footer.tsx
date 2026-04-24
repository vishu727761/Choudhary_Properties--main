"use client";

import { ReactNode } from 'react';
import { Compass, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { useGlobalState } from '@/components/providers/GlobalProvider';

export default function Footer() {
  const { content } = useGlobalState();
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-[#040408] border-t border-border-glass pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gold-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <a href="/" className="flex items-center group mb-6">
              <div className="relative h-16 w-auto flex items-center">
                <img 
                  src="/logo.png" 
                  alt="Choudhary Properties" 
                  className="h-full w-auto object-contain"
                />
              </div>
            </a>
            <p className="text-text-secondary text-sm leading-relaxed mb-8">
              {content['footer_desc'] || "Cinematic luxury real estate curated by Vastu principles. Discover properties perfectly aligned with nature's elements for harmonious living."}
            </p>
            <div className="flex gap-4">
              <SocialLink href="#"><Twitter size={18} /></SocialLink>
              <SocialLink href="#"><Instagram size={18} /></SocialLink>
              <SocialLink href="#"><Linkedin size={18} /></SocialLink>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <FooterLink href="#properties">All Properties</FooterLink>
              <FooterLink href="#compass">The EWNS Compass</FooterLink>
              <FooterLink href="#about">About Us</FooterLink>
              <FooterLink href="#contact">Contact Us</FooterLink>
              <FooterLink href="/admin">Admin Panel</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Directions</h4>
            <ul className="space-y-4">
              <FooterLink href="#">North Facing (Wealth)</FooterLink>
              <FooterLink href="#">East Facing (Health)</FooterLink>
              <FooterLink href="#">West Facing (Stability)</FooterLink>
              <FooterLink href="#">South Facing (Power)</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-sm text-text-secondary">
                <MapPin size={18} className="text-gold-primary mr-3 mt-0.5 shrink-0" />
                <span>{content['footer_address'] || "Sector 17 Plaza, City Centre, Chandigarh 160017"}</span>
              </li>
              <li className="flex items-center text-sm text-text-secondary">
                <Phone size={18} className="text-gold-primary mr-3 shrink-0" />
                <span>{content['footer_phone'] || "+91 98765 43210"}</span>
              </li>
              <li className="flex items-center text-sm text-text-secondary">
                <Mail size={18} className="text-gold-primary mr-3 shrink-0" />
                <span>{content['footer_email'] || "concierge@choudharyproperties.com"}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-text-secondary">
            &copy; {currentYear} {content['footer_copyright'] || "Choudhary Properties. All rights reserved."}
          </p>
          <div className="flex gap-6 text-xs text-text-secondary">
            <a href="#" className="hover:text-gold-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gold-primary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a 
      href={href}
      className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-text-secondary hover:text-obsidian hover:bg-gold-primary transition-all duration-300 transform hover:-translate-y-1"
    >
      {children}
    </a>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <a 
        href={href}
        className="text-sm text-text-secondary hover:text-gold-primary transition-colors inline-flex items-center group"
      >
        <span className="w-0 h-[1px] bg-gold-primary mr-0 group-hover:w-2 group-hover:mr-2 transition-all duration-300" />
        {children}
      </a>
    </li>
  );
}
