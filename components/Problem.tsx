import React, { useState } from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { X, ArrowRight } from 'lucide-react';

export const Problem: React.FC = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <SectionWrapper containerClassName="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="order-2 md:order-1 relative flex justify-center">
          <img
            src="/optin-rates-transparent-v2.png"
            alt="Jämförelse av opt-in rates"
            className="max-w-full max-h-[700px] w-auto h-auto object-contain relative z-10 transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="order-1 md:order-2">
          <h2 className="text-3xl md:text-5xl font-bold font-sans mb-6">
            En webbutik utan effektiva popups är som en <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-gold to-[#F0C000]">läckande hink</span>.
          </h2>
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
            <p>
              De flesta e-handlare lägger stora resurser på att driva trafik, men tappar över 95% av sina besökare utan att fånga upp deras kontaktuppgifter.
            </p>
            <p>
              Att förlita sig enbart på annonser gör dina marginaler sårbara för algoritmer. Genom att implementera popups med hög konvertering – där vi når resultat på närmare 20% – förvandlar du anonym trafik till en ägd tillgång.
            </p>
            <p className="text-white font-medium border-l-4 border-brand-gold pl-4">
              Det är det mest effektiva sättet att sänka dina anskaffningskostnader och säkra framtida intäkter oberoende av dyra annonsplattformar.
            </p>

            <button
              onClick={() => setIsPopupOpen(true)}
              className="bg-brand-gold text-black px-6 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-[#F0C000] transition-colors mt-6"
            >
              Se exempel på popups <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Modal Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setIsPopupOpen(false)}>
          <div className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsPopupOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold font-sans mb-4 text-white">Popup Exempel</h3>
              <p className="text-gray-400 mb-8">Här kommer exempel på högkonverterande popups att visas.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <img src="/popup-1.png" alt="Popup exempel 1" className="rounded-xl border border-white/10 w-full h-auto" />
                <img src="/popup-2.png" alt="Popup exempel 2" className="rounded-xl border border-white/10 w-full h-auto" />
                <img src="/popup-3.png" alt="Popup exempel 3" className="rounded-xl border border-white/10 w-full h-auto" />
                <img src="/popup-4.png" alt="Popup exempel 4" className="rounded-xl border border-white/10 w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
};