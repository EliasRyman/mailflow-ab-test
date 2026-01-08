import React, { useState } from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Button } from './ui/Button';
import { X, ArrowRight } from 'lucide-react';

export const Showcase: React.FC = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  return (
    <SectionWrapper id="emails" className="!pb-0 md:!pb-10 overflow-visible z-20">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-sans mb-6">
          Mail som <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-gold to-[#F0C000]">konverterar</span>
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
          Vi skapar optimerade Abandoned Cart-flöden, strategiska e-postkampanjer och engagerande Welcome Flows.
        </p>

        <Button
          variant="primary"
          onClick={() => setIsPopupOpen(true)}
        >
          Se Welcome Flow exempel <ArrowRight size={20} className="ml-2" />
        </Button>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Glow Effect behind the image */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-brand-gold/10 blur-[100px] rounded-full pointer-events-none"></div>

        {/* Main Showcase Image - Frame removed as per request */}
        <div className="relative z-10 overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl">
          <img
            src="/mail-showcase.png"
            alt="Mailflow exempel på popups och e-postdesign"
            className="w-full h-auto object-cover transform hover:scale-[1.01] transition-transform duration-700 ease-out"
          />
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
              <h3 className="text-2xl md:text-3xl font-bold font-sans mb-4 text-white">Welcome Flow Exempel</h3>
              <p className="text-gray-400 mb-8">Här kommer exempel på våra Welcome Flows.</p>

              {/* Placeholder for future images */}
              <div className="space-y-8">
                <div className="rounded-xl border border-white/10 overflow-hidden">
                  <img
                    src="/welcome-flow.png"
                    alt="Welcome Flow Exempel 1"
                    className="w-full h-auto"
                  />
                </div>
                <div className="rounded-xl border border-white/10 overflow-hidden">
                  <img
                    src="/welcome-flow-2.png"
                    alt="Welcome Flow Exempel 2"
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </SectionWrapper>
  );
};