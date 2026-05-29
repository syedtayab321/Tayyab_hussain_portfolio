'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { User, Code2, Cloud, Shield, Award, Briefcase } from 'lucide-react'

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const facts = [
    { label: 'Experience', value: '4+ Years', icon: <Briefcase size={18} /> },
    { label: 'Projects Completed', value: '50+', icon: <Code2 size={18} /> },
    { label: 'Happy Clients', value: '30+', icon: <Award size={18} /> },
    { label: 'Technologies', value: '30+', icon: <Cloud size={18} /> },
  ]

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Get to know me better and discover my journey in software engineering
          </p>
        </motion.div>

        <div ref={ref} className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <User size={20} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Who Am I?</h3>
            </div>
            
            <p className="text-gray-700 leading-relaxed">
              I'm a passionate Software Engineer with 4+ years of experience in designing, developing, and deploying scalable software solutions across web, mobile, cloud, and DevOps domains. My expertise spans full-stack development, cloud-native architectures, AI/LLM systems, and cybersecurity.
            </p>
            
            <p className="text-gray-700 leading-relaxed">
              I specialize in building high-performance applications using modern frameworks like React, Next.js, Node.js, Python/Django, and Flutter. I'm equally comfortable working on frontend, backend, cloud infrastructure, and security aspects of software development.
            </p>
            
            <p className="text-gray-700 leading-relaxed">
              I've successfully delivered 15+ full-stack solutions for international clients through freelance platforms, maintaining a 5-star satisfaction rating. My experience spans enterprise software, fintech, logistics, geospatial systems, and data-driven platforms.
            </p>

            <div className="flex gap-4 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-sm text-gray-600">Full-Stack Developer</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                <span className="text-sm text-gray-600">Cloud Architect</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                <span className="text-sm text-gray-600">DevOps Engineer</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Shield size={20} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Quick Facts</h3>
            </div>

            <div className="grid gap-4">
              {facts.map((fact, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="group bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-200"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <div className="text-blue-600">{fact.icon}</div>
                      </div>
                      <span className="font-semibold text-gray-800">{fact.label}</span>
                    </div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {fact.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100 mt-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <Award size={20} className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">5-Star Rating</h4>
                  <p className="text-sm text-gray-600">
                    Consistently maintained 5-star satisfaction rating across all freelance projects
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}