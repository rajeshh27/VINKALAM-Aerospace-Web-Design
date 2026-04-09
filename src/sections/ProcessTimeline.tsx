import { useEffect, useRef } from 'react';
import { Search, ClipboardCheck, Play, Send, ArrowRight } from 'lucide-react';
import { processConfig } from '../config';

const getStepIcon = (step: string) => {
  switch (step) {
    case '01': return <Search className="w-6 h-6" />;
    case '02': return <ClipboardCheck className="w-6 h-6" />;
    case '03': return <Play className="w-6 h-6" />;
    case '04': return <Send className="w-6 h-6" />;
    default: return <Search className="w-6 h-6" />;
  }
};

export function ProcessTimeline() {
  // Null check: if config is empty, render nothing
  if (!processConfig.mainTitle) return null;

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-[#070A12]"
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Background Accent */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-[#FF6A00]/5 to-transparent" />

      <div className="container-custom relative">
        {/* Section Header */}
        <div className="fade-up text-center mb-16">
          <span className="font-mono text-sm tracking-[0.2em] text-[#FF6A00] block mb-2">
            {processConfig.scriptText}
          </span>
          <span className="text-[#A7B1C8] text-xs uppercase tracking-[0.2em] mb-4 block">
            {processConfig.subtitle}
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            {processConfig.mainTitle}
          </h2>
          {processConfig.introText && (
            <p className="mt-6 text-[#A7B1C8] max-w-2xl mx-auto">
              {processConfig.introText}
            </p>
          )}
        </div>

        {/* Timeline Steps */}
        <div className="relative mb-16">
          {/* Horizontal line - desktop */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#FF6A00]/30 to-transparent" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processConfig.steps.map((step, index) => (
              <div
                key={step.step}
                className="fade-up relative"
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                {/* Step Card */}
                <div className="glass-card p-6 text-center hover:border-[#FF6A00]/30 transition-all duration-300 group">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-[#FF6A00]/10 border border-[#FF6A00]/30 flex items-center justify-center mx-auto mb-4 text-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-white transition-all duration-300">
                    {getStepIcon(step.step)}
                  </div>
                  
                  {/* Step Number */}
                  <div className="font-mono text-3xl text-[#FF6A00]/30 font-bold mb-2">
                    {step.step}
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-display text-xl text-white mb-3">
                    {step.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-[#A7B1C8] text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connector arrow - mobile */}
                {index < processConfig.steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <ArrowRight className="w-5 h-5 text-[#FF6A00]/50 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quote */}
        {processConfig.quote.text && (
          <div className="fade-up max-w-2xl mx-auto" style={{ transitionDelay: '0.4s' }}>
            <div className="glass-card p-8 text-center">
              {processConfig.quote.prefix && (
                <p className="font-mono text-sm text-[#FF6A00] mb-4">
                  {processConfig.quote.prefix}
                </p>
              )}
              <p className="text-[#A7B1C8] text-lg italic leading-relaxed mb-4">
                "{processConfig.quote.text}"
              </p>
              {processConfig.quote.attribution && (
                <p className="text-[#FF6A00] text-sm font-mono">
                  — {processConfig.quote.attribution}
                </p>
              )}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="fade-up text-center mt-10" style={{ transitionDelay: '0.5s' }}>
          <button
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary inline-flex items-center gap-2 group"
          >
            {processConfig.ctaButtonText}
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
