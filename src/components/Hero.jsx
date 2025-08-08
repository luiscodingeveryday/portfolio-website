import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedSection from './AnimatedSection';

const MotionDiv = motion.div;

const Hero = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="home" className="relative flex items-center min-h-screen overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-64 h-64 rounded-full top-1/4 left-1/4 bg-primary/10 filter blur-3xl"></div>
        <div className="absolute w-64 h-64 rounded-full bottom-1/4 right-1/4 bg-secondary/10 filter blur-3xl"></div>
      </div>

      <div className="container z-10 px-4 mx-auto">
        <div className="max-w-3xl">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              variants={itemVariants}
              className="mb-4 text-4xl font-bold md:text-6xl"
            >
              Hi, I'm <span className="text-primary">Alex</span>
            </motion.h1>
            
            <motion.h2 
              variants={itemVariants}
              className="mb-6 text-2xl font-light text-gray-300 md:text-4xl"
            >
              Full Stack Developer
            </motion.h2>
            
            <motion.p 
              variants={itemVariants}
              className="max-w-2xl mb-8 text-lg"
            >
              I create elegant solutions through code, specializing in modern web applications 
              with exceptional user experiences.
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute transform -translate-x-1/2 bottom-8 left-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <div className="flex justify-center w-8 h-12 p-1 border-2 rounded-full border-primary/30">
          <div className="w-2 h-2 rounded-full bg-primary"></div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;