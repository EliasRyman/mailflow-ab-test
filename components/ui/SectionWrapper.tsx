import React from 'react';

interface SectionWrapperProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  withGlow?: boolean;
  animatedGrid?: boolean;
  containerClassName?: string;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({
  id,
  className = '',
  children,
  withGlow = false,
  animatedGrid = false,
  containerClassName = ''
}) => {
  return (
    <section id={id} className={`relative py-20 md:py-32 overflow-hidden ${className}`}>
      {/* Grid Texture Background with Wave Sweep */}
      {animatedGrid && (
        <>
          {/* Base Grid Layer (Static/Subtle) */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.03] animate-grid-flow"
            style={{
              backgroundImage: 'linear-gradient(#FFDC2C 1px, transparent 1px), linear-gradient(90deg, #FFDC2C 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              maskImage: 'radial-gradient(circle at center, black, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(circle at center, black, transparent 80%)'
            }}
          />
          {/* Diagonal Sweep Layer (The Wave) */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.1] animate-sweep"
            style={{
              backgroundImage: 'linear-gradient(#FFDC2C 1px, transparent 1px), linear-gradient(90deg, #FFDC2C 1px, transparent 1px)',
              backgroundSize: '40px 40px',
              maskImage: 'linear-gradient(135deg, transparent 45%, black 50%, transparent 55%)',
              WebkitMaskImage: 'linear-gradient(135deg, transparent 45%, black 50%, transparent 55%)',
              maskSize: '250% 250%',
              WebkitMaskSize: '250% 250%'
            }}
          />
        </>
      )}

      {/* Atmospheric Glow Points */}
      {withGlow && (
        <>
          <div className="absolute top-[-10%] left-[10%] w-[400px] h-[400px] bg-brand-gold/10 blur-[120px] rounded-full pointer-events-none animate-pulse-slow" />
          <div className="absolute bottom-[-10%] right-[10%] w-[350px] h-[350px] bg-brand-gold/5 blur-[100px] rounded-full pointer-events-none animate-pulse-slow [animation-delay:4s]" />

          {/* Animated Light Beam */}
          <div className="absolute top-0 left-1/3 w-[1px] h-full bg-gradient-to-b from-transparent via-brand-gold/20 to-transparent blur-[1px] opacity-20 animate-pulse-slow" />
        </>
      )}

      <div className={`container mx-auto px-4 relative z-10 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
};