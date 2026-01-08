import React, { useEffect } from 'react';
import { SectionWrapper } from './ui/SectionWrapper';

export const Calendly: React.FC = () => {
  useEffect(() => {
    const head = document.querySelector('head');
    const script = document.createElement('script');
    script.setAttribute('src', 'https://assets.calendly.com/assets/external/widget.js');
    script.setAttribute('async', 'true');
    head?.appendChild(script);

    return () => {
      // Cleanup might be tricky with external scripts, but usually acceptable for single page landing
      if (head && script.parentNode === head) {
        head.removeChild(script);
      }
    };
  }, []);

  return (
    <SectionWrapper id="contact" className="py-10">
      <div className="text-center mb-10">
         <h2 className="text-3xl md:text-4xl font-bold font-sans text-white">Boka Strategimöte</h2>
         <p className="text-gray-400 mt-2">Hitta en tid som passar dig.</p>
      </div>
      <div 
        className="calendly-inline-widget w-full rounded-2xl overflow-hidden border border-white/5 bg-white/[0.02]" 
        data-url="https://calendly.com/anton-mailflowsweden?background_color=000000&text_color=ffffff&primary_color=ffdc2c" 
        style={{ minWidth: '320px', height: '700px' }} 
      />
    </SectionWrapper>
  );
};