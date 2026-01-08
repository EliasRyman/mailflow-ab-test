import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Results } from './components/Results';
import { LogoMarquee } from './components/LogoMarquee';
import { Problem } from './components/Problem';
import { Specialist } from './components/Specialist';
import { Showcase } from './components/Showcase';

import { About } from './components/About';
import { Process } from './components/Process';
import { AuditForm } from './components/AuditForm';
import { Calendly } from './components/Calendly';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

function App() {
  return (
    <main className="bg-black min-h-screen text-white font-body selection:bg-brand-gold selection:text-black overflow-x-hidden">
      <Navbar />

      <Hero />

      <LogoMarquee />

      <div className="space-y-12 md:space-y-24">
        <Problem />
        <Specialist />
      </div>

      <Results />

      <Showcase />

      <Process />
      <About />

      <div className="space-y-0">
        <AuditForm />
        <Calendly />
      </div>

      <FAQ />
      <Footer />
    </main>
  );
}

export default App;