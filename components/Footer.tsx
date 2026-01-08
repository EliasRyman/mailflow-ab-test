import React from 'react';
import { Logo } from './Logo';
import { Facebook, Linkedin, Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Glow at bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-brand-gold/5 blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 mb-16">
          <div className="flex flex-col items-center md:items-start">
            <Logo className="mb-4" />
            <p className="text-gray-500 text-sm max-w-xs text-center md:text-left">
              Vi hjälper e-handlare att skala genom datadriven e-postmarknadsföring och automatisering.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="https://www.facebook.com/profile.php?id=61574531009342" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:bg-white/10 transition-colors">
              <Facebook size={20} />
            </a>
            <a href="https://www.linkedin.com/company/mailflowsweden/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:bg-white/10 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="https://www.instagram.com/mailflowsweden/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:bg-white/10 transition-colors">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Mailflow Sweden. Alla rättigheter förbehållna.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-400">Sekretesspolicy</a>
            <a href="#" className="hover:text-gray-400">Villkor</a>
          </div>
        </div>
      </div>
    </footer>
  );
};