import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Send,
  Mail,
  Phone,
  MapPin,
  User,
  MessageSquare,
  Rocket,
} from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    // Handle form submission here
    console.log('Form submitted:', formData)

    setIsSubmitted(true)

    setTimeout(() => {
      setIsSubmitted(false)
    }, 3000)

    setFormData({
      name: '',
      email: '',
      message: '',
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Let's Connect"
          subtitle="Get In Touch"
          center={true}
        />

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card p-8">
              <h3 className="text-2xl font-bold text-white mb-6">
                Let’s build something amazing together
              </h3>

              <p className="text-gray-300 mb-8 leading-relaxed">
                I’m always open to discussing new projects, collaboration
                opportunities, freelance work, or innovative ideas related to
                web development, software engineering, and modern digital
                experiences.
              </p>

              <div className="space-y-5">
                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-neon-teal/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-neon-teal" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <span className="text-gray-300">
                      garvkathuriaa@gmail.com
                    </span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-neon-teal/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-neon-teal" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <span className="text-gray-300">
                      +91 8684026907
                    </span>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-neon-teal/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-neon-teal" />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Location</p>
                    <span className="text-gray-300">
                      Ghaziabad Uttar Pradesh, India
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8">
              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-mono text-neon-teal mb-2">
                    Name
                  </label>

                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full bg-dark-300 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neon-teal focus:ring-1 focus:ring-neon-teal transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-mono text-neon-teal mb-2">
                    Email
                  </label>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full bg-dark-300 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neon-teal focus:ring-1 focus:ring-neon-teal transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-mono text-neon-teal mb-2">
                    Message
                  </label>

                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 w-5 h-5 text-gray-500" />

                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      placeholder="Tell me about your project..."
                      className="w-full bg-dark-300 border border-white/10 rounded-lg py-3 pl-10 pr-4 text-white focus:outline-none focus:border-neon-teal focus:ring-1 focus:ring-neon-teal transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-neon-teal to-neon-purple text-dark font-semibold rounded-lg hover:shadow-[0_0_25px_rgba(0,243,255,0.5)] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Send Message <Send size={18} />
                </motion.button>

                {/* Success Message */}
                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-neon-green text-sm"
                  >
                    Message sent successfully! I’ll get back to you soon.
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>

        {/* Floating Rocket */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: 'easeInOut',
          }}
          className="hidden lg:block absolute bottom-20 right-10 opacity-20 pointer-events-none"
        >
          <Rocket className="w-32 h-32 text-neon-teal" />
        </motion.div>
      </div>
    </section>
  )
}

export default Contact