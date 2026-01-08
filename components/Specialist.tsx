import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { CheckCircle2, XCircle } from 'lucide-react';

export const Specialist: React.FC = () => {
  return (
    <SectionWrapper id="specialist" className="bg-white/[0.02]">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-5xl font-bold font-sans mb-6">
          En <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-gold to-[#F0C000]">personlig expert</span> istället för en opersonlig byrå
        </h2>
        <p className="text-[#F0F0F0] text-lg">
          Till skillnad från stora byråer, där ditt konto ofta hanteras av junior personal, får du här min fulla uppmärksamhet.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Agency Side */}
        <div className="p-8 rounded-3xl bg-white/5 border border-white/5 opacity-75">
          <h3 className="text-xl font-bold font-sans text-gray-300 mb-6 flex items-center gap-3">
            <XCircle className="text-gray-500" /> Traditionell Byrå
          </h3>
          <ul className="space-y-4 text-gray-500">
            <li className="flex items-start gap-3">
              <span className="mt-1 block min-w-[6px] h-[6px] rounded-full bg-gray-600"></span>
              Junior personal hanterar ditt konto
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 block min-w-[6px] h-[6px] rounded-full bg-gray-600"></span>
              Långa svarstider och många kontaktpersoner
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 block min-w-[6px] h-[6px] rounded-full bg-gray-600"></span>
              Fokus på "timmar" istället för resultat
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 block min-w-[6px] h-[6px] rounded-full bg-gray-600"></span>
              Standardlösningar för alla kunder
            </li>
          </ul>
        </div>

        {/* Mailflow Side */}
        <div className="p-8 rounded-3xl bg-gradient-to-b from-brand-gold/10 to-transparent border border-brand-gold/30 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/20 blur-[60px] rounded-full pointer-events-none"></div>

          <h3 className="text-xl font-bold font-sans text-white mb-6 flex items-center gap-3">
            <CheckCircle2 className="text-brand-gold" /> Mailflow (Anton)
          </h3>
          <ul className="space-y-5 text-[#F0F0F0]">
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-brand-gold mt-1 shrink-0" />
              <span><strong>Strategi:</strong> Hur vi maximerar värdet av varje prenumerant.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-brand-gold mt-1 shrink-0" />
              <span><strong>Copy & Design:</strong> Budskap som säljer och stärker varumärket.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-brand-gold mt-1 shrink-0" />
              <span><strong>Teknik:</strong> Full kontroll på implementering och leveransbarhet i Klaviyo.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-brand-gold mt-1 shrink-0" />
              <span><strong>Direktkontakt:</strong> Inga mellanhänder, snabba beslut.</span>
            </li>
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
};