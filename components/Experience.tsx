'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, GraduationCap } from 'lucide-react'

const experiences = [
  {
    title: 'Software Engineer',
    company: 'mimAR NSTP NUST Islamabad',
    period: 'June 2025 – March 2026',
    description: [
      'Designed and developed scalable software solutions across mobile, web, and cloud platforms',
      'Engineered real-time systems using Firebase and RESTful APIs, improving data synchronization by 35%',
      'Implemented secure authentication and authorization using JWT and OAuth',
      'Designed AI-powered systems using LLMs with RAG pipelines and FastAPI'
    ]
  },
  {
    title: 'Full Stack Engineer (Contract)',
    company: 'Mecarvi Technologies USA (Remote)',
    period: 'Jan 2024 – June 2025',
    description: [
      'Built enterprise-grade applications for international clients',
      'Designed scalable backend systems and database schemas',
      'Containerized applications using Docker and deployed on cloud infrastructure',
      'Automated testing and CI/CD workflows for reliable releases'
    ]
  },
  {
    title: 'Mobile Application Developer',
    company: 'First Light Dubai UAE (Remote)',
    period: 'May 2024 – Nov 2024',
    description: [
      'Developed cross-platform applications focusing on scalability and performance',
      'Integrated real-time cloud services and APIs',
      'Built secure backend communication systems',
      'Improved UX and performance, increasing user retention by 20%'
    ]
  },
  {
    title: 'Full Stack Engineer',
    company: 'CsEra Pvt Ltd (Remote)',
    period: 'June 2023 – Feb 2024',
    description: [
      'Developed scalable web applications using modern technologies',
      'Designed microservices-based architectures',
      'Deployed applications on AWS ensuring 99%+ uptime',
      'Implemented CI/CD pipelines for streamlined releases'
    ]
  }
]

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="experience" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Work Experience
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            My professional journey and experience in software engineering
          </p>
        </motion.div>

        <div ref={ref} className="relative max-w-4xl mx-auto">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 to-purple-600 hidden md:block"></div>
          
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative mb-12 ml-0 md:ml-16"
            >
              <div className="absolute left-0 -ml-2 md:-left-20">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Briefcase size={22} className="text-white" />
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 ml-8 md:ml-0 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-900">{exp.title}</h3>
                <p className="text-blue-600 font-semibold mt-1">{exp.company}</p>
                <p className="text-sm text-gray-500 mb-3">{exp.period}</p>
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Education
          </h3>
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <GraduationCap size={22} className="text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-gray-900">Bachelor of Science in Software Engineering</h4>
                  <p className="text-blue-600 font-semibold mt-1">University of Poonch Rawalakot, AJK, Pakistan</p>
                  <p className="text-sm text-gray-500 mt-1">Oct 2020 – Oct 2024</p>
                  <p className="text-gray-700 mt-3 text-sm">
                    Completed comprehensive software engineering program with focus on modern development practices, algorithms, and system design.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}