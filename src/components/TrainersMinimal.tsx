import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const trainers = [
  { name: "Coach Abhinav", spec: "Parkour & Freerunning", image: "/images/trainer.jpeg" },
  { name: "Coach Priya", spec: "Gymnastics", image: "/images/icon.png" },
  { name: "Coach Rahul", spec: "Calisthenics", image: "/images/icon.png" },
  { name: "Coach Ananya", spec: "Kickboxing", image: "/images/icon.png" },
  { name: "Coach Karan", spec: "Functional Fitness", image: "/images/icon.png" },
];

function TrainerCard({ t }: { t: typeof trainers[number] }) {
  return (
    <div className="group relative flex-shrink-0 w-48 sm:w-56 md:w-64 lg:w-72 rounded-2xl overflow-hidden bg-brand-dark2 border border-white/5 hover:border-brand-peach/20 transition-all duration-500">
      <div className="relative overflow-hidden">
        <img
          src={t.image}
          alt={t.name}
          className="w-full h-56 md:h-72 object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark2 via-transparent to-transparent" />
      </div>
      <div className="relative p-5 -mt-8">
        <div className="w-8 h-0.5 bg-brand-peach mb-3 transition-all duration-300 group-hover:w-12" />
        <div className="font-heading font-bold text-lg text-white uppercase tracking-wide mb-1">{t.name}</div>
        <div className="font-body text-brand-peach text-sm uppercase tracking-wider">{t.spec}</div>
      </div>
    </div>
  );
}

export default function TrainersMinimal() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="trainers" className="py-20 md:py-28 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div className="text-center mb-14" initial={{ opacity: 0, y: 40 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <div className="section-accent-line" />
          <h2 className="heading-section text-display-md text-white mb-4">Meet Our Expert Trainers</h2>
          <p className="font-body text-brand-text/60 text-lg max-w-2xl mx-auto">Professional coaches dedicated to your athletic development</p>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none" />

        <div className="flex trainers-marquee">
          <div className="flex gap-6 pr-6 flex-shrink-0">
            {trainers.map((t) => (
              <TrainerCard key={t.name} t={t} />
            ))}
          </div>
          <div className="flex gap-6 pr-6 flex-shrink-0" aria-hidden>
            {trainers.map((t) => (
              <TrainerCard key={`dup-${t.name}`} t={t} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .trainers-marquee {
          animation: trainers-scroll 30s linear infinite;
          width: max-content;
        }
        .trainers-marquee:hover {
          animation-play-state: paused;
        }
        @keyframes trainers-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
