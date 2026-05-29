'use client'

import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter, FaInstagram } from 'react-icons/fa'
import { FiMapPin, FiPhone } from 'react-icons/fi'
import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Tayyab.dev
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Full-Stack Software Engineer specializing in building exceptional digital experiences with modern technologies.
            </p>
            <div className="flex gap-4 pt-2">
              <a
                href="https://github.com/syedtayab321"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                aria-label="GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://linkedin.com/in/tayyab-hussain-shah-485a0222b"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="mailto:tayabsajid5@gmail.com"
                className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                aria-label="Email"
              >
                <FaEnvelope size={18} />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <FaTwitter size={18} />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-200 text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Technologies</h4>
            <ul className="space-y-2">
              {['React/Next.js', 'Node.js/Python', 'Django/NestJS', 'Flutter', 'AWS/DevOps', 'AI/LLM Systems'].map((tech) => (
                <li key={tech}>
                  <span className="text-gray-400 text-sm">{tech}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Get In Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <FiMapPin className="text-blue-400 flex-shrink-0" size={18} />
                <span>Islamabad, Pakistan</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <FiPhone className="text-blue-400 flex-shrink-0" size={18} />
                <a href="tel:+9234567890" className="hover:text-blue-400 transition-colors">
                  +92 316 0854 067</a>
              </div>
              <div className="flex items-center gap-3 text-gray-400 text-sm">
                <FaEnvelope className="text-blue-400 flex-shrink-0" size={18} />
                <a href="mailto:tayabsajid5@gmail.com" className="hover:text-blue-400 transition-colors break-all">
                  tayabsajid5@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              &copy; {currentYear} Tayyab Hussain Shah. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="#" className="text-gray-500 hover:text-blue-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-gray-500 hover:text-blue-400 transition-colors">
                Terms of Service
              </Link>
              <Link href="#contact" className="text-gray-500 hover:text-blue-400 transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}