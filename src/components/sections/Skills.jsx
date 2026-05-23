// src/components/sections/Skills.jsx

import React from 'react'
import { motion } from 'framer-motion'

import {
  SiReact,
  SiNodedotjs,
  SiTailwindcss,
  SiJavascript,
  SiPython,
  SiExpress,
  SiBootstrap,
  SiLeaflet,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiFigma,
  SiEclipseide,
} from 'react-icons/si'

import { VscVscode } from 'react-icons/vsc'

import {
  FaJava,
  FaCode,
} from 'react-icons/fa'

import SectionTitle from '../ui/SectionTitle'

const skills = [
  // Languages
  {
    name: 'Java',
    icon: FaJava,
    color: '#007396',
  },

  {
    name: 'Python',
    icon: SiPython,
    color: '#3776AB',
  },

  {
    name: 'JavaScript',
    icon: SiJavascript,
    color: '#F7DF1E',
  },

  {
    name: 'C',
    icon: FaCode,
    color: '#A8B9CC',
  },

  // Frontend
  {
    name: 'React.js',
    icon: SiReact,
    color: '#61DAFB',
  },

  {
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    color: '#06B6D4',
  },

  {
    name: 'Bootstrap',
    icon: SiBootstrap,
    color: '#7952B3',
  },

  // Backend
  {
    name: 'Node.js',
    icon: SiNodedotjs,
    color: '#339933',
  },

  {
    name: 'Express.js',
    icon: SiExpress,
    color: '#FFFFFF',
  },

  // Maps
  {
    name: 'Leaflet.js',
    icon: SiLeaflet,
    color: '#199900',
  },

  // Databases
  {
    name: 'MongoDB',
    icon: SiMongodb,
    color: '#47A248',
  },

  {
    name: 'MySQL',
    icon: SiMysql,
    color: '#4479A1',
  },

  // Tools
  {
    name: 'Git',
    icon: SiGit,
    color: '#F05032',
  },

  {
    name: 'GitHub',
    icon: SiGithub,
    color: '#FFFFFF',
  },

  {
    name: 'VS Code',
    icon: VscVscode,
    color: '#007ACC',
  },

  {
    name: 'Figma',
    icon: SiFigma,
    color: '#F24E1E',
  },

  {
    name: 'Eclipse',
    icon: SiEclipseide,
    color: '#2C2255',
  },
]

const Skills = () => {
  return (
    <section
      id="skills"
      className="section-padding overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Technical Skills"
          subtitle="What I Use"
          center={true}
        />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          I build responsive and scalable web applications using
          modern frontend, backend, and development technologies.
        </motion.p>

        {/* Row 1 */}
        <div className="relative flex overflow-hidden py-8">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: 'linear',
            }}
            className="flex whitespace-nowrap"
          >
            {[...skills, ...skills].map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{
                  scale: 1.1,
                  y: -5,
                }}
                className="mx-4 flex flex-col items-center gap-3 glass-card px-5 py-4 min-w-[130px]"
              >
                <skill.icon
                  className="w-12 h-12 md:w-14 md:h-14"
                  style={{ color: skill.color }}
                />

                <span className="text-sm text-gray-300 font-medium">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="relative flex overflow-hidden py-8">
          <motion.div
            animate={{ x: ['-50%', '0%'] }}
            transition={{
              repeat: Infinity,
              duration: 20,
              ease: 'linear',
            }}
            className="flex whitespace-nowrap"
          >
            {[...skills, ...skills]
              .reverse()
              .map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{
                    scale: 1.1,
                    y: -5,
                  }}
                  className="mx-4 flex flex-col items-center gap-3 glass-card px-5 py-4 min-w-[130px]"
                >
                  <skill.icon
                    className="w-12 h-12 md:w-14 md:h-14"
                    style={{ color: skill.color }}
                  />

                  <span className="text-sm text-gray-300 font-medium">
                    {skill.name}
                  </span>
                </motion.div>
              ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Skills