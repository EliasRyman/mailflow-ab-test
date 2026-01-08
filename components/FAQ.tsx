import React, { useState } from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Plus, Minus, Search, Zap, Settings, Users, FileText } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Alla');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const categories = [
    { id: 'Alla', name: 'Alla frågor', icon: <FileText size={18} />, count: 6 },
    { id: 'Resultat', name: 'Resultat & ROI', icon: <Zap size={18} />, count: 1 },
    { id: 'Teknik', name: 'Teknik & Plattform', icon: <Settings size={18} />, count: 2 },
    { id: 'Samarbete', name: 'Samarbete & Avtal', icon: <Users size={18} />, count: 3 },
  ];

  const faqs = [
    {
      category: 'Resultat',
      question: "Hur snabbt ser jag resultat?",
      answer: "Ofta direkt efter att de första flödena är live. Eftersom vi arbetar med trafik du redan har, börjar insamlingen av e-postadresser och välkomstförsäljningen omedelbart vid lansering."
    },
    {
      category: 'Teknik',
      question: "Måste jag använda Klaviyo?",
      answer: "Ja, jag specialiserar mig exklusivt på Klaviyo. Det är den plattform som ger överlägset bäst datahantering och segmenteringsmöjligheter för e-handlare, vilket direkt korrelerar med högre intäkter."
    },
    {
      category: 'Teknik',
      question: "Kan ni hjälpa till att migrera från Mailchimp?",
      answer: "Absolut. Vi hanterar hela flytten av data, listor och existerande mallar så att övergången sker sömlöst utan att ni tappar viktig historik."
    },
    {
      category: 'Samarbete',
      question: "Binder jag upp mig på lång sikt?",
      answer: "Nej. Vi arbetar vanligtvis med en inledande setup-fas, därefter löpande optimering med kort uppsägningstid. Jag tror på att leverera resultat som får dig att vilja stanna, inte tvinga kvar dig med kontrakt."
    },
    {
      category: 'Samarbete',
      question: "Vad kostar det?",
      answer: "Prisättningen baseras på era behov och storleken på er e-handel. Vi erbjuder oftast ett fast paketpris för setup och därefter en månatlig retainer för optimering."
    },
    {
      category: 'Samarbete',
      question: "Gör ni även designen för mailen?",
      answer: "Ja, vi är helhetsleverantör. Vi står för strategi, copy, design och teknisk implementation. Allt för att säkerställa att varumärket kommuniceras konsekvent och säljande."
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'Alla' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <SectionWrapper id="faq" className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <span className="px-3 py-1 rounded-full border border-brand-gold/30 bg-brand-gold/10 text-brand-gold text-xs font-bold uppercase tracking-wider mb-4 inline-block">FAQ</span>
        <h2 className="text-3xl md:text-5xl font-bold font-sans mb-6">
          Vanliga frågor
        </h2>
        <p className="text-[#F0F0F0] max-w-xl mx-auto">
          Hitta svar på de vanligaste frågorna om hur vi hjälper e-handlare att skala.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-2xl mx-auto mb-16">
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <Search className="text-gray-500" size={20} />
        </div>
        <input
          type="text"
          placeholder="Sök efter frågor..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-12 pr-6 text-white placeholder-gray-500 focus:outline-none focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all"
        />
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-3xl mx-auto">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`relative flex flex-col items-center justify-center py-4 px-4 rounded-2xl border transition-all duration-500 overflow-hidden group
                ${isActive
                  ? 'bg-[#0E0E0E] border-brand-gold/40 shadow-[0_0_20px_-10px_rgba(212,175,55,0.2)]'
                  : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.05] text-gray-400 hover:text-white'
                }`}
            >
              {/* Glow effect for active category */}
              {isActive && (
                <div className="absolute -top-12 -right-12 w-24 h-24 bg-brand-gold/15 blur-[30px] rounded-full pointer-events-none"></div>
              )}

              <div className={`mb-2 relative z-10 transition-all duration-300 ${isActive ? 'text-brand-gold scale-110' : 'text-brand-gold/50 group-hover:text-brand-gold group-hover:scale-110'}`}>
                {cat.icon}
              </div>
              <span className={`relative z-10 font-bold text-xs md:text-sm text-center tracking-tight transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                {cat.name}
              </span>

              {/* Bottom active indicator line */}
              {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-gold to-transparent opacity-60"></div>
              )}
            </button>
          );
        })}
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-4 max-w-3xl mx-auto">
        {filteredFaqs.map((faq, index) => {
          const isSelected = openIndex === index;

          return (
            <div
              key={index}
              className={`relative rounded-2xl border transition-all duration-500 overflow-hidden group
                ${isSelected
                  ? 'bg-[#0E0E0E] border-brand-gold/40 shadow-[0_0_30px_-10px_rgba(212,175,55,0.15)]'
                  : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                }`}
            >
              {/* Premium Glow Effect for Selected Item */}
              {isSelected && (
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-brand-gold/10 blur-[60px] rounded-full pointer-events-none"></div>
              )}

              <button
                className="relative w-full flex items-center justify-between p-4 md:p-6 text-left group z-10"
                onClick={() => setOpenIndex(isSelected ? null : index)}
              >
                <span className={`text-lg md:text-xl font-semibold font-sans tracking-tight transition-all duration-300 
                  ${isSelected ? 'text-brand-gold translate-x-1' : 'text-gray-200 group-hover:text-white'}`}>
                  {faq.question}
                </span>
                <div className={`flex-shrink-0 ml-4 w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300
                  ${isSelected ? 'bg-brand-gold text-black border-brand-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]' : 'bg-white/5 border-white/10 text-gray-400 group-hover:border-white/20 group-hover:text-white'}`}>
                  {isSelected ? <Minus size={20} strokeWidth={2.5} /> : <Plus size={20} strokeWidth={2.5} />}
                </div>
              </button>

              <div
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${isSelected ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 md:px-8 pb-8 pt-2 relative z-10">
                    <div className="h-[1px] w-full bg-brand-gold/30 mb-6"></div>
                    <p className="text-[#F0F0F0] text-base md:text-lg leading-relaxed max-w-2xl">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <div className="text-center text-gray-500 py-12">
            Inga frågor hittades som matchar din sökning.
          </div>
        )}
      </div>
    </SectionWrapper>
  );
};