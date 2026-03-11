import { useState, useEffect, useCallback } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const testimonials = [
  {
    quote: 'The views while working out are unbeatable.',
    author: 'Sarah M.',
    role: 'Member since 2024',
  },
  {
    quote: 'Impeccably clean and private.',
    author: 'James T.',
    role: 'Member since 2023',
  },
  {
    quote: 'The recovery suite is a game changer.',
    author: 'Elena R.',
    role: 'Member since 2024',
  },
];

export default function Testimonials() {
  const sectionRef = useReveal();
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);

  const goTo = useCallback(
    (index) => {
      if (fading) return;
      setFading(true);
      setTimeout(() => {
        setActive(index);
        setFading(false);
      }, 300);
    },
    [fading]
  );

  const next = useCallback(() => {
    goTo((active + 1) % testimonials.length);
  }, [active, goTo]);

  const prev = useCallback(() => {
    goTo((active - 1 + testimonials.length) % testimonials.length);
  }, [active, goTo]);

  // Auto-advance
  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <section className="relative py-28 sm:py-36 bg-white" ref={sectionRef}>
      <div className="max-w-5xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-20 reveal">
          <span className="text-skyline-blue text-xs tracking-[0.3em] uppercase font-medium font-body">
            Testimonials
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light mt-4 mb-6 text-charcoal">
            Words From Our
            <span className="italic text-skyline-blue"> Members</span>
          </h2>
          <div className="accent-line mx-auto" />
        </div>

        {/* Quote slider */}
        <div className="reveal delay-200 relative max-w-3xl mx-auto">
          {/* Quote icon */}
          <Quote
            size={48}
            strokeWidth={1}
            className="text-skyline-blue/15 mx-auto mb-8"
          />

          {/* Quote content */}
          <div className="min-h-[180px] sm:min-h-[160px] flex items-center justify-center">
            <div
              className={`text-center transition-all duration-300 ${
                fading ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'
              }`}
            >
              <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl font-light text-charcoal leading-snug mb-8 italic">
                "{testimonials[active].quote}"
              </blockquote>
              <div className="flex flex-col items-center gap-1">
                <span className="text-charcoal font-medium text-sm tracking-wide font-body">
                  {testimonials[active].author}
                </span>
                <span className="text-charcoal/30 text-xs tracking-wider uppercase font-body">
                  {testimonials[active].role}
                </span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border border-platinum flex items-center justify-center text-charcoal/40 transition-all duration-300 hover:border-skyline-blue hover:text-skyline-blue hover:scale-110"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === active
                      ? 'w-8 bg-skyline-blue'
                      : 'w-1.5 bg-platinum hover:bg-skyline-blue/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border border-platinum flex items-center justify-center text-charcoal/40 transition-all duration-300 hover:border-skyline-blue hover:text-skyline-blue hover:scale-110"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
