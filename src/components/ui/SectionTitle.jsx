import React from 'react'
import { motion } from 'framer-motion'

const SectionTitle = ({ title, subtitle, center = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${center ? 'text-center' : 'text-left'}`}
    >
      {subtitle && (
        <span className="text-neon-teal text-sm uppercase tracking-wider font-mono">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-5xl font-bold mt-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
        {title}
      </h2>
      <div className={`w-20 h-0.5 bg-neon-teal mt-4 ${center ? 'mx-auto' : ''}`}></div>
    </motion.div>
  )
}

export default SectionTitle