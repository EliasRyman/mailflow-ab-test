import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Mail, Phone } from 'lucide-react';

export const About: React.FC = () => {
    return (
        <SectionWrapper id="om-mig" className="relative overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center max-w-6xl mx-auto">

                {/* Image Section */}
                <div className="relative order-2 md:order-1 flex justify-center md:justify-start md:pl-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-gold/10 blur-[120px] rounded-full opacity-30 pointer-events-none"></div>

                    <div className="relative z-10 w-full max-w-lg rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_50px_-10px_rgba(0,0,0,0.5)] bg-[#0A0A0A] group transition-all duration-500 hover:border-brand-gold/30 hover:translate-y-[-5px]">
                        <div className="aspect-square relative">
                            <img
                                src="/anton.png?v=2"
                                alt="Anton Persson Encrantz - VD / e-post & sms specialist"
                                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60"></div>

                            <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-500 group-hover:translate-y-[-5px]">
                                <h3 className="text-2xl font-bold font-sans text-white mb-2 group-hover:text-brand-gold transition-colors">Anton Persson Encrantz</h3>
                                <div className="h-0.5 w-12 bg-brand-gold mb-3"></div>
                                <p className="text-[#F0F0F0] font-medium tracking-wide text-sm">VD / E-POST & SMS SPECIALIST</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Text Section */}
                <div className="order-1 md:order-2 md:pr-8 flex flex-col justify-between py-2 h-full">
                    <div>
                        <h2 className="text-3xl md:text-5xl font-bold font-sans mb-6 leading-tight">
                            En förlängning av <br />
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-gold to-[#F0C000]">ert interna team</span>.
                        </h2>

                        <div className="space-y-5 text-[#F0F0F0] text-base md:text-lg leading-relaxed mb-8">
                            <p>
                                Mailflow Sweden är en E-post & SMS marknadsföringsbyrå som specialiserar sig på att driva försäljning åt E-handelsföretag.
                            </p>
                            <p>
                                Vi sköter all copy, design, teknisk implementation och uppföljning i dessa kanaler så att ni kan lägga ert fokus på annat.
                            </p>
                            <p className="text-white font-medium border-l-2 border-brand-gold pl-4">
                                Samarbetsmässigt ser vi oss som en förlängning av ert interna team istället för en extern byrå och det är viktigt för oss att ni behåller full kontroll över ert varumärke.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-8 border-t border-white/10 pt-8">
                        <a href="mailto:kontakt@mailflowsweden.se" className="flex items-center gap-4 group">
                            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-black transition-all duration-300">
                                <Mail size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-0.5 group-hover:text-brand-gold transition-colors">Mejl</p>
                                <p className="text-white font-medium">kontakt@mailflowsweden.se</p>
                            </div>
                        </a>

                        <a href="tel:0760080198" className="flex items-center gap-4 group">
                            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-black transition-all duration-300">
                                <Phone size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-0.5 group-hover:text-brand-gold transition-colors">Telefon</p>
                                <p className="text-white font-medium">076 008 01 98</p>
                            </div>
                        </a>
                    </div>
                </div>

            </div>
        </SectionWrapper>
    );
};
