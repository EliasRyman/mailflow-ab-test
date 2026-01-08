import React, { Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ScaleProfitably } from './components/ScaleProfitably';

// Lazy load components below the fold
const ClientCases = React.lazy(() => import('./components/ClientCases').then(module => ({ default: module.ClientCases })));
const Problem = React.lazy(() => import('./components/Problem').then(module => ({ default: module.Problem })));
const LogoMarquee = React.lazy(() => import('./components/LogoMarquee').then(module => ({ default: module.LogoMarquee })));
const Showcase = React.lazy(() => import('./components/Showcase').then(module => ({ default: module.Showcase })));
const About = React.lazy(() => import('./components/About').then(module => ({ default: module.About })));
const Process = React.lazy(() => import('./components/Process').then(module => ({ default: module.Process })));
const AuditForm = React.lazy(() => import('./components/AuditForm').then(module => ({ default: module.AuditForm })));
const Calendly = React.lazy(() => import('./components/Calendly').then(module => ({ default: module.Calendly })));
const FAQ = React.lazy(() => import('./components/FAQ').then(module => ({ default: module.FAQ })));
const Footer = React.lazy(() => import('./components/Footer').then(module => ({ default: module.Footer })));

function App() {
  return (
    <main className="bg-black min-h-screen text-white font-body selection:bg-brand-gold selection:text-black overflow-x-hidden">
      <Navbar />
      <Hero />
      <ScaleProfitably />

      <Suspense fallback={<div className="min-h-screen bg-black" />}>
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
      </Suspense>
    </main>
  );
}

export default App;