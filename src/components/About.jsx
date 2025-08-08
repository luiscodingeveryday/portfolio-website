import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const MotionDiv = motion.div;

const About = () => {
  // Skills data
  const skills = [
    { name: 'JavaScript', level: 90 },
    { name: 'React', level: 95 },
    { name: 'Node.js', level: 85 },
    { name: 'Python', level: 80 },
    { name: 'UI/UX Design', level: 75 },
    { name: 'DevOps', level: 70 },
  ];

  return (
    <section id="about" className="py-20 bg-grayDark">
      <div className="container px-4 mx-auto">
        <AnimatedSection className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">About Me</h2>
          <div className="w-20 h-1 mx-auto bg-primary"></div>
        </AnimatedSection>

        <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Profile Image */}
          <AnimatedSection className="flex justify-center">
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="overflow-hidden border-4 rounded-full w-72 h-72 md:w-80 md:h-80 border-primary/20 shadow-soft">
                <div className="flex items-center justify-center w-full h-full bg-gray-700">
                  <span className="text-6xl">👨‍💻</span>
                </div>
              </div>
              <div className="absolute px-6 py-2 font-bold rounded-full -bottom-4 -right-4 bg-primary text-dark">
                5+ Years Experience
              </div>
            </motion.div>
          </AnimatedSection>

          {/* About Content */}
          <AnimatedSection>
            <h3 className="mb-4 text-2xl font-bold">Full Stack Developer & UI/UX Enthusiast</h3>
            <p className="mb-6 text-gray-300">
              I'm a passionate developer with expertise in creating modern web applications. 
              With a strong foundation in both frontend and backend technologies, I bring ideas 
              to life through clean, efficient code and intuitive user interfaces.
            </p>
            <p className="mb-8 text-gray-300">
              My approach combines technical excellence with creative problem-solving, ensuring 
              that each project not only functions flawlessly but also delivers an exceptional 
              user experience.
            </p>
            
            {/* Skills */}
            <div className="space-y-4">
              <h4 className="mb-2 text-xl font-semibold">Technical Skills</h4>
              {skills.map((skill, index) => (
                <div key={skill.name} className="mb-3">
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2.5">
                    <motion.div 
                      className="bg-primary h-2.5 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;