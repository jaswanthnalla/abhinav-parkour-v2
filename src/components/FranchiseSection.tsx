import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

export default function FranchiseSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const wa = `https://wa.me/919032174966?text=${encodeURIComponent("Hi, I'd like to enquire about Abhinav Parkour Academy franchise")}`;

  return (
    <section ref={ref} id="franchise" className="py-20 md:py-28 bg-brand-dark relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-peach/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-peach/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          className="relative rounded-2xl md:rounded-3xl border border-white/10 bg-gradient-to-br from-brand-dark2 to-brand-dark3 p-6 sm:p-10 md:p-16 lg:p-20 text-center overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Subtle grid pattern overlay */}
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: `linear-gradient(rgba(255,183,165,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,183,165,0.5) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} />

          <div className="relative z-10">
            <div className="section-accent-line" />
            <h3 className="heading-display text-display-md text-white mb-6">
              Bring Elite Movement<br />To Your City
            </h3>
            <p className="font-body text-brand-text/60 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Franchise opportunities for premium, founder-led movement education. Join the fastest growing movement academy network.
            </p>
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="btn-pill btn-pill-primary glow-button inline-flex items-center gap-3"
            >
              Enquire for Franchise
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
