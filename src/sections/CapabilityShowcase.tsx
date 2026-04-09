import { useState, useEffect, useRef } from 'react';
import { MapPin, Thermometer, ArrowRight, ChevronLeft, ChevronRight, Clock, Sparkles, Zap, Shield } from 'lucide-react';
import { capabilityShowcaseConfig } from '../config';

// Icon lookup map for dynamic icon resolution from config strings
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  MapPin, Shield, Sparkles, Thermometer, Clock, Zap,
};

export function CapabilityShowcase() {
  // Null check: if config is empty, render nothing
  if (!capabilityShowcaseConfig.mainTitle || capabilityShowcaseConfig.capabilities.length === 0) return null;

  const [activeCapability, setActiveCapability] = useState(0);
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

  const capabilities = capabilityShowcaseConfig.capabilities;
  const features = capabilityShowcaseConfig.features;
  const quote = capabilityShowcaseConfig.quote;
  const capability = capabilities[activeCapability];

  const nextCapability = () => setActiveCapability((prev) => (prev + 1) % capabilities.length);
  const prevCapability = () => setActiveCapability((prev) => (prev - 1 + capabilities.length) % capabilities.length);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-[#070A12]"
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      <div className="container-custom relative">
        {/* Section Title */}
        <div className="fade-up text-center mb-16">
          <span className="font-mono text-sm tracking-[0.2em] text-[#FF6A00] block mb-2">
            {capabilityShowcaseConfig.scriptText}
          </span>
          <span className="text-[#A7B1C8] text-xs uppercase tracking-[0.2em] mb-4 block">
            {capabilityShowcaseConfig.subtitle}
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white">{capabilityShowcaseConfig.mainTitle}</h2>
        </div>

        {/* Capability Tabs */}
        <div className="fade-up flex flex-wrap justify-center gap-2 mb-16" style={{ transitionDelay: '0.1s' }}>
          {capabilities.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActiveCapability(i)}
              className={`px-5 py-3 rounded-xl text-sm transition-all duration-300 font-medium ${
                i === activeCapability
                  ? 'bg-[#FF6A00] text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
              }`}
            >
              {c.category}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* Left: Capability Info */}
          <div className="slide-in-left lg:col-span-2 order-2 lg:order-1">
            {/* Category + Name */}
            <div className="mb-8">
              <div className="flex items-baseline gap-4 mb-3">
                <span className="font-mono text-5xl lg:text-6xl text-[#FF6A00]/30 leading-none">0{activeCapability + 1}</span>
                <div>
                  <h2 className="font-display text-2xl md:text-3xl text-white leading-tight">{capability.name}</h2>
                  <span className="font-mono text-sm text-[#FF6A00]">{capability.subtitle}</span>
                </div>
              </div>
              <div className="w-16 h-px bg-[#FF6A00] mt-4" />
            </div>

            {/* Description */}
            <p className="text-[#A7B1C8] leading-relaxed mb-8">{capability.description}</p>

            {/* Features */}
            <div className="flex flex-wrap gap-3 mb-8">
              {capability.features.map((feature, idx) => (
                <span key={idx} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-[#A7B1C8] font-mono">
                  {feature}
                </span>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary flex items-center gap-2 group"
              aria-label={capabilityShowcaseConfig.mainTitle}
            >
              View Deliverables
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Center: Capability Image */}
          <div className="lg:col-span-1 order-1 lg:order-2 flex justify-center">
            <div className="relative w-full max-w-[320px] aspect-[3/4]">
              {/* Glow */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-48 h-48 bg-[#FF6A00]/20 rounded-full blur-3xl transition-colors duration-700" />
              </div>

              {/* Images */}
              {capabilities.map((c, i) => (
                <div
                  key={c.id}
                  className={`absolute inset-0 rounded-2xl overflow-hidden transition-all duration-700 ${
                    i === activeCapability
                      ? 'opacity-100 scale-100 translate-y-0'
                      : i < activeCapability
                        ? 'opacity-0 scale-90 -translate-y-6 pointer-events-none'
                        : 'opacity-0 scale-90 translate-y-6 pointer-events-none'
                  }`}
                >
                  <img
                    src={c.image}
                    alt={`${c.name} - ${c.subtitle}`}
                    loading={i === 0 ? undefined : 'lazy'}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A12]/60 via-transparent to-transparent" />
                </div>
              ))}

              {/* Switcher Arrows */}
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
                <button
                  onClick={prevCapability}
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-[#FF6A00] hover:border-[#FF6A00] transition-all duration-300"
                  aria-label="Previous capability"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm text-white/50 font-mono tabular-nums whitespace-nowrap">
                  {activeCapability + 1} / {capabilities.length}
                </span>
                <button
                  onClick={nextCapability}
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-[#FF6A00] hover:border-[#FF6A00] transition-all duration-300"
                  aria-label="Next capability"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Features + Quote */}
          <div className="slide-in-right lg:col-span-2 order-3">
            <div className="space-y-6">
              {features.map((feature) => {
                const IconComponent = iconMap[feature.icon] || MapPin;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:border-[#FF6A00]/30 transition-colors">
                      <IconComponent className="w-5 h-5 text-[#FF6A00]" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-white mb-1">{feature.title}</h3>
                      <p className="text-sm text-[#A7B1C8] leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quote */}
            {quote.text && (
              <div className="mt-10 p-6 bg-white/[0.03] rounded-xl border-l-2 border-[#FF6A00]/50">
                {quote.prefix && <p className="font-mono text-sm text-[#FF6A00] mb-2">{quote.prefix}</p>}
                <p className="text-[#A7B1C8] text-sm italic leading-relaxed">
                  "{quote.text}"
                </p>
                {quote.attribution && <p className="text-[#FF6A00] text-xs mt-3 font-mono">— {quote.attribution}</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
