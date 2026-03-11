import { Maximize2 } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export default function Atmosphere() {
  const sectionRef = useReveal();

  return (
    <section className="relative py-28 sm:py-36 bg-charcoal overflow-hidden noise" ref={sectionRef}>
      {/* Decorative geometric grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-[0.03]">
          <div className="absolute top-20 right-20 w-80 h-80 border border-white rounded-full" />
          <div className="absolute top-32 right-32 w-56 h-56 border border-white rounded-full" />
          <div className="absolute bottom-20 right-40 w-40 h-40 border border-skyline-blue rounded-full" />
        </div>
        {/* Vertical accent line */}
        <div className="absolute top-0 left-[15%] w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left – text content */}
          <div>
            <div className="reveal">
              <span className="text-skyline-blue text-xs tracking-[0.3em] uppercase font-medium font-body">
                The Space
              </span>
            </div>
            <h2 className="reveal delay-100 font-display text-4xl sm:text-5xl md:text-6xl font-light text-white mt-4 mb-8 leading-[1.05]">
              Skyline
              <br />
              <span className="italic text-skyline-blue">Serenity</span>
            </h2>
            <div className="reveal delay-200 accent-line mb-8" />
            <p className="reveal delay-300 text-platinum/60 text-base sm:text-lg font-light leading-relaxed mb-6">
              A 2,800 square-foot boutique sanctuary perched above Austin's vibrant
              Fourth Street district. Floor-to-ceiling glass panels dissolve the
              boundary between interior precision and panoramic skyline — turning
              every rep, every stretch, every breath into a visual experience.
            </p>
            <p className="reveal delay-400 text-platinum/40 text-sm font-light leading-relaxed">
              Designed with intention: open sightlines, curated acoustics, and
              natural light that shifts through the day. This is not a gym — it is
              an environment engineered for clarity and performance.
            </p>
          </div>

          {/* Right – architectural visual placeholder */}
          <div className="reveal delay-200 relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-charcoal via-charcoal to-skyline-blue/10 border border-white/5">
              {/* Abstract skyline illustration */}
              <svg
                viewBox="0 0 400 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute inset-0 w-full h-full"
              >
                {/* Horizon glow */}
                <ellipse cx="200" cy="320" rx="250" ry="60" fill="rgba(0,168,232,0.06)" />
                {/* Buildings */}
                <rect x="40" y="200" width="35" height="300" fill="rgba(255,255,255,0.03)" />
                <rect x="85" y="150" width="25" height="350" fill="rgba(255,255,255,0.04)" />
                <rect x="130" y="240" width="45" height="260" fill="rgba(255,255,255,0.03)" />
                <rect x="195" y="120" width="30" height="380" fill="rgba(0,168,232,0.06)" />
                <rect x="240" y="180" width="40" height="320" fill="rgba(255,255,255,0.03)" />
                <rect x="300" y="100" width="35" height="400" fill="rgba(0,168,232,0.05)" />
                <rect x="350" y="220" width="25" height="280" fill="rgba(255,255,255,0.04)" />
                {/* Horizon line */}
                <line x1="0" y1="320" x2="400" y2="320" stroke="rgba(0,168,232,0.2)" strokeWidth="0.5" />
                {/* Window dots */}
                {[40, 85, 130, 195, 240, 300, 350].map((x, i) => (
                  <g key={i}>
                    {Array.from({ length: 6 }).map((_, j) => (
                      <rect
                        key={j}
                        x={x + 8}
                        y={220 + j * 30}
                        width="3"
                        height="5"
                        fill="rgba(0,168,232,0.15)"
                        rx="0.5"
                      />
                    ))}
                  </g>
                ))}
              </svg>

              {/* Stats overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-charcoal/90 to-transparent">
                <div className="flex items-end justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-skyline-blue mb-2">
                      <Maximize2 size={14} />
                      <span className="text-[10px] tracking-[0.2em] uppercase font-body">Facility</span>
                    </div>
                    <div className="font-display text-4xl font-light text-white">
                      2,800
                      <span className="text-lg text-platinum/40 ml-1">sq ft</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-platinum/40 font-body block mb-2">
                      Views
                    </span>
                    <span className="text-sm text-platinum/60 font-light">
                      360° Skyline
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative corner accent */}
            <div className="absolute -top-4 -right-4 w-20 h-20 border-t border-r border-skyline-blue/20 rounded-tr-2xl" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 border-b border-l border-skyline-blue/20 rounded-bl-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
