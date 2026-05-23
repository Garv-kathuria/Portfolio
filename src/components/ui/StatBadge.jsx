import React from 'react'
import { motion } from 'framer-motion'

const StatBadge = ({ value, label, icon: Icon }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="glass-card p-4 text-center group cursor-pointer"
    >
      {Icon && <Icon className="w-8 h-8 text-neon-teal mx-auto mb-2 group-hover:animate-pulse" />}
      <div className="text-2xl md:text-3xl font-bold text-white">{value}</div>
      <div className="text-xs text-gray-400 uppercase tracking-wider">{label}</div>
    </motion.div>
  )
}

export default StatBadge