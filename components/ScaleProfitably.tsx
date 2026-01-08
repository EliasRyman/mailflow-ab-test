import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { TrendingUp, Award, UserCheck } from 'lucide-react';

export const ScaleProfitably: React.FC = () => {
    const stats = [
        {
            icon: <TrendingUp className="text-brand-gold" size={24} />,
            value: "38x ROI",
            label: "Genomsnittlig avkastning"
        },
        {
            icon: <Award className="text-brand-gold" size={24} />,
            value: "E-postspecialist",
            label: "Specialiserad Expertis"
        },
        {
            icon: <UserCheck className="text-brand-gold" size={24} />,
            value: "Direktkontakt",
            label: "Inga mellanhänder"
        }
    ];

    return (
        <SectionWrapper className="py-24 bg-[#080907]">
            <div className="max-w-3xl mx-auto px-4 mb-20">
                <h2 className="text-3xl md:text-5xl font-bold font-sans text-center mb-16 tracking-tight uppercase text-[#F0F0F0]">
                    Skala lönsamt med <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-gold to-[#F0C000]">e-post</span>
                </h2>

                <div className="space-y-8 text-lg text-[#D0D0D0] leading-relaxed font-body">
                    <p>
                        97% av alla svenskar på internet använder e-post och 68% kollar sin mail <span className="font-bold text-white">dagligen</span>.
                    </p>

                    <p>
                        E-postmarknadsföring har en genomsnittlig ROI på 38x vilket innebär att varje krona du investerar ger dig 38kr tillbaka.
                    </p>

                    <p>
                        Det som ofta hindrar e-handelsföretag från att skala lönsamt är att de förlitar sig på dyra retargeting-annonser istället för att konvertera leads med hyperspecifika, automatiserade e-post utskick.
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
                {stats.map((stat, index) => (
                    <div key={index} className="group relative flex flex-col items-center justify-center py-6 px-6 rounded-2xl border bg-[#0E0E0E] border-brand-gold/40 shadow-[0_0_20px_-10px_rgba(212,175,55,0.2)] transition-all duration-500 hover:-translate-y-1">

                        {/* Hover Glow */}
                        <div className="absolute inset-0 bg-brand-gold/[0.05] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="mb-3 text-brand-gold group-hover:scale-110 transition-transform duration-500">
                                {React.cloneElement(stat.icon as React.ReactElement, { size: 24 })}
                            </div>
                            <h3 className="text-xl md:text-2xl font-bold font-sans text-white mb-1 tracking-tight">{stat.value}</h3>
                            <p className="text-gray-400 text-xs uppercase tracking-wider font-semibold group-hover:text-white transition-colors">{stat.label}</p>
                        </div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};
