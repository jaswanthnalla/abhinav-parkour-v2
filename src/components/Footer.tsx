import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef } from "react";

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/abhinavparkour/", label: "Instagram" },
  { icon: Facebook, href: "https://www.facebook.com/abhinavparkour/", label: "Facebook" },
  { icon: Youtube, href: "https://www.youtube.com/@AbhinavParkourandFreerunning", label: "YouTube" },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/919032174966?text=${encodeURIComponent("Hi, I'd like to book a trial session at Abhinav Parkour Academy")}`, "_blank");
  };

  return (
    <footer ref={ref} className="bg-brand-dark2 border-t border-white/5">
      <div className="container mx-auto px-4 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Academy Info */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-5">
              <img src="/images/icon.png" alt="Logo" className="h-11 w-11 rounded-full" />
              <h3 className="font-heading font-bold text-xl text-white uppercase tracking-wide">Abhinav Parkour</h3>
            </div>
            <p className="text-brand-text/50 text-sm leading-relaxed mb-6">
              Hyderabad's elite movement and performance academy, training the next generation of athletes through structured, high-performance programs.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-brand-text/50 hover:bg-brand-peach hover:text-black transition-all duration-300">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-peach mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/#top" },
                { label: "Programs", href: "/#programs" },
                { label: "Trainers", href: "/#trainers" },
                { label: "Franchise", href: "/#franchise" },
                { label: "Contact", href: "/#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-brand-text/50 hover:text-brand-peach text-sm transition-colors duration-300">{link.label}</Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Training Schedule */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-peach mb-5">Training Schedule</h4>
            <div className="space-y-3 text-brand-text/50 text-sm">
              <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-peach/50 flex-shrink-0" /><span>Mon-Sat: 6:00 AM - 9:00 PM</span></div>
              <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-peach/50 flex-shrink-0" /><span>Sunday: 8:00 AM - 6:00 PM</span></div>
              <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-brand-peach/50 flex-shrink-0" /><span>Trial Sessions: Daily</span></div>
            </div>
            <button onClick={handleWhatsAppClick} className="mt-5 btn-pill btn-pill-outline py-2 px-5 text-xs inline-flex items-center gap-2">
              <MessageCircle className="h-3.5 w-3.5" />Book Trial
            </button>
          </motion.div>

          {/* Contact */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }}>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-peach mb-5">Contact & Location</h4>
            <div className="space-y-3 text-brand-text/50 text-sm">
              <div className="flex items-start gap-2"><MapPin className="h-4 w-4 text-brand-peach/50 mt-0.5 flex-shrink-0" /><span>Madhapur, Hyderabad, Telangana</span></div>
              <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand-peach/50 flex-shrink-0" /><a href="tel:+919032174966" className="hover:text-brand-peach transition-colors">+91 90321 74966</a></div>
              <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-brand-peach/50 flex-shrink-0" /><span>info@abhinavparkour.com</span></div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 mt-14 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-brand-text/30 text-xs">&copy; 2026 Abhinav Parkour Academy. All rights reserved.</p>
            <div className="flex items-center gap-4 text-xs text-brand-text/30">
              <span>Powered by Elite Training Systems</span>
              <span className="text-brand-peach/30">&bull;</span>
              <span>Hyderabad's Premier Academy</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
