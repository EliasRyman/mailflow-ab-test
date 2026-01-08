import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';

export const Showcase: React.FC = () => {
  return (
    <SectionWrapper className="!pb-0 md:!pb-10 overflow-visible z-20">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-sans mb-6">
          Design som <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-gold to-[#F0C000]">konverterar</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Vi skapar visuella upplevelser som inte bara bygger varumärke, utan aktivt driver försäljning genom optimerad UX och copy.
        </p>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Glow Effect behind the image */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-brand-gold/10 blur-[100px] rounded-full pointer-events-none"></div>

        {/* Main Showcase Image - Frame removed as per request */}
        <div className="relative z-10 overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl">
          <img
            src="/mail-showcase.png"
            alt="Mailflow exempel på popups och e-postdesign"
            className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-700 ease-out"
          />
        </div>
      </div>
    </SectionWrapper>
  );
};