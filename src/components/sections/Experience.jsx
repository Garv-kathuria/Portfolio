import React, { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import {
  Briefcase,
  Award,
  Calendar,
  Code2,
  Rocket,
} from 'lucide-react'

import SectionTitle from '../ui/SectionTitle'

const experiences = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'Personal & Freelance Projects',
    period: '2024 - Present',
    description:
      'Building modern responsive web applications using React, Tailwind CSS, Framer Motion, and Vite with focus on UI/UX and performance.',
    icon: Code2,
  },

  {
    id: 2,
    title: 'Full Stack Development Learning',
    company: 'Self Learning Journey',
    period: '2023 - Present',
    description:
      'Learning and working with Node.js, Express.js, MongoDB, APIs, authentication systems, and deployment platforms like Vercel.',
    icon: Briefcase,
  },

  {
    id: 3,
    title: 'Portfolio & UI Projects',
    company: 'Independent Projects',
    period: '2024',
    description:
      'Designed and developed futuristic portfolio websites, animated interfaces, and interactive components with clean architecture.',
    icon: Rocket,
  },

  {
    id: 4,
    title: 'Technical Exploration',
    company: 'Computer Science Student',
    period: '2022 - Present',
    description:
      'Exploring Data Structures, Web Technologies, GitHub workflows, deployment pipelines, and modern software development practices.',
    icon: Award,
  },
]

const Experience = () => {
  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      id="experience"
      className="section-padding overflow-hidden"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Experience & Journey"
          subtitle="My Growth"
          center={true}
        />

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Timeline Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-neon-teal to-transparent transform -translate-y-1/2"></div>

          {/* Cards */}
          <div className="flex overflow-x-auto hide-scrollbar pb-8">
            <div className="flex gap-12 md:gap-20 px-4">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="relative flex-shrink-0 w-72 md:w-80"
                >
                  {/* Timeline Node */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -mt-6">
                    <div className="w-4 h-4 bg-neon-teal rounded-full shadow-[0_0_15px_rgba(0,243,255,0.8)]"></div>
                  </div>

                  {/* Card */}
                  <div className="glass-card p-6 mt-8 hover:scale-[1.02] transition-all duration-300">
                    <div className="flex items-center gap-3 mb-3">
                      <exp.icon className="w-5 h-5 text-neon-teal" />

                      <h3 className="text-lg font-bold text-white">
                        {exp.title}
                      </h3>
                    </div>

                    <p className="text-neon-teal text-sm font-mono mb-1">
                      {exp.company}
                    </p>

                    <div className="flex items-center gap-1 text-gray-400 text-xs mb-3">
                      <Calendar size={12} />
                      <span>{exp.period}</span>
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience