import { motion } from 'framer-motion';
import { useState } from 'react';

const Testimonial = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'CEO, TechVista Solutions',
      content: 'Imoexo International transformed our global supply chain. Their data-driven approach and seamless logistics have been game-changing for our business.',
      rating: 5,
    },
    {
      name: 'Sarah Mitchell',
      role: 'Director, Global Imports Inc.',
      content: 'Working with Imoexo has been exceptional. Their expertise in international trade and commitment to excellence sets them apart from competitors.',
      rating: 5,
    },
    {
      name: 'Amit Patel',
      role: 'Founder, ExportPro',
      content: 'The team at Imoexo provided invaluable guidance through complex customs regulations. Highly professional and results-driven.',
      rating: 5,
    },
  ];

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="overflow-hidden">
        <motion.div
          className="flex"
          animate={{ x: `-${activeIndex * 100}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {testimonials.map((testimonial, index) => (
            <div key={index} className="min-w-full px-4">
              <div className="backdrop-blur-xl bg-gradient-to-br from-navy-800/40 to-navy-900/40 border border-amber-500/20 rounded-3xl p-10 shadow-2xl">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="fas fa-star text-amber-400 mr-1"></i>
                  ))}
                </div>
                <p className="text-gray-200 text-lg mb-6 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center text-gray-900 font-bold text-lg mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-gray-900 font-semibold">{testimonial.name}</h4>
                    <p className="text-gray-700 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="flex justify-center mt-8 space-x-3">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? 'bg-amber-400 w-8'
                : 'bg-gray-600 hover:bg-gray-500'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
