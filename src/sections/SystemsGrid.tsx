import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Cpu, Radio, Monitor, Plane } from 'lucide-react';
import { systemsGridConfig, navigationConfig } from '../config';

export function SystemsGrid() {
  // Null check: if config is empty, render nothing
  if (!systemsGridConfig.mainTitle || systemsGridConfig.modules.length === 0) return null;

  const modules = systemsGridConfig.modules;

  const [currentModule, setCurrentModule] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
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

  const goToModule = (index: number, dir: 'next' | 'prev' = 'next') => {
    if (isAnimating) return;
    setIsAnimating(true);
    setDirection(dir);
    setCurrentModule(index);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const nextModule = () => {
    goToModule((currentModule + 1) % modules.length, 'next');
  };

  const prevModule = () => {
    goToModule((currentModule - 1 + modules.length) % modules.length, 'prev');
  };

  // Auto-advance modules
  useEffect(() => {
    const timer = setInterval(nextModule, 6000);
    return () => clearInterval(timer);
  }, [currentModule]);

  const getIcon = (category: string) => {
    switch (category) {
      case 'UAV PLATFORM': return <Plane className="w-5 h-5" />;
      case 'PAYLOAD': return <Cpu className="w-5 h-5" />;
      case 'DATA LINK': return <Radio className="w-5 h-5" />;
      case 'SOFTWARE': return <Monitor className="w-5 h-5" />;
      default: return <Plane className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="systems"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-[#0B1022]"
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container-custom relative">
        {/* Section Header */}
        <div className="fade-up text-center mb-12">
          <span className="font-mono text-sm tracking-[0.2em] text-[#FF6A00] block mb-2">
            {systemsGridConfig.scriptText}
          </span>
          <span className="text-[#A7B1C8] text-xs uppercase tracking-[0.2em] mb-4 block">
            {systemsGridConfig.subtitle}
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            {systemsGridConfig.mainTitle}
          </h2>
        </div>

        {/* Carousel */}
        <div className="slide-in-left" style={{ transitionDelay: '0.1s' }}>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-0 items-stretch">
            {/* Image Side with Ken Burns */}
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[500px] rounded-2xl lg:rounded-r-none overflow-hidden">
              {modules.map((module, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-600 ease-out ${
                    index === currentModule
                      ? 'opacity-100 scale-100 z-10'
                      : index === (currentModule - 1 + modules.length) % modules.length && direction === 'next'
                        ? 'opacity-0 -translate-x-full z-0'
                        : index === (currentModule + 1) % modules.length && direction === 'prev'
                          ? 'opacity-0 translate-x-full z-0'
                          : 'opacity-0 z-0'
                  }`}
                >
                  <img
                    src={module.image}
                    alt={`${module.name} - ${module.description}`}
                    loading="lazy"
                    className={`w-full h-full object-cover ${index === currentModule ? 'kenburns' : ''}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A12]/60 to-transparent" />
                </div>
              ))}

              {/* Navigation Arrows */}
              <div className="absolute bottom-6 left-6 flex gap-3 z-20">
                <button
                  onClick={prevModule}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-[#FF6A00] hover:border-[#FF6A00] transition-all duration-300"
                  aria-label="Previous module"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextModule}
                  className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-[#FF6A00] hover:border-[#FF6A00] transition-all duration-300"
                  aria-label="Next module"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Slide Indicators */}
              <div className="absolute bottom-6 right-6 flex gap-2 z-20">
                {modules.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToModule(index, index > currentModule ? 'next' : 'prev')}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      index === currentModule
                        ? 'w-8 bg-[#FF6A00]'
                        : 'w-4 bg-white/40 hover:bg-white/60'
                    }`}
                    aria-label={`Go to module ${index + 1}: ${modules[index].name}`}
                  />
                ))}
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:bg-white/5 lg:border-y lg:border-r lg:border-white/10 lg:rounded-r-2xl p-8 lg:p-12 flex flex-col justify-center relative overflow-hidden">
              {modules.map((module, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 ${
                    index === currentModule
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4 absolute'
                  }`}
                  style={{ display: index === currentModule ? 'block' : 'none' }}
                >
                  {/* Location Tag */}
                  {systemsGridConfig.locationTag && (
                    <div className="flex items-center gap-2 text-[#FF6A00] text-sm mb-4 font-mono">
                      <MapPin className="w-4 h-4" />
                      <span>{systemsGridConfig.locationTag}</span>
                    </div>
                  )}

                  {/* Category */}
                  <div className="flex items-center gap-2 text-[#A7B1C8] text-xs mb-4 font-mono uppercase tracking-wider">
                    {getIcon(module.category)}
                    <span>{module.category}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-2xl md:text-3xl text-white mb-2">
                    {module.name}
                  </h3>

                  {/* Description */}
                  <p className="text-[#A7B1C8] leading-relaxed mb-8">
                    {module.description}
                  </p>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {module.specs.map((spec, idx) => (
                      <div key={idx} className="text-center p-3 bg-white/5 rounded-xl border border-white/10">
                        <div className="font-display text-lg text-[#FF6A00] font-bold">{spec.value}</div>
                        <div className="text-[10px] text-[#A7B1C8] uppercase tracking-wider font-mono">{spec.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  {navigationConfig.ctaButtonText && (
                    <button
                      onClick={() => {
                        const element = document.querySelector('#contact');
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="btn-outline"
                      aria-label={navigationConfig.ctaButtonText}
                    >
                      See Specs
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Module Counter */}
        <div className="fade-up mt-8 flex justify-center lg:justify-start" style={{ transitionDelay: '0.2s' }}>
          <div className="flex items-center gap-4 text-sm">
            <span className="font-display text-2xl text-[#FF6A00]">
              {String(currentModule + 1).padStart(2, '0')}
            </span>
            <div className="w-12 h-px bg-white/30" />
            <span className="text-[#A7B1C8]">
              {String(modules.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
