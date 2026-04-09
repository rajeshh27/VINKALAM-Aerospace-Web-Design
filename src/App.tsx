import { useState, useCallback } from 'react';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { CapabilityShowcase } from './sections/CapabilityShowcase';
import { SystemsGrid } from './sections/SystemsGrid';
import { ProcessTimeline } from './sections/ProcessTimeline';
import { Insights } from './sections/Insights';
import { ContactForm } from './sections/ContactForm';
import { Footer } from './sections/Footer';
import { Preloader } from './components/Preloader';
import { ScrollToTop } from './components/ScrollToTop';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}

      <div className={`min-h-screen bg-[#070A12] ${isLoading ? 'overflow-hidden max-h-screen' : ''}`}>
        {/* Grain Overlay */}
        <div className="grain-overlay" />
        
        <Navigation />

        <main>
          <Hero isReady={!isLoading} />
          <CapabilityShowcase />
          <SystemsGrid />
          <ProcessTimeline />
          <Insights />
          <ContactForm />
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </>
  );
}

export default App;
