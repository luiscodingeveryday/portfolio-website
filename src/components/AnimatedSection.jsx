import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

const MotionDiv = motion.div;

/**
 * Reusable animated section component with Framer Motion
 * Provides fade-in and slide-up animation when element comes into view
 */

const AnimatedSection = ({ children, className = '', delay = 0.2 }) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
};

AnimatedSection.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  delay: PropTypes.number,
};

export default AnimatedSection;