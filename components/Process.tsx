import React, { useRef } from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Search, PenTool, BarChart, Check } from 'lucide-react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
// import Lottie from 'lottie-react'; // Uncomment when using real JSON

export const Process: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll progress for the entire section to drive the line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 50%"]
  });

  const steps = [
    {
      id: 1,
      title: "Analys",
      description: "Vi börjar med vinstanalysen för att förstå nuläget och identifiera de lågt hängande frukterna.",
      icon: Search,
      // lottieUrl: "URL_TO_YOUR_ANALYSIS_LOTTIE.json" 
    },
    {
      id: 2,
      title: "Implementering",
      description: "Jag bygger och sätter upp de strategiska flödena (popups, welcome series, abandoned cart) åt dig i Klaviyo.",
      icon: PenTool,
      // lottieUrl: "URL_TO_YOUR_IMPLEMENTATION_LOTTIE.json"
    },
    {
      id: 3,
      title: "Optimering",
      description: "Vi testar och förfinar löpande A/B-tester för att maximera konvertering och intäkter över tid.",
      icon: BarChart,
      // lottieUrl: "URL_TO_YOUR_OPTIMIZATION_LOTTIE.json"
    }
  ];

  const benefits = [
    "Få mer tid",
    "Bygga ett starkare varumärke",
    "Öka kundernas LTV (Lifetime Value)",
    "Förbli Top-of-mind hos leads & kunder",
    "Minska er CAC (Customer Acquisition Cost)"
  ];

  // Transform scroll progress to height percentage for the line
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <SectionWrapper id="process" className="bg-white/[0.02]" withGlow>
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-5xl font-bold font-sans mb-6">
          Processen: <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-gold to-[#F0C000]">Vägen till ökad försäljning</span>
        </h2>
      </div>

      <div ref={containerRef} className="relative max-w-6xl mx-auto px-4 md:px-8">

        {/* === Timeline Lines === */}
        {/* Desktop: Center Line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-brand-goldMuted/20 -translate-x-1/2 rounded-full overflow-hidden">
          <motion.div
            style={{ height: lineHeight }}
            className="w-full bg-brand-gold shadow-[0_0_15px_#FFDC2C]"
          />
        </div>

        {/* Mobile: Left Line */}
        <div className="md:hidden absolute left-8 top-0 bottom-0 w-[2px] bg-brand-goldMuted/20 -translate-x-1/2 rounded-full overflow-hidden">
          <motion.div
            style={{ height: lineHeight }}
            className="w-full bg-brand-gold shadow-[0_0_15px_#FFDC2C]"
          />
        </div>

        {/* === Steps === */}
        <div className="space-y-16 md:space-y-32">
          {steps.map((step, index) => (
            <TimelineItem key={step.id} step={step} index={index} />
          ))}
        </div>

      </div>

      {/* Benefits Section - Unlocks when timeline is finished */}
      <motion.div
        style={{
          opacity: useTransform(scrollYProgress, [0.9, 1], [0, 1]),
          scale: useTransform(scrollYProgress, [0.9, 1], [0.95, 1]),
          y: useTransform(scrollYProgress, [0.9, 1], [20, 0])
        }}
        className="max-w-4xl mx-auto mt-20 md:mt-32"
      >
        <div className="relative p-8 md:p-14 rounded-[3rem] bg-[#050505] border border-white/5 overflow-hidden shadow-2xl shadow-brand-gold/5">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-brand-gold/5 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-gold/[0.02] blur-[120px] pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            <h3 className="text-2xl md:text-3xl font-bold text-center text-white mb-12 font-sans tracking-tight">
              Med vår strategi kommer ni:
            </h3>

            <div className="flex flex-col items-center gap-4 w-full">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + (index * 0.1) }}
                  className="flex items-center gap-4 px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl bg-white/[0.03] border border-white/10 hover:border-brand-gold/30 hover:bg-white/[0.06] transition-all duration-300 group cursor-default w-fit max-w-full"
                >
                  <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-brand-gold/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-all duration-300">
                    <Check size={12} className="text-brand-gold" strokeWidth={3} />
                  </div>
                  <span className="text-[#F0F0F0] font-semibold text-sm md:text-lg group-hover:text-white transition-colors tracking-tight whitespace-nowrap">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

    </SectionWrapper >
  );
};

// Sub-component for individual timeline items to handle their own animations
const TimelineItem: React.FC<{ step: any, index: number }> = ({ step, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 md:gap-0`}
    >

      {/* Node Point on Line */}
      <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-black border-2 border-brand-goldMuted rounded-full -translate-x-1/2 z-10 flex items-center justify-center transition-colors duration-500"
        style={{ borderColor: isInView ? '#FFDC2C' : '#E1D289' }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: isInView ? 1 : 0 }}
          className="w-2 h-2 bg-brand-gold rounded-full shadow-[0_0_10px_#FFDC2C]"
        />
      </div>

      {/* Content Card */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
        animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        className={`w-full md:w-[calc(50%-40px)] pl-20 md:pl-0 ${isEven ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}
      >
        <div className={`
          relative bg-[#111] border border-brand-gold/20 rounded-2xl p-6 md:p-8 
          shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]
          hover:shadow-[0_0_30px_rgba(255,220,44,0.1)] hover:border-brand-gold/40 transition-all duration-300
          group
        `}>
          {/* Lottie/Icon Container */}
          <div className={`mb-6 flex ${isEven ? 'md:justify-end' : 'md:justify-start'} justify-start`}>
            <div className="w-16 h-16 md:w-20 md:h-20 bg-black/50 rounded-xl border border-brand-goldMuted/20 flex items-center justify-center relative overflow-hidden">
              {/* Glow effect inside icon box */}
              <div className="absolute inset-0 bg-brand-gold/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Replace this Icon with <Lottie animationData={yourJson} /> */}
              <step.icon
                size={32}
                className="text-brand-gold relative z-10 group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 mb-3 md:justify-inherit">
            <span className="text-brand-gold font-bold text-sm tracking-widest uppercase opacity-80">Steg 0{index + 1}</span>
          </div>

          <h3 className="text-2xl font-bold font-sans text-white mb-3">{step.title}</h3>
          <p className="text-[#F0F0F0] leading-relaxed text-sm md:text-base">
            {step.description}
          </p>
        </div>
      </motion.div>

      {/* Spacer for the other side of the timeline on Desktop */}
      <div className="hidden md:block w-[calc(50%-40px)]" />

    </div>
  );
};