import React from 'react';
import { ArrowRight } from 'lucide-react';

export const LogoMarquee: React.FC = () => {
  const logos = [
    "Sanabul",
    "Nixon",
    "Lusa",
    "German Car Accessories",
    "Gains in Bulk",
    "HealFast",
    "Kosherwine",
    "LivFresh"
  ];

  const handleCaseStudiesClick = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-[#131011] overflow-hidden relative border-b border-white/5">
      <div className="container mx-auto px-4 mb-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold font-sans mb-4">
          Högpresterande e-handlare som litar på <span className="text-brand-gold">Mailflow</span>.
        </h2>


      </div>

      <div className="relative w-full overflow-hidden">
        {/* Gradient Masks */}
        <div className="absolute top-0 left-0 w-20 md:w-40 h-full bg-gradient-to-r from-[#131011] to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-20 md:w-40 h-full bg-gradient-to-l from-[#131011] to-transparent z-10"></div>

        <div className="flex w-max animate-marquee">
          {/* Double the list for infinite seamless loop */}
          {[...logos, ...logos, ...logos].map((logo, index) => (
            <div key={index} className="mx-8 md:mx-12 flex items-center justify-center min-w-[150px] h-20 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-default">
              {/* Using text representation for brands as no SVG paths provided, styled to look like logos */}
              <span className="text-2xl md:text-3xl font-bold font-sans tracking-tight text-white/80">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};