import React from 'react';
import { TrendingUp, Award, UserCheck } from 'lucide-react';
import { SectionWrapper } from './ui/SectionWrapper';

export const Results: React.FC = () => {
  const stats = [
    {
      icon: <TrendingUp className="text-brand-gold" size={24} />,
      value: "38x ROI",
      label: "Genomsnittlig avkastning",
      desc: "På investerat kapital inom e-post."
    },
    {
      icon: <Award className="text-brand-gold" size={24} />,
      value: "E-postspecialist",
      label: "100% Fokus",
      desc: "På att driva tillväxt för webbutiker."
    },
    {
      icon: <UserCheck className="text-brand-gold" size={24} />,
      value: "Direktkontakt",
      label: "Inga mellanhänder",
      desc: "Du arbetar direkt med mig, Anton."
    }
  ];

  return (
    <div className="border-y border-white/5 bg-[#000000] relative">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-15 pointer-events-none"></div>

      <SectionWrapper className="!py-10 md:!py-14">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="group relative p-6 md:p-8 rounded-[1.5rem] bg-white/[0.02] border border-white/10 hover:border-brand-gold/30 transition-all duration-500 hover:-translate-y-1">
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-brand-gold/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[1.5rem]" />

              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-xl bg-brand-gold/10 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-brand-gold/20 transition-all duration-500">
                  {stat.icon}
                </div>
                <h3 className="text-3xl md:text-3xl font-extrabold font-sans text-white mb-2 tracking-tight">{stat.value}</h3>
                <p className="text-brand-goldMuted font-bold tracking-widest uppercase text-[10px] mb-3">{stat.label}</p>
                <p className="text-[#F0F0F0] text-sm md:text-base leading-relaxed max-w-[220px]">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
};