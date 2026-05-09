import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const programs = [
  { title: "Gymnastics", slug: "gymnastics" },
  { title: "Parkour", slug: "parkour" },
  { title: "Calisthenics", slug: "calisthenics" },
  { title: "Boxing", slug: "boxing" },
  { title: "Strength Training", slug: "strength-training" }
];

function ProgramCard({ title, slug }: { title: string; slug: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="ripple-surface rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent p-6 hover:shadow-brand-lg transition"
    >
      <Link to={`/programs/${slug}`} className="block">
        <div className="text-2xl font-semibold text-brand-text mb-2">{title}</div>
        <div className="text-sm text-brand-text/70 mb-6">Tap to view program details, photos, and session flow.</div>
      </Link>
      <div className="flex items-center gap-3">
        <Link
          to={`/programs/${slug}`}
          className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-white/5 hover:bg-white/10 transition font-bold text-brand-text"
        >
          Learn More
        </Link>
      </div>
    </motion.div>
  );
}

export default function ProgramsMinimal() {
  return (
    <section id="programs" className="py-20 bg-brand-dark">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((p) => (
            <ProgramCard key={p.slug} title={p.title} slug={p.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
