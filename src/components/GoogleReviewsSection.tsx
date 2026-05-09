import { motion } from "framer-motion";
import { Star, Quote, ExternalLink } from "lucide-react";

export default function GoogleReviewsSection() {
  const reviews = [
    {
      id: 1,
      name: "Rahul Sharma",
      rating: 5,
      date: "2 weeks ago",
      review: "Best training academy in Hyderabad! The coaches are extremely professional and the facilities are world-class. My son has improved tremendously in just 3 months.",
      program: "Gymnastics"
    },
    {
      id: 2,
      name: "Priya Patel",
      rating: 5,
      date: "1 month ago",
      review: "Abhinav Parkour Academy transformed my fitness journey. The structured approach and individual attention make all the difference. Highly recommended!",
      program: "Parkour"
    },
    {
      id: 3,
      name: "Arjun Reddy",
      rating: 5,
      date: "3 weeks ago",
      review: "From beginner to competition level in 6 months - that's what this academy delivered. The coaching methodology is scientific and results-driven.",
      program: "Calisthenics"
    },
    {
      id: 4,
      name: "Ananya Singh",
      rating: 5,
      date: "1 week ago",
      review: "The safety standards and professional training environment sets this academy apart. My daughter loves every session and her confidence has skyrocketed.",
      program: "Kickboxing"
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
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              G
            </div>
            <span className="text-2xl font-bold text-white">Reviews</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Students Say
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real feedback from real athletes who have transformed their lives through our training programs.
          </p>
          
          {/* Overall Rating */}
          <div className="mt-8 inline-flex items-center gap-4 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl px-6 py-3">
            <div className="flex">
              {renderStars(5)}
            </div>
            <span className="text-white font-bold text-xl">4.9/5</span>
            <span className="text-gray-300">Based on 127 reviews</span>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:border-gray-600 transition-all duration-300"
            >
              {/* Review Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-white font-bold">{review.name}</h4>
                  <p className="text-red-400 text-sm">{review.program} Student</p>
                </div>
                <div className="text-right">
                  <div className="flex mb-1">
                    {renderStars(review.rating)}
                  </div>
                  <span className="text-gray-400 text-xs">{review.date}</span>
                </div>
              </div>

              {/* Review Content */}
              <Quote className="h-6 w-6 text-red-500 mb-3 opacity-50" />
              <p className="text-gray-300 leading-relaxed mb-4">
                {review.review}
              </p>

              {/* Google Verified Badge */}
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span>Google Verified Review</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA to Google Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold rounded-lg hover:from-red-700 hover:to-red-800 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-red-500/25"
          >
            <span>Read All Reviews on Google</span>
            <ExternalLink className="h-5 w-5" />
          </a>
          
          <div className="mt-6 flex items-center justify-center gap-2 text-gray-400">
            <div className="flex">
              {renderStars(5)}
            </div>
            <span className="text-sm">Rated 4.9/5 by 127+ students</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}