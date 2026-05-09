import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { programs } from "@/utils/programs";

/*
  Scrolling programs/courses marquee strip
  Each program name is a clickable link to its booking/detail page
*/

export default function MediaLogosStrip() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <section ref={ref} className="py-10 md:py-14 bg-brand-dark2 border-y border-white/[0.04] overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        <p className="text-center text-brand-text/30 font-heading font-semibold text-xs uppercase tracking-[0.2em] mb-6">
          Our Programs
        </p>

        {/* Marquee */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-brand-dark2 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-brand-dark2 to-transparent z-10 pointer-events-none" />

          <div className="flex media-marquee" style={{ ['--media-duration' as string]: '20s' }}>
            <div className="flex items-center gap-12 md:gap-20 pr-12 md:pr-20 flex-shrink-0">
              {programs.map((p) => (
                <Link
                  key={p.slug}
                  to={`/programs/${p.slug}`}
                  className="text-brand-peach/40 font-heading font-bold text-xl md:text-2xl uppercase tracking-wider whitespace-nowrap hover:text-brand-peach transition-colors duration-300 cursor-pointer"
                >
                  {p.title}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-12 md:gap-20 pr-12 md:pr-20 flex-shrink-0" aria-hidden>
              {programs.map((p) => (
                <Link
                  key={`dup-${p.slug}`}
                  to={`/programs/${p.slug}`}
                  className="text-brand-peach/40 font-heading font-bold text-xl md:text-2xl uppercase tracking-wider whitespace-nowrap hover:text-brand-peach transition-colors duration-300 cursor-pointer"
                >
                  {p.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <style>{`
        .media-marquee {
          animation: media-scroll var(--media-duration, 20s) linear infinite;
          width: max-content;
        }
        .media-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes media-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
