import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LogoMarquee } from './components/LogoMarquee';
import { Problem } from './components/Problem';
import { Showcase } from './components/Showcase';

import { About } from './components/About';
import { Process } from './components/Process';
import { AuditForm } from './components/AuditForm';
import { Calendly } from './components/Calendly';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

import { ScaleProfitably } from './components/ScaleProfitably';
import { ClientCases } from './components/ClientCases';

function App() {
  return (
    <main className="bg-black min-h-screen text-white font-body selection:bg-brand-gold selection:text-black overflow-x-hidden">
      <Navbar />

      <Hero />


      <ScaleProfitably />

      <ClientCases />

      <div className="space-y-12 md:space-y-24">
        <Problem />
      </div>

      <LogoMarquee />

      <Showcase />

      <Process />
      <About />

      <div className="space-y-0">
        <Calendly />
        <AuditForm />
      </div>

      <FAQ />
      <Footer />
    </main>
  );
}

export default App;