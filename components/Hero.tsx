import React from 'react';
import { Button } from './ui/Button';
import { ArrowRight, BarChart2 } from 'lucide-react';
import { SectionWrapper } from './ui/SectionWrapper';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SectionWrapper className="min-h-screen flex items-center justify-center pt-32 md:pt-20" withGlow animatedGrid>
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">

        {/* Premium Animated Badge */}
        <div className="relative mb-10 group cursor-default scale-95 md:scale-100">
          {/* Main Badge Body */}
          <div className="relative flex items-center gap-3 px-6 py-2 rounded-full bg-black/15 border border-[#FFCC00]/50 backdrop-blur-md z-10">
            {/* Solid Gold Point */}
            <div className="w-2 h-2 rounded-full bg-[#FFCC00] shadow-[0_0_12px_#FFCC00]" />

            <span className="text-[10px] md:text-xs font-medium text-white tracking-[0.15em] uppercase">
              En renodlad E-post & SMS-byrå
            </span>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold font-sans tracking-tight mb-6 leading-[1.1]">
          Vi ökar <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-gold to-[#F0C000]">lönsamheten</span> <br />
          För E-handelsföretag
        </h1>

        <p className="text-lg md:text-xl text-[#F0F0F0] font-body leading-relaxed max-w-2xl mb-10">
          Jag hjälper seriösa ehandlare som omsätter minst 400k i månaden bygga och optimera system som förvandlar besökare till lojala kunder så att du kan fokusera på att skala verksamheten.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Button variant="primary" onClick={() => scrollTo('audit')} className="sm:min-w-[200px]">
            Få en gratis vinstanalys <BarChart2 size={18} className="ml-2" />
          </Button>
          <Button variant="secondary" onClick={() => scrollTo('contact')} className="sm:min-w-[200px]">
            Boka strategimöte <ArrowRight size={18} className="ml-2" />
          </Button>
        </div>
      </div>
    </SectionWrapper>
  );
};