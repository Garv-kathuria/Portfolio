import React from 'react'

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
} from 'react-icons/fa'

import { motion } from 'framer-motion'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-dark-200/30 py-8 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-neon-teal/5 via-transparent to-neon-purple/5"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Left Side */}
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-white mb-1">
              <span className="text-neon-teal">GK</span> Portfolio
            </h2>

            <p className="text-gray-400 text-sm">
              Building modern web experiences with creativity & code.
            </p>

            <p className="text-gray-500 text-xs mt-2">
              © {currentYear} Garv Kathuria. All rights reserved.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5">
            {/* GitHub */}
            <motion.a
              whileHover={{ scale: 1.15, y: -3 }}
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full border border-white/10 bg-dark-300 flex items-center justify-center text-gray-400 hover:text-neon-teal hover:border-neon-teal/40 transition-all duration-300"
            >
              <FaGithub size={20} />
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              whileHover={{ scale: 1.15, y: -3 }}
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full border border-white/10 bg-dark-300 flex items-center justify-center text-gray-400 hover:text-neon-teal hover:border-neon-teal/40 transition-all duration-300"
            >
              <FaLinkedin size={20} />
            </motion.a>

            {/* Instagram */}
            <motion.a
              whileHover={{ scale: 1.15, y: -3 }}
              href="https://instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full border border-white/10 bg-dark-300 flex items-center justify-center text-gray-400 hover:text-neon-teal hover:border-neon-teal/40 transition-all duration-300"
            >
              <FaInstagram size={20} />
            </motion.a>

            {/* Email */}
            <motion.a
              whileHover={{ scale: 1.15, y: -3 }}
              href="mailto:garvkathuria.dev@gmail.com"
              className="w-11 h-11 rounded-full border border-white/10 bg-dark-300 flex items-center justify-center text-gray-400 hover:text-neon-teal hover:border-neon-teal/40 transition-all duration-300"
            >
              <FaEnvelope size={20} />
            </motion.a>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-8 pt-4 border-t border-white/5 text-center">
          <p className="text-xs text-gray-500">
            Designed & Developed with ❤️ using React, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer