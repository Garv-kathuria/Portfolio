import React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  Code2,
  Sparkles,
  Zap,
  Rocket,
} from 'lucide-react'

import StatBadge from '../ui/StatBadge'

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden section-padding py-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-teal/5 via-transparent to-neon-purple/5"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-neon-teal/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* Main Container - Full Width Stack */}
      <div className="max-w-7xl mx-auto relative z-10 w-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center gap-16 md:gap-20">
        
        {/* Top Row: Text (Left) and Image (Right) */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Text Content - Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 text-center md:text-left w-full"
          >
            {/* Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-neon-teal via-white to-neon-purple bg-clip-text text-transparent">
                Full Stack
              </span>
              <br />
              <span className="text-white">
                Developer &
              </span>
              <br />
              <span className="glow-text text-neon-teal">
                Problem Solver
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed mx-auto md:mx-0">
              I build modern, responsive, and high-performance web applications
              using React, Tailwind CSS, Node.js, and cutting-edge web
              technologies with a focus on clean UI, scalability, and user
              experience.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#work"
                className="px-8 py-3 bg-neon-teal text-black font-semibold rounded-full hover:shadow-[0_0_25px_rgba(0,243,255,0.5)] transition-all duration-300"
              >
                View My Work
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="px-8 py-3 border border-neon-teal text-neon-teal rounded-full hover:bg-neon-teal/10 transition-all duration-300"
              >
                Let&apos;s Connect
              </motion.a>
            </div>
          </motion.div>

          {/* Profile Image & Badge - Right (Smaller Circular Image) */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="flex-shrink-0 flex flex-col items-center"
          >
            {/* Image Container - Reduced sizes for w and h */}
            <div className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 mx-auto rounded-full border-4 border-neon-teal shadow-[0_0_30px_rgba(0,243,255,0.5)] overflow-hidden">
              <img
                src="https://ui-avatars.com/api/?background=0a0a0f&color=00f3ff&size=512&name=GK"
                alt="Garv Kathuria"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            
            {/* Availability Badge - Moved here below the image */}
            <div className="mt-8 inline-flex items-center gap-2 bg-neon-teal/10 backdrop-blur-sm rounded-full px-4 py-1.5 border border-neon-teal/30">
              <Sparkles className="w-4 h-4 text-neon-teal" />
              <span className="text-sm text-neon-teal font-mono">
                Open to Opportunities
              </span>
            </div>
          </motion.div>

        </div>

        {/* Bottom Cards - Taking entire width space */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full mt-4"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 w-full">
            <StatBadge
              value="10+"
              label="Projects Built"
              icon={Code2}
            />
            <StatBadge
              value="5+"
              label="Technologies"
              icon={Zap}
            />
            <StatBadge
              value="100%"
              label="Learning Mindset"
              icon={Rocket}
            />
            <StatBadge
              value="24/7"
              label="Passion For Coding"
              icon={Sparkles}
            />
          </div>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 hidden md:block"
      >
        <a href="#about" className="text-gray-400 hover:text-neon-teal transition-colors">
          <ArrowDown className="w-6 h-6" />
        </a>
      </motion.div>
    </section>
  )
}

export default Hero