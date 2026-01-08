import React, { useState } from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Button } from './ui/Button';
import { X, ArrowRight } from 'lucide-react';

export const Problem: React.FC = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <SectionWrapper id="popups" containerClassName="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="order-2 md:order-2 relative flex justify-center">
          <img
            src="/optin-rates-transparent-v2.png"
            alt="Jämförelse av opt-in rates"
            className="max-w-full max-h-[700px] w-auto h-auto object-contain relative z-10 transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="order-1 md:order-1">
          <h2 className="text-3xl md:text-5xl font-bold font-sans mb-6">
            <span className="text-white">POP-UP RESULTAT</span>
          </h2>
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
            <p className="text-white font-medium border-l-4 border-brand-gold pl-4">
              Branschresultatet är 2.9% och här är våra.
            </p>

            <Button
              variant="primary"
              onClick={() => setIsPopupOpen(true)}
              className="mt-6"
            >
              Se exempel på popups <ArrowRight size={20} className="ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* Modal Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setIsPopupOpen(false)}>
          <div className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setIsPopupOpen(false)}
              className="fixed top-6 right-6 p-3 bg-black/80 hover:bg-black rounded-full text-white transition-all z-[110] border border-white/10 shadow-lg"
            >
              <X size={28} />
            </button>
            <div className="text-center">
              <h3 className="text-2xl md:text-3xl font-bold font-sans mb-4 text-white">Popup Exempel</h3>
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