import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const MotionDiv = motion.div;

const Footer = () => {
  // Social media links
  const socialLinks = [
    { name: 'GitHub', icon: '🐙', url: '#' },
    { name: 'LinkedIn', icon: '💼', url: '#' },
    { name: 'Twitter', icon: '🐦', url: '#' },
    { name: 'Instagram', icon: '📷', url: '#' },
  ];

  // Footer links
  const footerLinks = [
    { name: 'Home', url: '#home' },
    { name: 'About', url: '#about' },
    { name: 'Services', url: '#services' },
    { name: 'Projects', url: '#projects' },
    { name: 'Contact', url: '#contact' },
  ];

  // Current year for copyright
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-gray-800 bg-dark">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Logo and description */}
          <AnimatedSection className="md:col-span-2">
            <motion.div 
              className="mb-4 text-2xl font-bold text-primary"
              whileHover={{ scale: 1.05 }}
            >
              DevPortfolio
            </motion.div>
            <p className="max-w-md mb-6 text-gray-400">
              Full Stack Developer specializing in creating modern web applications 
              with exceptional user experiences.
            </p>
            
            {/* Social links */}
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  className="flex items-center justify-center w-10 h-10 text-xl transition-colors duration-300 rounded-full bg-grayDark hover:bg-primary hover:text-dark"
                  aria-label={link.name}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </AnimatedSection>

          {/* Quick links */}
          <AnimatedSection>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <motion.a
                    href={link.url}
                    className="text-gray-400 transition-colors duration-300 hover:text-primary"
                    whileHover={{ x: 5 }}
                  >
                    {link.name}
                  </motion.a>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          {/* Contact info */}
          <AnimatedSection>
            <h3 className="mb-4 text-lg font-semibold">Contact Info</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start">
                <span className="mr-2">📧</span>
                <span>contact@devportfolio.com</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">📱</span>
                <span>+1 (123) 456-7890</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">📍</span>
                <span>San Francisco, CA</span>
              </li>
            </ul>
          </AnimatedSection>
        </div>

        {/* Copyright */}
        <AnimatedSection className="pt-8 mt-8 text-center text-gray-500 border-t border-gray-800">
          <p>&copy; {currentYear} DevPortfolio. All rights reserved.</p>
        </AnimatedSection>
      </div>
    </footer>
  );
};

export default Footer;