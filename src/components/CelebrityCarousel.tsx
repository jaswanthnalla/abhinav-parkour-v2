import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const celebs = [
  { name: "Rashmika Mandanna", image: "/images/rashmika.jpg", fit: "contain" as const, objectPosition: "50% 0%", heightClassName: "h-80 md:h-80 lg:h-96" },
  { name: "Vishwak Sen / Sai Sushanth / Tharun Bhascker", image: "/images/vishwak.jpg" },
  { name: "Akhil Akkineni", image: "/images/Akhil.jpg" },
  { name: "Samantha Ruth Prabhu", image: "/images/Samantha.jpg" },
];

export default function CelebrityCarousel() {
  const [paused, setPaused] = useState(false);
  const [modal, setModal] = useState<{ image: string; name: string } | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });

  useEffect(() => {
    const updateDistance = () => {
      const track = trackRef.current;
      const group = groupRef.current;
      if (!track || !group) return;
      track.style.setProperty("--marquee-distance", `${Math.ceil(group.scrollWidth)}px`);
    };
    updateDistance();
    const t1 = window.setTimeout(updateDistance, 250);
    const t2 = window.setTimeout(updateDistance, 1200);
    window.addEventListener("resize", updateDistance);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); window.removeEventListener("resize", updateDistance); };
  }, []);

  const renderCard = (c: typeof celebs[0], keyPrefix = "") => (
    <div key={`${keyPrefix}${c.name}`} className="group flex-shrink-0 w-[240px] sm:w-[300px] md:w-[350px] lg:w-[400px]">
      <div className="relative rounded-2xl overflow-hidden bg-brand-dark2 border border-white/5 hover:border-brand-peach/30 transition-all duration-500">
        <div className="relative overflow-hidden">
          <img
            src={c.image || "/images/founder-portrait.png"}
            alt={c.name}
            className={`w-full cursor-zoom-in ${c.heightClassName ?? "h-72 md:h-80 lg:h-96"} ${c.fit === "contain" ? "object-contain bg-black" : "object-cover"} transition-transform duration-700 group-hover:scale-105`}
            style={c.objectPosition ? { objectPosition: c.objectPosition } : undefined}
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = "/images/founder-portrait.png"; }}
            onClick={() => setModal({ image: c.image || "/images/founder-portrait.png", name: c.name })}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
        <div className="p-5">
          <div className="text-brand-text font-heading font-bold text-base md:text-lg uppercase tracking-wide">{c.name}</div>
          <div className="w-8 h-0.5 bg-brand-peach/50 mt-2 transition-all duration-300 group-hover:w-12 group-hover:bg-brand-peach" />
        </div>
      </div>
    </div>
  );

  return (
    <section className="py-20 md:py-28 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div ref={headingRef} className="text-center mb-14" initial={{ opacity: 0, y: 40 }} animate={headingInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <div className="section-accent-line" />
          <h2 className="heading-section text-display-md text-white mb-4">Celebrities Trained Here</h2>
          <p className="font-body text-brand-text/60 text-lg max-w-2xl mx-auto">Join the stars who've trained with Hyderabad's elite parkour academy</p>
        </motion.div>
      </div>

      <div className="overflow-hidden" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div ref={trackRef} className="celebrity-marquee flex whitespace-nowrap" style={{ animationPlayState: paused ? "paused" : "running", ['--marquee-duration' as never]: "18s" }}>
          <div ref={groupRef} className="celebrity-group flex gap-6 md:gap-8 pr-6 md:pr-8">
            {celebs.map((c) => renderCard(c))}
          </div>
          <div aria-hidden className="celebrity-group flex gap-6 md:gap-8 pr-6 md:pr-8">
            {celebs.map((c) => renderCard(c, "dup-"))}
          </div>
        </div>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setModal(null)}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-[95vw] max-h-[95vh]">
            <img src={modal.image} alt={modal.name} className="w-full h-auto max-h-[75vh] object-contain rounded-xl" />
            <div className="mt-4 text-center text-brand-text font-heading font-bold text-xl uppercase tracking-wide">{modal.name}</div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
