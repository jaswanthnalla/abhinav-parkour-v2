import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { programs } from "@/utils/programs";

/*
  BeerBiceps "Our Ventures" style:
  2-column grid, full-width images with dark overlay + white text on top
  Hover: image scales, overlay lightens, CTA appears
*/

export default function ProgramsShowcase() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });

  return (
    <section id="programs" className="py-20 md:py-28 bg-black">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header — centered like beerbiceps */}
        <motion.div
          ref={headingRef}
          className="text-center mb-14"
          initial={{ opacity: 0, y: 40 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="heading-display text-display-md text-white mb-4">
            Our Programs
          </h2>
          <p className="font-body text-brand-text/50 text-base md:text-lg max-w-xl mx-auto">
            World-class training programs to push your limits and unlock your potential
          </p>
        </motion.div>

        {/* 2-column Venture Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {programs.map((program, i) => (
            <VentureCard key={program.slug} program={program} index={i} parentInView={headingInView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function VentureCard({ program, index, parentInView }: { program: typeof programs[0]; index: number; parentInView: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView || parentInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link
        to={`/programs/${program.slug}`}
        className="group block relative overflow-hidden rounded-2xl aspect-[4/3] md:aspect-[3/2]"
      >
        {/* Background Image */}
        <img
          src={program.heroImage.src}
          alt={program.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Dark Overlay — gets lighter on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 transition-opacity duration-500 group-hover:opacity-80" />

        {/* Content — bottom aligned like beerbiceps venture cards */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
          <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
            <h3 className="heading-display text-2xl md:text-3xl lg:text-4xl text-white mb-2">
              {program.title}
            </h3>
            <p className="text-brand-text/70 text-sm md:text-base mb-4 max-w-sm leading-relaxed">
              {program.tagline}
            </p>

            {/* CTA — fades in on hover like beerbiceps */}
            <div className="flex items-center gap-2 text-brand-peach font-heading font-bold text-sm uppercase tracking-wider opacity-0 translate-y-2 transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0">
              Explore Program
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
