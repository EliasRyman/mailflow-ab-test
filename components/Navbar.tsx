import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Button } from './ui/Button';
import { Menu, X, ArrowRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Kundcase', href: '#kundcase' },
    { name: 'Pop-ups', href: '#popups' },
    { name: 'Emails', href: '#emails' },
    { name: 'Processen', href: '#process' },
    { name: 'Om oss', href: '#om-mig' },
    { name: 'FAQ', href: '#faq' },
  ];

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCalendlyClick = () => {
    setIsMenuOpen(false);
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-4 left-0 right-0 mx-auto z-50 transition-all duration-300 w-[95%] md:w-fit
          ${isScrolled || isMenuOpen ? 'bg-black/80 backdrop-blur-md border border-brand-goldMuted/30 shadow-lg shadow-black/50' : 'bg-transparent border border-transparent'}
          rounded-2xl md:rounded-full px-4 py-3 md:px-6 md:py-3
        `}
      >
        <div className="flex items-center justify-between gap-8">
          <a href="#" className="hover:opacity-90 transition-opacity" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <Logo />
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-sm font-medium text-gray-300 hover:text-brand-gold transition-colors font-sans"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile CTA: Always Visible */}
            <Button variant="primary" onClick={handleCalendlyClick} className="!py-2 !px-4 text-xs md:text-sm">
              Boka möte
            </Button>

            {/* Hamburger */}
            <button
              className="md:hidden text-brand-gold p-1"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden pt-6 pb-4 flex flex-col gap-4 animate-fadeIn">
            <div className="h-[1px] w-full bg-white/10 mb-2"></div>
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-left text-lg font-medium text-gray-200 hover:text-brand-gold py-2"
              >
                {link.name}
              </button>
            ))}
            <div className="h-[1px] w-full bg-white/10 my-2"></div>
            <Button variant="outline" fullWidth onClick={() => handleNavClick('#audit')}>
              Få gratis vinstanalys <ArrowRight size={16} />
            </Button>
          </div>
        )}
      </nav>
    </>
  );
};