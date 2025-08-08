import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const MotionDiv = motion.div;

const Services = () => {
  // Services data
  const services = [
    {
      title: "Web Development",
      description: "Custom web applications built with modern frameworks and best practices.",
      icon: "💻",
      color: "bg-primary"
    },
    {
      title: "UI/UX Design",
      description: "Intuitive interfaces with exceptional user experiences and modern aesthetics.",
      icon: "🎨",
      color: "bg-secondary"
    },
    {
      title: "Mobile Development",
      description: "Responsive mobile-first applications that work seamlessly across devices.",
      icon: "📱",
      color: "bg-primary"
    },
    {
      title: "API Development",
      description: "Robust backend solutions and RESTful APIs for scalable applications.",
      icon: "⚙️",
      color: "bg-secondary"
    },
    {
      title: "Database Design",
      description: "Efficient database architecture and optimization for performance.",
      icon: "🗄️",
      color: "bg-primary"
    },
    {
      title: "DevOps & Deployment",
      description: "Streamlined CI/CD pipelines and cloud infrastructure management.",
      icon: "🚀",
      color: "bg-secondary"
    }
  ];

  return (
    <section id="services" className="py-20">
      <div className="container px-4 mx-auto">
        <AnimatedSection className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">My Services</h2>
          <div className="w-20 h-1 mx-auto bg-primary"></div>
          <p className="max-w-2xl mx-auto mt-4 text-gray-300">
            I offer comprehensive development services to bring your digital projects to life.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.1}>
              <motion.div 
                className="h-full p-6 transition-shadow duration-300 bg-grayDark rounded-2xl shadow-soft hover:shadow-lg"
                whileHover={{ y: -10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className={`${service.color} w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-6`}>
                  {service.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
                <p className="text-gray-300">{service.description}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;