import { useState, useEffect } from 'react';
import { Plane } from 'lucide-react';
import { preloaderConfig } from '../config';

export function Preloader({ onComplete }: { onComplete: () => void }) {
  // Null check: if config is empty, complete immediately
  if (!preloaderConfig.brandName) {
    useEffect(() => { onComplete(); }, [onComplete]);
    return null;
  }

  const [phase, setPhase] = useState<'loading' | 'fading'>('loading');

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('fading'), 2200);
    const completeTimer = setTimeout(() => onComplete(), 2800);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#070A12] flex flex-col items-center justify-center transition-opacity duration-600 ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Logo Icon */}
      <div className="preloader-text mb-6 relative z-10">
        <Plane className="w-12 h-12 text-[#FF6A00]" />
      </div>

      {/* Brand Name */}
      <div className="preloader-text text-center relative z-10" style={{ animationDelay: '0.2s' }}>
        <h1 className="font-display text-3xl md:text-4xl text-white tracking-wide mb-2 font-bold">
          {preloaderConfig.brandName}
        </h1>
        <p className="font-mono text-lg text-[#FF6A00] tracking-wider">{preloaderConfig.brandSubname}</p>
      </div>

      {/* Loading Line */}
      <div className="mt-8 w-48 h-px bg-white/10 overflow-hidden relative z-10">
        <div className="preloader-line h-full bg-gradient-to-r from-[#FF6A00]/50 via-[#FF6A00] to-[#FF6A00]/50" />
      </div>

      {/* Year */}
      {preloaderConfig.yearText && (
        <p
          className="preloader-text mt-4 text-xs text-[#A7B1C8] uppercase tracking-[0.3em] font-mono relative z-10"
          style={{ animationDelay: '0.4s' }}
        >
          {preloaderConfig.yearText}
        </p>
      )}
    </div>
  );
}
