'use client'

import { useState } from 'react'
import GlassCard from '@/components/GlassCard'
import AnimatedSection from '@/components/AnimatedSection'
import { CheckCircle, User, Mail, Phone, MessageSquare, Send } from 'lucide-react'

export default function Join() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission logic here
    alert('Thank you for your interest! We will contact you soon.')
    setFormData({ name: '', email: '', phone: '', experience: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const benefits = [
    'Industry-leading commission splits',
    'Comprehensive training programs',
    'State-of-the-art technology platform',
    'Personal coaching and mentorship',
    'Marketing and lead generation support',
    'Profit sharing opportunities',
    'Flexible work environment',
    'Team building opportunities',
  ]

  const careerPaths = [
    {
      title: 'New Agent',
      description: 'Perfect for those starting their real estate career',
      features: [
        'Complete licensing support',
        'Intensive training program',
        'Dedicated mentor assignment',
        'Lead generation assistance',
      ],
    },
    {
      title: 'Experienced Agent',
      description: 'For established agents ready to grow',
      features: [
        'Advanced tools and technology',
        'Marketing resources',
        'Transaction coordination',
        'Profit sharing eligibility',
      ],
    },
    {
      title: 'Team Leader',
      description: 'Build and lead your own team',
      features: [
        'Unlimited team growth',
        'Additional revenue streams',
        'Leadership training',
        'Office support staff',
      ],
    },
  ]

  return (
    <div className="pt-32 pb-20">
      {/* Hero Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Join <span className="gradient-text">Our Team</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Take the next step in your real estate career. Whether you're just starting out 
            or looking to take your business to the next level, we have the resources and 
            support to help you succeed.
          </p>
        </div>
      </AnimatedSection>

      {/* Career Paths */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Choose Your Path</h2>
          <p className="text-gray-400">Multiple career opportunities designed for your success</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {careerPaths.map((path, index) => (
            <GlassCard key={index}>
              <h3 className="text-2xl font-bold text-white mb-2">{path.title}</h3>
              <p className="text-gray-400 mb-6">{path.description}</p>
              <ul className="space-y-3">
                {path.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start space-x-2">
                    <CheckCircle size={20} className="text-kw-red flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </AnimatedSection>

      {/* Benefits Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Why Agents <span className="gradient-text">Choose Us</span>
          </h2>
          <p className="text-gray-400">Benefits that make a real difference in your career</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center space-x-3 glass rounded-xl p-4">
              <CheckCircle size={24} className="text-kw-red flex-shrink-0" />
              <span className="text-gray-300">{benefit}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* Contact Form */}
      <AnimatedSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlassCard hover={false} className="p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-4">Start Your Journey</h2>
            <p className="text-gray-400">
              Fill out the form below and one of our team leaders will contact you within 24 hours
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-300 mb-2 flex items-center space-x-2">
                <User size={18} />
                <span>Full Name *</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 glass rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-kw-red"
                placeholder="John Doe"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2 flex items-center space-x-2">
                  <Mail size={18} />
                  <span>Email *</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 glass rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-kw-red"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-gray-300 mb-2 flex items-center space-x-2">
                  <Phone size={18} />
                  <span>Phone *</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 glass rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-kw-red"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>

            <div>
              <label htmlFor="experience" className="block text-gray-300 mb-2">
                Experience Level *
              </label>
              <select
                id="experience"
                name="experience"
                required
                value={formData.experience}
                onChange={handleChange}
                className="w-full px-4 py-3 glass rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-kw-red"
              >
                <option value="">Select your experience level</option>
                <option value="new">New to Real Estate</option>
                <option value="0-2">0-2 Years Experience</option>
                <option value="3-5">3-5 Years Experience</option>
                <option value="5+">5+ Years Experience</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-300 mb-2 flex items-center space-x-2">
                <MessageSquare size={18} />
                <span>Tell Us About Your Goals</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 glass rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-kw-red"
                placeholder="Share your career goals and what you're looking for..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-8 py-4 bg-kw-red hover:bg-red-700 text-white rounded-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2 font-semibold"
            >
              <span>Submit Application</span>
              <Send size={20} />
            </button>
          </form>
        </GlassCard>
      </AnimatedSection>
    </div>
  )
}