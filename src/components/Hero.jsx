import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Skyline gradient backdrop */}
      <div className="absolute inset-0">
        {/* Dark base */}
        <div className="absolute inset-0 bg-charcoal" />
        {/* City horizon gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              linear-gradient(180deg,
                rgba(26,26,27,0.95) 0%,
                rgba(26,26,27,0.7) 40%,
                rgba(0,168,232,0.15) 70%,
                rgba(0,168,232,0.05) 85%,
                rgba(26,26,27,0.9) 100%
              )
            `,
          }}
        />
        {/* Architectural horizon line */}
        <div className="absolute bottom-[28%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-skyline-blue/30 to-transparent" />
        {/* Subtle building silhouettes */}
        <div className="absolute bottom-0 left-0 right-0 h-[30%]">
          <svg
            viewBox="0 0 1440 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute bottom-0 w-full h-full"
            preserveAspectRatio="none"
          >
            <rect x="80" y="180" width="40" height="220" fill="rgba(0,168,232,0.06)" />
            <rect x="140" y="120" width="30" height="280" fill="rgba(0,168,232,0.04)" />
            <rect x="200" y="200" width="60" height="200" fill="rgba(0,168,232,0.05)" />
            <rect x="320" y="80" width="35" height="320" fill="rgba(0,168,232,0.07)" />
            <rect x="380" y="160" width="50" height="240" fill="rgba(0,168,232,0.04)" />
            <rect x="500" y="60" width="45" height="340" fill="rgba(0,168,232,0.08)" />
            <rect x="560" y="140" width="55" height="260" fill="rgba(0,168,232,0.05)" />
            <rect x="680" y="100" width="40" height="300" fill="rgba(0,168,232,0.06)" />
            <rect x="780" y="50" width="50" height="350" fill="rgba(0,168,232,0.09)" />
            <rect x="850" y="130" width="35" height="270" fill="rgba(0,168,232,0.05)" />
            <rect x="960" y="90" width="60" height="310" fill="rgba(0,168,232,0.07)" />
            <rect x="1060" y="150" width="40" height="250" fill="rgba(0,168,232,0.04)" />
            <rect x="1140" y="70" width="45" height="330" fill="rgba(0,168,232,0.08)" />
            <rect x="1220" y="170" width="55" height="230" fill="rgba(0,168,232,0.05)" />
            <rect x="1320" y="110" width="40" height="290" fill="rgba(0,168,232,0.06)" />
          </svg>
        </div>
        {/* Noise overlay */}
        <div className="absolute inset-0 noise" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Accent label */}
        <div
          className={`inline-flex items-center gap-2 mb-8 transition-all duration-700 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="h-px w-8 bg-skyline-blue" />
          <span className="text-skyline-blue text-xs font-body tracking-[0.3em] uppercase font-medium">
            Luxury Fitness & Wellness
          </span>
          <span className="h-px w-8 bg-skyline-blue" />
        </div>

        {/* Main headline */}
        <h1
          className={`font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-white leading-[0.95] tracking-tight mb-6 transition-all duration-1000 delay-200 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Elevate Your
          <br />
          <span className="italic text-skyline-blue font-light">Perspective</span>
        </h1>

        {/* Subtitle */}
        <p
          className={`font-body text-platinum/70 text-base sm:text-lg max-w-xl mx-auto mb-10 font-light leading-relaxed transition-all duration-1000 delay-400 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Austin's premier boutique fitness sanctuary.
          <br className="hidden sm:block" />
          Floor-to-ceiling skyline views. Uncompromising wellness.
        </p>

        {/* CTA */}
        <div
          className={`transition-all duration-1000 delay-600 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-3 bg-skyline-blue text-white font-body text-sm font-medium tracking-wider uppercase px-10 py-4 rounded-full transition-all duration-500 hover:bg-skyline-blue/90 animate-glow-pulse hover:scale-105"
          >
            Book a Tour
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-1000 delay-[800ms] ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <a
            href="#features"
            className="flex flex-col items-center gap-2 text-platinum/40 hover:text-skyline-blue transition-colors duration-300"
          >
            <span className="text-[10px] tracking-[0.25em] uppercase font-body">Discover</span>
            <ChevronDown size={18} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
