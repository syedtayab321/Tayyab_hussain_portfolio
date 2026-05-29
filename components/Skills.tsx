'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faReact, faNodeJs, faPython, faAws, faDocker, 
  faJs, faLaravel 
} from '@fortawesome/free-brands-svg-icons'
import { 
  faDatabase, faShieldAlt, faRobot, faMobile 
} from '@fortawesome/free-solid-svg-icons'

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: faReact, color: '#61DAFB' },
      { name: 'Next.js', icon: faReact, color: '#000000' },
      { name: 'TypeScript', icon: faJs, color: '#3178C6' },
      { name: 'Tailwind CSS', icon: faReact, color: '#06B6D4' },
    ]
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: faNodeJs, color: '#339933' },
      { name: 'Express.js', icon: faNodeJs, color: '#000000' },
      { name: 'Python', icon: faPython, color: '#3776AB' },
      { name: 'Django', icon: faPython, color: '#092E20' },
      { name: 'PHP/Laravel', icon: faLaravel, color: '#FF2D20' },
    ]
  },
  {
    title: 'Mobile',
    skills: [
      { name: 'Flutter', icon: faMobile, color: '#02569B' },
    ]
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', icon: faDatabase, color: '#4479A1' },
      { name: 'PostgreSQL', icon: faDatabase, color: '#4169E1' },
      { name: 'MongoDB', icon: faDatabase, color: '#47A248' },
      { name: 'Supabase', icon: faDatabase, color: '#3ECF8E' },
    ]
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', icon: faAws, color: '#FF9900' },
      { name: 'Docker', icon: faDocker, color: '#2496ED' },
    ]
  },
  {
    title: 'AI/LLM & Security',
    skills: [
      { name: 'AI/LLM Systems', icon: faRobot, color: '#8b5cf6' },
      { name: 'Cybersecurity', icon: faShieldAlt, color: '#10b981' },
    ]
  }
]

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="skills" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Technologies and tools I work with to build scalable solutions
          </p>
        </motion.div>

        <div ref={ref} className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex flex-col items-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200 group"
                  >
                    <div className="mb-3 transform group-hover:scale-110 transition-transform duration-300">
                      <FontAwesomeIcon icon={skill.icon} size="2x" style={{ color: skill.color }} />
                    </div>
                    <span className="mt-2 font-semibold text-gray-800 text-center text-sm">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}