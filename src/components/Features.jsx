import { Dumbbell, Waves, Sun } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const services = [
  {
    icon: Dumbbell,
    title: 'Advanced Strength & Cardio',
    description:
      'Peloton and Tonal-equipped suites designed for focused, results-driven training in a private, premium environment.',
    accent: 'from-skyline-blue/20 to-skyline-blue/5',
  },
  {
    icon: Waves,
    title: 'Recovery Rituals',
    description:
      'Steam grottos and saline pools crafted for deep restoration. A curated post-workout sanctuary for body and mind.',
    accent: 'from-skyline-blue/15 to-transparent',
  },
  {
    icon: Sun,
    title: 'Rooftop Movement',
    description:
      'Skyline Yoga and Pilates against the backdrop of Austin\'s panoramic cityscape. Movement elevated, literally.',
    accent: 'from-skyline-blue/20 to-skyline-blue/5',
  },
];

export default function Features() {
  const sectionRef = useReveal();

  return (
    <section id="features" className="relative py-28 sm:py-36 bg-white" ref={sectionRef}>
      {/* Subtle top border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-platinum to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-20 reveal">
          <span className="text-skyline-blue text-xs tracking-[0.3em] uppercase font-medium font-body">
            Core Services
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light mt-4 mb-6 text-charcoal">
            Three Pillars of
            <span className="italic text-skyline-blue"> Wellness</span>
          </h2>
          <div className="accent-line mx-auto" />
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal delay-${(i + 1) * 200} group relative`}
            >
              <div className="relative h-full bg-white border border-platinum/60 rounded-2xl p-8 sm:p-10 transition-all duration-500 hover:border-skyline-blue/30 hover:-translate-y-2 hover:shadow-[0_20px_60px_-15px_rgba(0,168,232,0.15)]">
                {/* Gradient accent top */}
                <div
                  className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${service.accent} rounded-t-2xl`}
                />

                {/* Icon */}
                <div className="mb-8 relative">
                  <div className="w-14 h-14 rounded-xl bg-charcoal/[0.03] flex items-center justify-center transition-all duration-500 group-hover:bg-skyline-blue/10">
                    <service.icon
                      size={26}
                      strokeWidth={1.5}
                      className="text-charcoal transition-colors duration-500 group-hover:text-skyline-blue"
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display text-2xl sm:text-[1.65rem] font-medium text-charcoal mb-4 leading-snug">
                  {service.title}
                </h3>
                <p className="text-charcoal/50 text-sm leading-relaxed font-light">
                  {service.description}
                </p>

                {/* Hover arrow */}
                <div className="mt-8 flex items-center gap-2 text-skyline-blue text-xs tracking-wider uppercase font-medium opacity-0 translate-x-[-8px] transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
                  Learn More
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
