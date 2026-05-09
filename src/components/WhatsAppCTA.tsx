import { motion } from "framer-motion";
import { MessageCircle, Phone, Clock, MapPin } from "lucide-react";

interface WhatsAppCTAProps {
  phoneNumber?: string;
  message?: string;
  position?: "floating" | "inline";
  variant?: "primary" | "secondary";
}

export default function WhatsAppCTA({ 
  phoneNumber = "+919032174966", 
  message = "Hi, I'd like to book a trial session at Abhinav Parkour Academy",
  position = "floating",
  variant = "primary"
}: WhatsAppCTAProps) {
  
  const handleWhatsAppClick = () => {
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber.replace("+", "")}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  if (position === "floating") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 2 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <button
          onClick={handleWhatsAppClick}
          className="group relative inline-flex items-center justify-center w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-110"
        >
          <MessageCircle className="h-8 w-8" />
          
          {/* Pulse Animation */}
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-20" />
          
          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <div className="bg-gray-900 text-white text-sm font-medium px-3 py-2 rounded-lg whitespace-nowrap">
              Book Trial Session
              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900" />
            </div>
          </div>
        </button>
      </motion.div>
    );
  }

  // Inline CTA for sections
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className={`${
        variant === "primary" 
          ? "bg-gradient-to-r from-gray-900 to-black border border-gray-700" 
          : "bg-gradient-to-r from-red-600 to-red-700"
      } rounded-2xl p-8 text-center`}
    >
      <div className="max-w-4xl mx-auto">
        <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Ready to Train Like an Athlete?
        </h3>
        
        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
          Join Hyderabad's elite training academy and start your journey to athletic excellence today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button
            onClick={handleWhatsAppClick}
            className="group inline-flex items-center justify-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white font-bold text-lg rounded-lg transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-green-500/25"
          >
            <MessageCircle className="mr-3 h-6 w-6" />
            Book Your Trial Now
          </button>
          
          <div className="flex items-center gap-6 text-gray-300">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span className="text-sm">Quick Response</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span className="text-sm">+91 90321 74966</span>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-gray-400">
          <div className="flex items-center justify-center gap-2">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">Madhapur, Hyderabad</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Clock className="h-4 w-4" />
            <span className="text-sm">Mon-Sat: 6AM-9PM</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Phone className="h-4 w-4" />
            <span className="text-sm">Sunday: 8AM-6PM</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}