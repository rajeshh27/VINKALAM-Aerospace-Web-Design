import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { heroConfig } from '../config';

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!start || hasRun.current) return;
    hasRun.current = true;

    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

export function Hero({ isReady }: { isReady: boolean }) {
  // Null check: if config is empty, render nothing
  if (!heroConfig.mainTitle) return null;

  const [phase, setPhase] = useState(0);
  // phase 0: hidden, 1: bg visible, 2: title, 3: cta, 4: stats counting

  // Build count-up hooks from stats config
  const stat0 = heroConfig.stats[0];
  const stat1 = heroConfig.stats[1];
  const stat2 = heroConfig.stats[2];
  const count0 = useCountUp(stat0?.value ?? 0, 2000, phase >= 4);
  const count1 = useCountUp(stat1?.value ?? 0, 2200, phase >= 4);
  const count2 = useCountUp(stat2?.value ?? 0, 1800, phase >= 4);
  const counts = [count0, count1, count2];

  useEffect(() => {
    if (!isReady) return;
    // Stagger: bg -> title -> cta -> stats
    const t1 = setTimeout(() => setPhase(1), 100);   // bg reveal
    const t2 = setTimeout(() => setPhase(2), 800);   // title
    const t3 = setTimeout(() => setPhase(3), 1400);  // cta
    const t4 = setTimeout(() => setPhase(4), 2000);  // stats
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4); };
  }, [isReady]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#070A12]"
    >
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      {/* Vignette Overlay */}
      <div className="absolute inset-0 vignette" />

      {/* Central Orbital Image */}
      <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-[1.5s] ease-out ${phase >= 1 ? 'opacity-100' : 'opacity-0'}`}>
        <div className="relative w-[52vw] h-[52vw] max-w-[760px] max-h-[760px]">
          {/* Orange Ring */}
          <div className="absolute inset-0 rounded-full orange-ring pulse-glow" />
          
          {/* Circle Image */}
          <div className="absolute inset-2 rounded-full overflow-hidden">
            <img
              src={heroConfig.backgroundImage}
              alt={heroConfig.mainTitle}
              className="w-full h-full object-cover scale-105 hero-kenburns"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#070A12]/30 via-transparent to-[#070A12]/60" />
          </div>
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 container-custom text-center py-32 lg:py-40">
        {/* Micro Label */}
        <div className={`transition-all duration-1000 ease-out ${phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="font-mono text-sm tracking-[0.2em] text-[#FF6A00]">
            {heroConfig.scriptText}
          </span>
        </div>

        {/* Divider line */}
        <div className={`mx-auto my-6 h-px bg-gradient-to-r from-transparent via-[#FF6A00]/50 to-transparent transition-all duration-1000 ease-out ${phase >= 2 ? 'w-32 opacity-100' : 'w-0 opacity-0'}`} style={{ transitionDelay: '0.2s' }} />

        {/* Main Title */}
        <h1 className={`font-display text-5xl md:text-6xl lg:text-[5rem] xl:text-[6rem] text-white leading-[1.05] tracking-tight transition-all duration-1000 ease-out whitespace-pre-line ${phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '0.3s' }}>
          {heroConfig.mainTitle}
        </h1>

        {/* Subtitle */}
        <p className={`mt-6 text-lg md:text-xl text-[#A7B1C8] max-w-2xl mx-auto transition-all duration-1000 ease-out ${phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '0.4s' }}>
          Survey, secure, and respond with drone platforms built for critical infrastructure.
        </p>

        {/* CTA Buttons */}
        <div className={`mt-10 flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 ease-out ${phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <button
            onClick={() => scrollToSection(heroConfig.ctaTarget || '#capabilities')}
            className="btn-primary inline-flex items-center justify-center gap-2 group"
            aria-label={heroConfig.ctaButtonText}
          >
            {heroConfig.ctaButtonText}
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => scrollToSection('#contact')}
            className="btn-outline inline-flex items-center justify-center"
            aria-label="Request a Brief"
          >
            Request a Brief
          </button>
        </div>
      </div>

      {/* Stats with count-up */}
      {heroConfig.stats.length > 0 && (
        <div className={`absolute bottom-20 left-0 right-0 z-10 transition-all duration-1000 ease-out ${phase >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="container-custom">
            <div className="glass-card py-6 px-8 max-w-3xl mx-auto">
              <div className="grid gap-8" style={{ gridTemplateColumns: `repeat(${heroConfig.stats.length}, minmax(0, 1fr))` }}>
                {heroConfig.stats.map((stat, index) => (
                  <div key={index} className={`text-center ${index > 0 ? 'border-l border-white/10' : ''}`}>
                    <div className="font-display text-2xl md:text-3xl text-[#FF6A00] mb-1 tabular-nums font-bold">
                      {counts[index].toLocaleString()}{stat.suffix}
                    </div>
                    <div className="text-xs text-[#A7B1C8] uppercase tracking-wider font-mono">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#070A12] to-transparent" />

      {/* Side decorative */}
      {heroConfig.decorativeText && (
        <div className={`absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4 transition-opacity duration-1000 ${phase >= 3 ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-[#FF6A00]/50 to-transparent" />
          <span className="text-[#A7B1C8] text-xs tracking-widest font-mono" style={{ writingMode: 'vertical-lr' }}>{heroConfig.decorativeText}</span>
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-[#FF6A00]/50 to-transparent" />
        </div>
      )}
    </section>
  );
}
