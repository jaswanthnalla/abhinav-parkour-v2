import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin } from "lucide-react";

export default function MapSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  // Google Maps embed URL (pb format) for Abhinav Parkour Academy, Madhapur, Hyderabad
  const src = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.6841842943036!2d78.39068937507413!3d17.45055008343486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91635ba5d8c5%3A0x4a2e7aa8c5dca4d4!2sAbhinav%20Parkour%20Academy!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin";
  const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=Abhinav+Parkour+Academy+Madhapur+Hyderabad";

  return (
    <section ref={ref} id="contact" className="py-20 md:py-28 bg-brand-dark">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <div className="section-accent-line" />
          <h2 className="heading-section text-display-md text-white mb-4">Find Us</h2>
          <p className="font-body text-brand-text/60 text-lg max-w-2xl mx-auto">Visit our state-of-the-art training facility in the heart of Hyderabad</p>
        </motion.div>

        <motion.div
          className="relative rounded-2xl overflow-hidden border border-white/5 h-[35vh] sm:h-[45vh] md:h-[60vh]"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <iframe
            title="Abhinav Parkour Academy Location"
            src={src}
            className="w-full h-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 bg-brand-dark2/90 backdrop-blur-md border border-white/10 rounded-lg sm:rounded-xl px-3 py-2 sm:px-6 sm:py-4 flex items-center gap-2 sm:gap-3 hover:bg-brand-dark2 hover:border-brand-peach/40 transition-all"
          >
            <MapPin className="h-5 w-5 text-brand-peach" />
            <div>
              <div className="font-heading font-bold text-white text-sm uppercase tracking-wide">Abhinav Parkour Academy</div>
              <div className="text-brand-text/50 text-xs mt-0.5">Madhapur, Hyderabad — Get Directions</div>
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
