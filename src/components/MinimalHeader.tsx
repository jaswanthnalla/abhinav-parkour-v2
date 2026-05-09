import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Programs", href: "/#programs" },
  { label: "Trainers", href: "/#trainers" },
  { label: "Franchise", href: "/#franchise" },
  { label: "Contact", href: "/#contact" },
];

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/abhinavparkour/", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/abhinavparkour/", label: "Facebook" },
  { icon: Youtube, href: "https://www.youtube.com/@AbhinavParkourandFreerunning", label: "YouTube" },
];

export default function MinimalHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${scrolled ? "bg-black/90 backdrop-blur-lg shadow-lg shadow-black/20" : "bg-transparent"}`}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3 group">
              <img src="/images/icon.png" alt="Abhinav Parkour" className="h-10 w-10 rounded-full transition-transform duration-300 group-hover:scale-110" />
              <span className="font-heading font-bold text-lg md:text-xl text-brand-text tracking-wide uppercase">Abhinav Parkour</span>
            </Link>
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link key={link.label} to={link.href} className="nav-link text-brand-text/80 hover:text-brand-peach transition-colors">{link.label}</Link>
              ))}
            </nav>
            <div className="hidden lg:flex items-center gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="p-2 text-brand-text/60 hover:text-brand-peach transition-colors duration-300">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <a href={`https://wa.me/919032174966?text=${encodeURIComponent("Hi, I'd like to book a trial session")}`} target="_blank" rel="noreferrer" className="btn-pill btn-pill-primary ml-2 py-2.5 px-6 text-xs">Book Trial</a>
            </div>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-brand-text hover:text-brand-peach transition-colors" aria-label="Toggle menu">
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />
            <motion.nav initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }} className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-brand-dark2 border-l border-white/10 lg:hidden">
              <div className="flex flex-col h-full p-8 pt-24">
                <div className="flex flex-col gap-6">
                  {navLinks.map((link, i) => (
                    <motion.div key={link.label} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                      <Link to={link.href} onClick={() => setMobileOpen(false)} className="text-2xl font-heading font-bold uppercase text-brand-text hover:text-brand-peach transition-colors">{link.label}</Link>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-auto">
                  <a href={`https://wa.me/919032174966?text=${encodeURIComponent("Hi, I'd like to book a trial session")}`} target="_blank" rel="noreferrer" className="btn-pill btn-pill-primary w-full text-center mb-6">Book Trial</a>
                  <div className="flex items-center gap-4 justify-center">
                    {socialLinks.map(({ icon: Icon, href, label }) => (
                      <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="p-2 text-brand-text/60 hover:text-brand-peach transition-colors"><Icon className="h-5 w-5" /></a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
