import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink } from 'lucide-react'        // this one is safe
import { FaGithub } from 'react-icons/fa'          // ✅ correct import
import SectionTitle from '../ui/SectionTitle'

const projects = [
  {
    id: 1,
    title: 'The Medics',
    category: 'Healthcare Platform',
    description: 'A comprehensive telemedicine platform connecting patients with doctors. Features video consultations, prescription management, and AI-powered symptom checker.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600',
    tech: ['React', 'Node.js', 'MongoDB', 'WebRTC'],
    color: 'from-neon-teal/20',
    liveLink: '#',
    githubLink: '#',
  },
  {
    id: 2,
    title: 'Bharat Darshan',
    category: 'Travel & Tourism',
    description: 'Virtual tour platform showcasing India\'s cultural heritage. Includes 360° views, AR experiences, and interactive maps.',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600',
    tech: ['Next.js', 'Three.js', 'Tailwind', 'GraphQL'],
    color: 'from-neon-purple/20',
    liveLink: '#',
    githubLink: '#',
  },
  {
    id: 3,
    title: 'FinTech Dashboard',
    category: 'Financial Analytics',
    description: 'Real-time financial analytics dashboard with interactive charts, portfolio tracking, and AI-driven investment insights.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600',
    tech: ['React', 'D3.js', 'Express', 'PostgreSQL'],
    color: 'from-neon-green/20',
    liveLink: '#',
    githubLink: '#',
  },
]

const Work = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  return (
    <section id="work" className="section-padding bg-dark-100/30" ref={sectionRef}>
      <div className="max-w-7xl mx-auto">
        <SectionTitle 
          title="Featured Projects" 
          subtitle="My Work"
          center={true}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative glass-card overflow-hidden cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color} via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
              </div>

              <div className="p-6">
                <span className="text-xs text-neon-teal font-mono">{project.category}</span>
                <h3 className="text-xl font-bold text-white mt-2 mb-3">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="text-xs px-2 py-1 bg-dark-300 rounded-full text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4 border-t border-white/10">
                  <a href={project.liveLink} className="text-gray-400 hover:text-neon-teal transition-colors flex items-center gap-1 text-sm">
                    Live Demo <ExternalLink size={14} />
                  </a>
                  <a href={project.githubLink} className="text-gray-400 hover:text-neon-teal transition-colors flex items-center gap-1 text-sm">
                    Code <FaGithub size={14} />
                  </a>
                </div>
              </div>

              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="absolute inset-0 bg-neon-teal/5 blur-xl"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work