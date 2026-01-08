import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { ArrowUpRight } from 'lucide-react';

export const ClientCases: React.FC = () => {
    const cases = [
        {
            image: "/kundcase-tinordic.png",
            alt: "Tinordic Kundcase",
            name: "TINORDIC",
            stat: "22,61%",
            statLabel: "Attributed Revenue of total"
        },
        {
            image: "/kundcase-windowmakers.png",
            alt: "Windowmakers BBQ Kundcase",
            name: "Windowmakers BBQ",
            stat: "38,29%",
            statLabel: "Attributed Revenue of total"
        }
    ];

    return (
        <SectionWrapper id="kundcase" className="py-20">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold font-sans text-white mb-6">
                    KUNDCASE
                </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto px-4">
                {cases.map((client, index) => (
                    <div key={index} className="group relative rounded-3xl overflow-hidden bg-[#0C0C0C] border border-white/10 hover:border-brand-gold/30 transition-all duration-500 hover:-translate-y-2 shadow-2xl">
                        {/* Image Container */}
                        <div className="relative aspect-[4/3] overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                            <img
                                src={client.image}
                                alt={client.alt}
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                            />
                        </div>

                        {/* Content Container */}
                        <div className="p-8 border-t border-white/10 bg-[#0C0C0C] flex flex-col gap-6">
                            <h3 className="text-2xl md:text-3xl font-bold font-sans text-white tracking-tight">{client.name}</h3>

                            <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                                <div className="bg-brand-gold/10 p-2 rounded-xl shrink-0">
                                    <ArrowUpRight className="text-brand-gold" size={20} />
                                </div>
                                <div>
                                    <div className="text-brand-gold text-xs font-bold uppercase tracking-wider mb-1">Resultat</div>
                                    <div className="text-3xl font-bold text-white mb-1 tracking-tight">{client.stat}</div>
                                    <p className="text-gray-400 text-xs font-medium uppercase tracking-wide opacity-80">{client.statLabel}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};
