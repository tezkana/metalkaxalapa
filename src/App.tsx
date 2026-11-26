import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { WhyChooseUs } from './components/WhyChooseUs';
import { QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111315]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Services onSelectServiceForQuote={setSelectedService} />
        <Portfolio />
        <Process />
        <WhyChooseUs />
        <QuoteSection preselectedService={selectedService} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;

