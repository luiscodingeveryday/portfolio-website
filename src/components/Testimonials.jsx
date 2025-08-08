import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const MotionDiv = motion.div;

const Testimonials = () => {
  // Testimonials data
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechStart Inc.",
      content: "Alex delivered an exceptional e-commerce platform that exceeded our expectations. His attention to detail and technical expertise transformed our online presence.",
      avatar: "👩‍💼"
    },
    {
      name: "Michael Chen",
      role: "Product Manager, InnovateCo",
      content: "Working with Alex was a game-changer for our project. His ability to understand complex requirements and translate them into elegant solutions is remarkable.",
      avatar: "👨‍💼"
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director, GrowthLabs",
      content: "The dashboard Alex created for our analytics team has revolutionized how we visualize data. His UI/UX skills combined with technical prowess delivered exactly what we needed.",
      avatar: "👩‍💼"
    },
    {
      name: "David Kim",
      role: "Founder, StartupHub",
      content: "Alex's full-stack capabilities helped us launch our MVP in record time. His code quality and commitment to best practices ensured a scalable foundation for our product.",
      avatar: "👨‍💼"
    }
  ];

  // State for current testimonial index
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Navigation functions
  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20">
      <div className="container px-4 mx-auto">
        <AnimatedSection className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Client Testimonials</h2>
          <div className="w-20 h-1 mx-auto bg-primary"></div>
          <p className="max-w-2xl mx-auto mt-4 text-gray-300">
            Hear what my clients have to say about working with me.
          </p>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Testimonial card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="p-8 bg-grayDark rounded-2xl md:p-12 shadow-soft"
              >
                <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
                  {/* Avatar */}
                  <div className="text-6xl">{testimonials[currentIndex].avatar}</div>
                  
                  {/* Content */}
                  <div className="flex-1 text-center md:text-left">
                    <p className="mb-6 text-lg italic text-gray-300">
                      "{testimonials[currentIndex].content}"
                    </p>
                    
                    <div>
                      <h4 className="text-xl font-bold">{testimonials[currentIndex].name}</h4>
                      <p className="text-primary">{testimonials[currentIndex].role}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation buttons */}
            <button 
              onClick={prevTestimonial}
              className="absolute left-0 flex items-center justify-center w-10 h-10 transition-colors duration-300 transform -translate-x-12 -translate-y-1/2 rounded-full top-1/2 md:-translate-x-16 bg-grayDark text-primary hover:bg-primary hover:text-dark"
              aria-label="Previous testimonial"
            >
              ←
            </button>
            
            <button 
              onClick={nextTestimonial}
              className="absolute right-0 flex items-center justify-center w-10 h-10 transition-colors duration-300 transform translate-x-12 -translate-y-1/2 rounded-full top-1/2 md:translate-x-16 bg-grayDark text-primary hover:bg-primary hover:text-dark"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? 'bg-primary' : 'bg-gray-700'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;