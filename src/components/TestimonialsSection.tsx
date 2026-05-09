import { motion } from "framer-motion";
import { Star, Play, Quote } from "lucide-react";
import { useState } from "react";

interface Testimonial {
  id: number;
  name: string;
  program: string;
  rating: number;
  testimonial: string;
  image: string;
  transformation?: {
    before: string;
    after: string;
    duration: string;
  };
}

export default function TestimonialsSection() {
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Arjun Reddy",
      program: "Parkour",
      rating: 5,
      testimonial: "Joined 6 months ago with zero experience. Now I'm competing in state-level parkour competitions. The coaching here is world-class!",
      image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Confident%20young%20Indian%20athlete%2C%20athletic%20build%2C%20determined%20expression%2C%20professional%20portrait%20style&image_size=square",
      transformation: {
        before: "No prior experience, basic fitness level",
        after: "State-level competitor, advanced parkour skills",
        duration: "6 months"
      }
    },
    {
      id: 2,
      name: "Priya Sharma",
      program: "Gymnastics",
      rating: 5,
      testimonial: "The structured approach and individual attention helped me master skills I never thought possible. Best decision for my athletic career!",
      image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Confident%20young%20Indian%20female%20athlete%2C%20graceful%20posture%2C%20professional%20portrait%20style&image_size=square",
      transformation: {
        before: "Basic flexibility, no gymnastics background",
        after: "Advanced gymnast, competition ready",
        duration: "8 months"
      }
    },
    {
      id: 3,
      name: "Rahul Kumar",
      program: "Calisthenics",
      rating: 5,
      testimonial: "From doing basic push-ups to human flags and muscle-ups - the progression system here is incredible. Transformed my physique completely!",
      image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Fit%20Indian%20male%20athlete%2C%20muscular%20physique%2C%20confident%20expression%2C%20professional%20portrait%20style&image_size=square",
      transformation: {
        before: "Basic fitness, 15 push-ups max",
        after: "Advanced calisthenics athlete, human flag mastery",
        duration: "10 months"
      }
    },
    {
      id: 4,
      name: "Ananya Patel",
      program: "Kickboxing",
      rating: 5,
      testimonial: "Not just about fighting - learned discipline, focus, and mental strength. The coaches here are true mentors who care about your growth.",
      image: "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=Strong%20Indian%20female%20athlete%2C%20confident%20stance%2C%20professional%20portrait%20style&image_size=square",
      transformation: {
        before: "No combat sports experience",
        after: "Kickboxing competitor, enhanced mental focus",
        duration: "4 months"
      }
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-600"
        }`}
      />
    ));
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Real Transformations
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how our athletes have transformed their lives through dedicated training and expert coaching.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-red-400 text-sm">{testimonial.program} Athlete</p>
                </div>
                <div className="ml-auto flex">
                  {renderStars(testimonial.rating)}
                </div>
              </div>

              {/* Testimonial */}
              <Quote className="h-6 w-6 text-red-500 mb-3 opacity-50" />
              <p className="text-gray-300 mb-4 italic leading-relaxed">
                {testimonial.testimonial}
              </p>

              {/* Transformation */}
              {testimonial.transformation && (
                <div className="bg-gray-900/50 rounded-lg p-4 mt-4">
                  <h5 className="text-white font-semibold mb-3">Transformation Journey</h5>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-400">Before: </span>
                      <span className="text-gray-300">{testimonial.transformation.before}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">After: </span>
                      <span className="text-gray-300">{testimonial.transformation.after}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Duration: </span>
                      <span className="text-red-400 font-semibold">{testimonial.transformation.duration}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Video Button */}
              <button
                onClick={() => setSelectedTestimonial(testimonial)}
                className="inline-flex items-center mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200"
              >
                <Play className="h-4 w-4 mr-2" />
                Watch Story
              </button>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8 text-center"
        >
          <h3 className="text-3xl font-bold text-white mb-8">
            Proven Results That Speak
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-white mb-2">500+</div>
              <div className="text-red-100 text-sm">Athletes Trained</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">95%</div>
              <div className="text-red-100 text-sm">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
              <div className="text-red-100 text-sm">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white mb-2">15+</div>
              <div className="text-red-100 text-sm">Competition Wins</div>
            </div>
          </div>
        </motion.div>

        {/* Modal for Video Testimonial */}
        {selectedTestimonial && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-gray-900 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-white font-bold text-xl">
                    {selectedTestimonial.name}'s Story
                  </h4>
                  <button
                    onClick={() => setSelectedTestimonial(null)}
                    className="text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                </div>
                
                <div className="aspect-video bg-gray-800 rounded-lg mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <Play className="h-16 w-16 text-red-500 mx-auto mb-2" />
                    <p className="text-gray-300">Video testimonial coming soon</p>
                  </div>
                </div>
                
                <div className="text-gray-300">
                  <p className="mb-4 italic">"{selectedTestimonial.testimonial}"</p>
                  <div className="flex items-center gap-2">
                    {renderStars(selectedTestimonial.rating)}
                    <span className="text-red-400">{selectedTestimonial.program} Program</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}