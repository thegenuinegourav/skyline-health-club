import { MapPin, Phone, Mail, Clock, Instagram, ArrowUpRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export default function Footer() {
  const sectionRef = useReveal();

  return (
    <footer id="contact" className="relative bg-charcoal text-white overflow-hidden noise" ref={sectionRef}>
      {/* Top accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-skyline-blue/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left – contact info */}
          <div>
            <div className="reveal">
              <span className="text-skyline-blue text-xs tracking-[0.3em] uppercase font-medium font-body">
                Visit Us
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-4 mb-8 text-white leading-tight">
                Begin Your
                <br />
                <span className="italic text-skyline-blue">Elevation</span>
              </h2>
            </div>

            <div className="space-y-5 reveal delay-200">
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-skyline-blue/10">
                  <MapPin size={16} className="text-skyline-blue" />
                </div>
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-platinum/40 font-body block mb-1">
                    Location
                  </span>
                  <span className="text-platinum/80 text-sm font-light">
                    500 E 4th St, Austin, TX 78701
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-skyline-blue/10">
                  <Phone size={16} className="text-skyline-blue" />
                </div>
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-platinum/40 font-body block mb-1">
                    Phone
                  </span>
                  <a href="tel:+15125550199" className="text-platinum/80 text-sm font-light hover:text-skyline-blue transition-colors">
                    {'(512) 555-0199'}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-skyline-blue/10">
                  <Mail size={16} className="text-skyline-blue" />
                </div>
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-platinum/40 font-body block mb-1">
                    Email
                  </span>
                  <a href="mailto:hello@skylinehealthclub.com" className="text-platinum/80 text-sm font-light hover:text-skyline-blue transition-colors">
                    hello@skylinehealthclub.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-skyline-blue/10">
                  <Clock size={16} className="text-skyline-blue" />
                </div>
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-platinum/40 font-body block mb-1">
                    Hours
                  </span>
                  <span className="text-platinum/80 text-sm font-light">
                    Mon–Fri 5:30am–10pm · Sat–Sun 7am–8pm
                  </span>
                </div>
              </div>
            </div>

            {/* CTA button */}
            <div className="reveal delay-400 mt-10">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 bg-skyline-blue text-white font-body text-sm font-medium tracking-wider uppercase px-8 py-3.5 rounded-full transition-all duration-500 hover:bg-skyline-blue/90 hover:scale-105"
              >
                Schedule a Tour
                <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Right – map placeholder */}
          <div className="reveal delay-200">
            <div className="relative w-full aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden bg-white/[0.03] border border-white/5">
              {/* Stylized map placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="relative">
                  {/* Pulse ring */}
                  <div className="absolute inset-0 w-16 h-16 rounded-full bg-skyline-blue/10 animate-ping" style={{ animationDuration: '3s' }} />
                  <div className="relative w-16 h-16 rounded-full bg-skyline-blue/10 flex items-center justify-center">
                    <MapPin size={24} className="text-skyline-blue" />
                  </div>
                </div>
                <p className="mt-6 text-platinum/30 text-xs tracking-[0.2em] uppercase font-body">
                  500 E 4th St, Austin
                </p>
                <a
                  href="https://maps.google.com/?q=500+E+4th+St+Austin+TX+78701"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-skyline-blue text-xs tracking-wider uppercase font-body font-medium hover:underline underline-offset-4 transition-all flex items-center gap-1"
                >
                  Open in Maps
                  <ArrowUpRight size={12} />
                </a>
              </div>

              {/* Decorative grid */}
              <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-light tracking-wide">Skyline</span>
            <span className="text-skyline-blue font-display text-lg font-light italic">Health Club</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-platinum/30 hover:text-skyline-blue transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <span className="text-platinum/20 text-xs font-body">
              © {new Date().getFullYear()} Skyline Health Club. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
