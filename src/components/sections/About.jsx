import React from 'react'
import { motion } from 'framer-motion'
import { Award, Users, Code2, Rocket } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'

const About = () => {
  return (
    <section id="about" className="section-padding bg-dark-100/50">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="About Me"
          subtitle="Who I Am"
          center={true}
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-white">
              I'm <span className="text-neon-teal">Garv Kathuria</span>
            </h3>

            <p className="text-gray-300 mb-4 leading-relaxed">
              A passionate Full Stack Developer and Computer Science student
              focused on building modern, scalable, and user-friendly web
              applications. I enjoy transforming ideas into real-world digital
              products using React, JavaScript, Tailwind CSS, Node.js, and
              modern development tools.
            </p>

            <p className="text-gray-300 mb-6 leading-relaxed">
              I love exploring new technologies, solving complex problems, and
              continuously improving my development skills. My goal is to create
              clean, efficient, and impactful applications that deliver both
              performance and great user experiences.
            </p>

            {/* Skills Highlights */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Code2 className="w-5 h-5 text-neon-teal" />
                <span className="text-sm text-gray-300">
                  React & Tailwind
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Rocket className="w-5 h-5 text-neon-teal" />
                <span className="text-sm text-gray-300">
                  Modern Web Apps
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-neon-teal" />
                <span className="text-sm text-gray-300">
                  Team Collaboration
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-neon-teal" />
                <span className="text-sm text-gray-300">
                  Continuous Learner
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Philosophy Card */}
            <div className="glass-card p-6 border-l-4 border-neon-teal">
              <h4 className="text-xl font-bold mb-3 text-white">
                My Philosophy
              </h4>

              <p className="text-gray-300 italic">
                "Technology is not just about writing code — it’s about solving
                problems, creating meaningful experiences, and continuously
                learning to build better solutions every day."
              </p>

              <div className="mt-4 flex justify-end">
                <div className="w-12 h-0.5 bg-neon-teal"></div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold text-neon-teal">15+</div>
                <div className="text-xs text-gray-400">
                  Projects Built
                </div>
              </div>

              <div className="glass-card p-4 text-center">
                <div className="text-3xl font-bold text-neon-teal">5+</div>
                <div className="text-xs text-gray-400">
                  Technologies Learned
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About