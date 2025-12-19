import Hero from '@/components/Hero'
import GlassCard from '@/components/GlassCard'
import AnimatedSection from '@/components/AnimatedSection'
import { TrendingUp, Users, Award, Briefcase, BookOpen, Zap } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const features = [
    {
      icon: <TrendingUp size={32} />,
      title: 'Industry-Leading Commission',
      description: 'Keep more of what you earn with our competitive commission structure and profit-sharing model.',
    },
    {
      icon: <Users size={32} />,
      title: 'Collaborative Culture',
      description: 'Join a supportive community of top-performing agents who share knowledge and celebrate success.',
    },
    {
      icon: <Award size={32} />,
      title: 'World-Class Training',
      description: 'Access cutting-edge education programs, workshops, and mentorship from industry leaders.',
    },
    {
      icon: <Briefcase size={32} />,
      title: 'Advanced Technology',
      description: 'Leverage state-of-the-art tools and platforms to streamline your business and close more deals.',
    },
    {
      icon: <BookOpen size={32} />,
      title: 'Marketing Support',
      description: 'Benefit from professional marketing resources, branding, and lead generation systems.',
    },
    {
      icon: <Zap size={32} />,
      title: 'Growth Opportunities',
      description: 'Build your own team and create unlimited income potential with our proven growth model.',
    },
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Top Producer',
      quote: 'Joining KW Southlake was the best decision of my career. The support and resources are unmatched.',
      image: '👩‍💼',
    },
    {
      name: 'Michael Chen',
      role: 'Team Leader',
      quote: 'The culture here is incredible. Everyone genuinely wants to see you succeed and grow.',
      image: '👨‍💼',
    },
    {
      name: 'Emily Rodriguez',
      role: 'New Agent',
      quote: 'As a new agent, the training and mentorship I received helped me close my first deal in just 3 weeks.',
      image: '👩',
    },
  ]

  return (
    <div>
      <Hero />

      {/* Why Choose Us Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="gradient-text">KW Southlake</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Discover what makes us the premier choice for ambitious real estate professionals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <GlassCard key={index}>
              <div className="text-kw-red mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </GlassCard>
          ))}
        </div>
      </AnimatedSection>

      {/* Testimonials Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Success <span className="gradient-text">Stories</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Hear from agents who have transformed their careers with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <GlassCard key={index}>
              <div className="text-5xl mb-4">{testimonial.image}</div>
              <p className="text-gray-300 mb-4 italic">"{testimonial.quote}"</p>
              <div className="border-t border-white/10 pt-4">
                <div className="font-bold text-white">{testimonial.name}</div>
                <div className="text-sm text-gray-400">{testimonial.role}</div>
              </div>
            </GlassCard>
          ))}
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <GlassCard className="text-center p-12" hover={false}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="gradient-text">Transform</span> Your Career?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Join hundreds of successful agents who have chosen KW Southlake as their path to success
          </p>
          <Link
            href="/join"
            className="inline-block px-8 py-4 bg-kw-red hover:bg-red-700 text-white rounded-full transition-all duration-300 hover:scale-105 font-semibold"
          >
            Schedule a Consultation
          </Link>
        </GlassCard>
      </AnimatedSection>
    </div>
  )
}