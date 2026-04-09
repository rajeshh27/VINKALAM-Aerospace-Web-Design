import { useEffect, useRef } from 'react';
import { ArrowRight, Calendar, Star, Quote } from 'lucide-react';
import { insightsConfig } from '../config';

export function Insights() {
  // Null check: if config is empty, render nothing
  if (!insightsConfig.mainTitle) return null;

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

    const elements = sectionRef.current?.querySelectorAll('.fade-up, .slide-in-left, .slide-in-right, .scale-in');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="insights"
      ref={sectionRef}
      className="section-padding relative overflow-hidden bg-[#0B1022]"
    >
      {/* Decorative Elements */}
      <div className="absolute left-0 top-1/4 w-64 h-64 bg-[#FF6A00]/5 rounded-full blur-3xl" />
      <div className="absolute right-0 bottom-1/4 w-48 h-48 bg-[#FF6A00]/5 rounded-full blur-3xl" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container-custom relative">
        {/* Section Header */}
        <div className="fade-up flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-sm tracking-[0.2em] text-[#FF6A00] block mb-2">
              {insightsConfig.scriptText}
            </span>
            <span className="text-[#A7B1C8] text-xs uppercase tracking-[0.2em] mb-4 block">
              {insightsConfig.subtitle}
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-white">
              {insightsConfig.mainTitle}
            </h2>
          </div>
          {insightsConfig.viewAllText && (
            <button className="btn-outline flex items-center gap-2 group w-fit" aria-label={insightsConfig.viewAllText}>
              {insightsConfig.viewAllText}
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          )}
        </div>

        {/* News Grid */}
        {insightsConfig.articles.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {insightsConfig.articles.map((item, index) => (
              <article
                key={item.id}
                className="fade-up group cursor-pointer"
                style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative aspect-[3/2] rounded-xl overflow-hidden mb-5">
                  <img
                    src={item.image}
                    alt={`${item.title} - ${item.category}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070A12]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#FF6A00]/90 text-white text-xs rounded-lg font-mono">
                      {item.category}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div>
                  {/* Date */}
                  <div className="flex items-center gap-2 text-[#A7B1C8] text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{item.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg text-white mb-3 group-hover:text-[#FF6A00] transition-colors">
                    {item.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-[#A7B1C8] text-sm leading-relaxed mb-4 line-clamp-3">
                    {item.excerpt}
                  </p>

                  {/* Read More Link */}
                  {insightsConfig.readMoreText && (
                    <span className="inline-flex items-center gap-2 text-[#FF6A00] text-sm group-hover:gap-3 transition-all duration-300">
                      {insightsConfig.readMoreText}
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Stats Section */}
        {insightsConfig.stats.length > 0 && (
          <div className="mt-24">
            <div className="fade-up text-center mb-12">
              <span className="font-mono text-sm tracking-[0.2em] text-[#FF6A00] block mb-2">
                {insightsConfig.statsScriptText}
              </span>
              <span className="text-[#A7B1C8] text-xs uppercase tracking-[0.2em] mb-4 block">
                {insightsConfig.statsSubtitle}
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-white">
                {insightsConfig.statsTitle}
              </h2>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {insightsConfig.stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="scale-in glass-card p-6 text-center"
                  style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
                >
                  <div className="font-display text-3xl md:text-4xl text-[#FF6A00] font-bold mb-2">
                    {stat.value}
                  </div>
                  <div className="text-[#A7B1C8] text-sm font-mono">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Testimonials Section */}
        {insightsConfig.testimonials.length > 0 && (
          <div className="mt-24">
            <div className="fade-up text-center mb-12">
              <span className="font-mono text-sm tracking-[0.2em] text-[#FF6A00] block mb-2">
                {insightsConfig.testimonialsScriptText}
              </span>
              <span className="text-[#A7B1C8] text-xs uppercase tracking-[0.2em] mb-4 block">
                {insightsConfig.testimonialsSubtitle}
              </span>
              <h2 className="font-display text-4xl md:text-5xl text-white">
                {insightsConfig.testimonialsMainTitle}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {insightsConfig.testimonials.map((t, index) => (
                <div
                  key={t.name}
                  className="scale-in glass-card p-8 relative"
                  style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
                >
                  <Quote className="w-8 h-8 text-[#FF6A00]/30 absolute top-6 right-6" />
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-[#FF6A00] fill-[#FF6A00]" />
                    ))}
                  </div>
                  <p className="text-[#A7B1C8] leading-relaxed mb-6 italic">
                    "{t.text}"
                  </p>
                  <div>
                    <p className="text-white font-medium text-sm">{t.name}</p>
                    <p className="text-[#6B7A9C] text-xs">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quote Section */}
        {insightsConfig.statsQuote.text && (
          <div className="fade-up mt-24" style={{ transitionDelay: '0.1s' }}>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="slide-in-left relative">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
                  {insightsConfig.statsImage && (
                    <>
                      <img
                        src={insightsConfig.statsImage}
                        alt="Aerospace technology"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070A12]/40 to-transparent" />
                    </>
                  )}
                </div>
                <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#FF6A00]/20 rounded-2xl -z-10" />
              </div>

              {/* Quote */}
              <div className="slide-in-right">
                {insightsConfig.statsQuote.prefix && (
                  <p className="font-mono text-sm text-[#FF6A00] mb-4">
                    {insightsConfig.statsQuote.prefix}
                  </p>
                )}
                <p className="text-2xl md:text-3xl text-white leading-relaxed mb-6 font-display">
                  "{insightsConfig.statsQuote.text}"
                </p>
                {insightsConfig.statsQuote.attribution && (
                  <p className="text-[#FF6A00] text-sm font-mono">
                    — {insightsConfig.statsQuote.attribution}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
