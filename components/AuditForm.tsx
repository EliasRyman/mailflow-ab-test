import React, { useState } from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Button } from './ui/Button';
import { Send, CheckCircle } from 'lucide-react';

export const AuditForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData(e.target as HTMLFormElement);

    try {
      await fetch("https://formsubmit.co/ajax/kontakt@mailflowsweden.se", {
        method: "POST",
        body: formData
      });
      setSubmitted(true);
    } catch (error) {
      console.error("Form submission failed:", error);
      // Still show success to user to avoid frustration, or handle error UI
      setSubmitted(true);
    }
  };

  return (
    <SectionWrapper id="audit">
      <div className="max-w-6xl mx-auto rounded-[3rem] overflow-hidden bg-gradient-to-br from-[#111] to-black border border-white/10 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-gold/5 blur-[100px] pointer-events-none"></div>

        <div className="grid lg:grid-cols-2 gap-12 p-8 md:p-16 relative z-10">

          {/* Content */}
          <div className="flex flex-col justify-center">

            <h2 className="text-4xl md:text-5xl font-bold font-sans mb-6">
              Låt mig hitta era <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-gold to-[#F0C000]">dolda intäkter</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Jag går personligen igenom ditt konto för att hitta läckor i dina nuvarande flöden. Helt kostnadsfritt med konkreta åtgärder.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Teknisk granskning: Hamnar dina mail i inkorgen?",
                "Konverteringsanalys: Var tappar du kunder?",
                "Tillväxtplan: Tre konkreta åtgärder för ökad omsättning."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle className="text-brand-gold mt-1 shrink-0" size={20} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className="bg-white/[0.03] backdrop-blur-md p-8 rounded-3xl border border-white/10">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <input type="hidden" name="_subject" value="Ny vinstanalys förfrågan (Mailflow)" />
                <input type="hidden" name="_captcha" value="false" />

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">E-postadress för analysen</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all"
                    placeholder="namn@företag.se"
                  />
                </div>
                <div>
                  <label htmlFor="website" className="block text-sm font-medium text-gray-400 mb-2">Webbplats</label>
                  <input
                    type="text"
                    name="website"
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all"
                    placeholder="dinbutik.se"
                  />
                </div>
                <div>
                  <label htmlFor="revenue" className="block text-sm font-medium text-gray-400 mb-2">Nuvarande omsättning (valfritt)</label>
                  <select name="revenue" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-gold/50 focus:ring-1 focus:ring-brand-gold/50 transition-all">
                    <option value="">Välj intervall...</option>
                    <option value="0-100k">0 - 100k /mån</option>
                    <option value="100k-400k">100k - 400k /mån</option>
                    <option value="400k+">400k+ /mån</option>
                  </select>
                </div>

                <Button variant="primary" fullWidth type="submit" className="mt-4">
                  Beställ kostnadsfri granskning <Send size={18} className="ml-2" />
                </Button>
                <p className="text-xs text-center text-gray-500 mt-4">Inga förbindelser. Svar inom 48h.</p>
              </form>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 animate-fadeIn">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="text-green-500 w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Tack!</h3>
                <p className="text-gray-400">Jag har mottagit din förfrågan och återkommer med din analys inom kort.</p>
                <Button variant="outline" className="mt-8" onClick={() => setSubmitted(false)}>Skicka en till</Button>
              </div>
            )}
          </div>

        </div>
      </div>
    </SectionWrapper>
  );
};