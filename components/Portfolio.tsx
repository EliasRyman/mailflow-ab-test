import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';

export const Portfolio: React.FC = () => {
  const cases = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=800&auto=format&fit=crop",
      title: "Fashion Brand",
      result: "Välkomstflöde för klädmärke som ökade konverteringen med 18% på 30 dagar."
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=800&auto=format&fit=crop",
      title: "Tech Accessories",
      result: "Återvinnande av övergivna kundvagnar genererade 450k extra första kvartalet."
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=800&auto=format&fit=crop",
      title: "Beauty & Skincare",
      result: "Segmenterade kampanjer dubblade öppningsfrekvensen till 42%."
    }
  ];

  return (
    <SectionWrapper id="portfolio">
      <div className="mb-12 md:mb-20">
        <h2 className="text-3xl md:text-5xl font-bold font-sans mb-6">
          Utvalda arbeten & <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-gold to-[#F0C000]">Resultat</span>
        </h2>
        <div className="h-1 w-20 bg-brand-gold rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cases.map((item) => (
          <div key={item.id} className="group relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-6 relative bg-gray-900 border border-white/10">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
              
              <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-brand-gold text-xs font-bold tracking-widest uppercase mb-2 block">Case Study</span>
                <h3 className="text-2xl font-bold text-white">{item.title}</h3>
              </div>
            </div>
            <p className="text-gray-300 text-sm md:text-base border-l-2 border-brand-gold/50 pl-4 py-1">
              {item.result}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};