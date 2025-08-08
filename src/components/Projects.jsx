import { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const MotionDiv = motion.div;

const Projects = () => {
  // Projects data
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-featured online shopping platform with payment integration and inventory management.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      image: "", // Placeholder for image URL
      category: "web",
      link: "#"
    },
    {
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates and team collaboration features.",
      technologies: ["React", "Firebase", "Tailwind CSS"],
      image: "",
      category: "web",
      link: "#"
    },
    {
      title: "Fitness Tracker",
      description: "Mobile-first application for tracking workouts, nutrition, and health metrics.",
      technologies: ["React Native", "Redux", "GraphQL"],
      image: "",
      category: "mobile",
      link: "#"
    },
    {
      title: "Analytics Dashboard",
      description: "Data visualization dashboard with interactive charts and real-time metrics.",
      technologies: ["React", "D3.js", "Express", "PostgreSQL"],
      image: "",
      category: "web",
      link: "#"
    },
    {
      title: "Travel Planner",
      description: "App for planning trips with itinerary management, booking integration, and recommendations.",
      technologies: ["React", "Node.js", "Mapbox API"],
      image: "",
      category: "web",
      link: "#"
    },
    {
      title: "Recipe Finder",
      description: "Mobile app to discover recipes based on available ingredients with dietary filters.",
      technologies: ["React Native", "Redux", "Spoonacular API"],
      image: "",
      category: "mobile",
      link: "#"
    }
  ];

  // State for active filter
  const [activeFilter, setActiveFilter] = useState('all');

  // Filter projects based on active filter
  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  // Filter categories
  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Apps' },
    { id: 'mobile', label: 'Mobile Apps' }
  ];

  return (
    <section id="projects" className="py-20 bg-grayDark">
      <div className="container px-4 mx-auto">
        <AnimatedSection className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">My Projects</h2>
          <div className="w-20 h-1 mx-auto bg-primary"></div>
          <p className="max-w-2xl mx-auto mt-4 text-gray-300">
            Explore my recent work and see how I've helped clients achieve their goals.
          </p>
        </AnimatedSection>

        {/* Project filters */}
        <AnimatedSection className="flex justify-center mb-12">
          <div className="inline-flex p-1 rounded-full bg-dark">
            {categories.map(category => (
              <motion.button
                key={category.id}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${
                  activeFilter === category.id 
                    ? 'bg-primary text-dark' 
                    : 'text-gray-300 hover:text-light'
                }`}
                onClick={() => setActiveFilter(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
              </motion.button>
            ))}
          </div>
        </AnimatedSection>

        {/* Projects grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <AnimatedSection key={project.title} delay={index * 0.1}>
              <motion.div 
                className="flex flex-col h-full overflow-hidden bg-dark rounded-2xl shadow-soft"
                whileHover={{ y: -10 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {/* Project image placeholder */}
                <div className="flex items-center justify-center h-48 bg-gradient-to-r from-primary/20 to-secondary/20">
                  <span className="text-4xl">🖼️</span>
                </div>
                
                <div className="flex flex-col flex-grow p-6">
                  <h3 className="mb-2 text-xl font-bold">{project.title}</h3>
                  <p className="flex-grow mb-4 text-gray-300">{project.description}</p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex} 
                        className="px-3 py-1 text-xs bg-gray-700 rounded-full text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* View project button */}
                  <motion.a
                    href={project.link}
                    className="inline-block mt-auto font-medium transition-colors duration-300 text-primary hover:text-secondary"
                    whileHover={{ x: 5 }}
                  >
                    View Project →
                  </motion.a>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;