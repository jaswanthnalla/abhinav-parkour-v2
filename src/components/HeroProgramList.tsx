import { motion, Variants } from "framer-motion";
import { programs } from "@/utils/programs";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function HeroProgramList() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 1.5
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: 50 },
    show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } }
  };

  const mobileItemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <>
      {/* Desktop Layout - Right Side Vertical List */}
      <motion.div 
        className="absolute z-[20] right-4 lg:right-12 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-5 items-end"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {programs.map((program) => (
          <motion.div
            key={program.slug}
            variants={itemVariants}
            whileHover={{ scale: 1.05, x: -10 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              to={`/programs/${program.slug}`}
              className="group relative flex items-center justify-end"
            >
              <div className="flex items-center gap-4 pl-8 pr-2 py-2 rounded-l-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-brand-primary/10 hover:border-brand-primary/50 transition-all duration-300 hover:pr-6 shadow-lg relative overflow-hidden">
                
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

                <span className="text-white font-bold text-lg tracking-wider uppercase group-hover:text-brand-primary transition-colors">
                  {program.title}
                </span>
                <motion.div 
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-brand-primary group-hover:text-black transition-colors duration-300"
                  whileHover={{ rotate: -45 }}
                >
                  <ArrowRight size={18} />
                </motion.div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Mobile Layout - Bottom Horizontal Scroll */}
      <div className="absolute z-[20] bottom-8 left-0 w-full lg:hidden overflow-x-auto pb-4 px-4 scrollbar-hide">
        <motion.div 
          className="flex gap-3 w-max mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {programs.map((program) => (
            <motion.div
              key={program.slug}
              variants={mobileItemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                to={`/programs/${program.slug}`}
                className="block"
              >
                <div className="relative flex flex-col items-center justify-center w-28 h-24 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 overflow-hidden transition-colors hover:bg-white/10 hover:border-brand-primary/50">
                  
                  {/* Subtle pulsing glow for mobile attention */}
                  <motion.div 
                    className="absolute inset-0 bg-brand-primary/5"
                    animate={{ opacity: [0, 0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: Math.random() * 2 }}
                  />

                  <span className="text-white text-xs font-bold uppercase text-center px-2 mb-2 relative z-10">
                    {program.title}
                  </span>
                  <motion.div 
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white relative z-10"
                    whileHover={{ scale: 1.2, rotate: -45 }}
                  >
                     <ArrowRight size={14} />
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  );
}
