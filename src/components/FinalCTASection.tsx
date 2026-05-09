import { motion } from "framer-motion";
import { MessageCircle, Phone, Clock, MapPin, Star, Users, Award } from "lucide-react";

export default function FinalCTASection() {
  const handleWhatsAppClick = () => {
    const message = "Hi, I'd like to book a trial session at Abhinav Parkour Academy";
    const whatsappUrl = `https://wa.me/919032174966?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section className="py-20 bg-gradient-to-br from-red-600 via-red-700 to-orange-600">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Urgency Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full mb-8">
            <div className="w-2 h-2 bg-white rounded-full mr-3 animate-pulse" />
            <span className="text-white font-medium text-sm">Limited Trial Spots Available</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Train Like an
            <span className="block text-yellow-300">Elite Athlete?</span>
          </h2>

          {/* Subheadline */}
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join Hyderabad's premier movement academy and unlock your athletic potential 
            with expert coaching and world-class facilities.
          </p>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <Users className="h-8 w-8 text-yellow-300 mx-auto mb-3" />
              <h3 className="text-white font-bold mb-2">Expert Coaching</h3>
              <p className="text-white/80 text-sm">Learn from certified professionals with 8+ years experience</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <Award className="h-8 w-8 text-yellow-300 mx-auto mb-3" />
              <h3 className="text-white font-bold mb-2">Proven Results</h3>
              <p className="text-white/80 text-sm">500+ athletes trained with 95% success rate</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <Star className="h-8 w-8 text-yellow-300 mx-auto mb-3" />
              <h3 className="text-white font-bold mb-2">Elite Environment</h3>
              <p className="text-white/80 text-sm">State-of-the-art facilities and equipment</p>
            </div>
          </div>

          {/* Primary CTA */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWhatsAppClick}
            className="group inline-flex items-center justify-center px-8 py-4 bg-white text-red-600 font-bold text-lg rounded-xl hover:bg-gray-100 transform transition-all duration-300 shadow-2xl mb-6"
          >
            <MessageCircle className="h-6 w-6 mr-3" />
            Book Your Trial Session Now
            <div className="ml-3 text-sm bg-red-600 text-white px-2 py-1 rounded-full">
              FREE
            </div>
          </motion.button>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white/80">
            <div className="flex items-center justify-center gap-2">
              <Phone className="h-4 w-4" />
              <span>+91 90321 74966</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Madhapur, Hyderabad</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Clock className="h-4 w-4" />
              <span>Mon-Sat: 6AM-9PM</span>
            </div>
          </div>

          {/* Social Proof */}
          <div className="mt-8 flex items-center justify-center gap-6 text-white/70">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-300 fill-current" />
              <span className="font-bold">4.9/5</span>
              <span className="text-sm">127+ Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span className="font-bold">500+</span>
              <span className="text-sm">Athletes Trained</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              <span className="font-bold">15+</span>
              <span className="text-sm">Competition Wins</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}