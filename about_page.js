import GlassCard from '@/components/GlassCard'
import AnimatedSection from '@/components/AnimatedSection'
import { Target, Heart, Lightbulb, Shield } from 'lucide-react'

export default function About() {
  const values = [
    {
      icon: <Target size={40} />,
      title: 'Excellence',
      description: 'We strive for excellence in every interaction, transaction, and relationship.',
    },
    {
      icon: <Heart size={40} />,
      title: 'Integrity',
      description: 'We operate with honesty, transparency, and ethical standards in all we do.',
    },
    {
      icon: <Lightbulb size={40} />,
      title: 'Innovation',
      description: 'We embrace cutting-edge technology and progressive thinking to stay ahead.',
    },
    {
      icon: <Shield size={40} />,
      title: 'Community',
      description: 'We believe in giving back and making a positive impact in our community.',
    },
  ]

  const milestones = [
    { year: '2008', event: 'KW Southlake Founded' },
    { year: '2012', event: 'Reached 100+ Agents' },
    { year: '2016', event: '$500M Sales Volume' },
    { year: '2020', event: 'Expanded to Luxury Division' },
    { year: '2023', event: '$2B+ Total Sales Volume' },
    { year: '2024', event: '500+ Active Agents' },
  ]

  return (
    <div className="pt-32 pb-20">
      {/* Hero Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="gradient-text">KW Southlake</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We're not just a real estate company—we're a community of driven professionals 
            committed to excellence, innovation, and changing lives through real estate.
          </p>
        </div>
      </AnimatedSection>

      {/* Story Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-400">
              <p>
                Founded in 2008, Keller Williams Southlake has grown from a small team of 
                dedicated agents to one of the most successful real estate offices in the DFW metroplex.
              </p>
              <p>
                Our success is built on a simple philosophy: put agents first. When we invest in 
                our agents' success through training, technology, and support, everyone wins—our 
                agents, their clients, and the community.
              </p>
              <p>
                Today, we're proud to serve the Southlake area with over 500 agents who have 
                collectively generated billions in sales volume. But more importantly, we've 
                helped thousands of families find their dream homes and built lasting relationships 
                that extend far beyond transactions.
              </p>
            </div>
          </div>
          <GlassCard className="p-8">
            <div className="space-y-6">
              <div>
                <div className="text-4xl font-bold gradient-text mb-2">500+</div>
                <div className="text-gray-400">Professional Agents</div>
              </div>
              <div>
                <div className="text-4xl font-bold gradient-text mb-2">$2B+</div>
                <div className="text-gray-400">Annual Sales Volume</div>
              </div>
              <div>
                <div className="text-4xl font-bold gradient-text mb-2">15+</div>
                <div className="text-gray-400">Years of Excellence</div>
              </div>
              <div>
                <div className="text-4xl font-bold gradient-text mb-2">98%</div>
                <div className="text-gray-400">Client Satisfaction</div>
              </div>
            </div>
          </GlassCard>
        </div>
      </AnimatedSection>

      {/* Values Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Values</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <GlassCard key={index} className="text-center">
              <div className="text-kw-red mb-4 flex justify-center">{value.icon}</div>
              <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
              <p className="text-gray-400">{value.description}</p>
            </GlassCard>
          ))}
        </div>
      </AnimatedSection>

      {/* Timeline Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Key milestones in our growth and success
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {milestones.map((milestone, index) => (
            <GlassCard key={index} className="text-center">
              <div className="text-2xl font-bold gradient-text mb-2">{milestone.year}</div>
              <div className="text-sm text-gray-400">{milestone.event}</div>
            </GlassCard>
          ))}
        </div>
      </AnimatedSection>

      {/* Leadership Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlassCard className="text-center p-12" hover={false}>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Meet Our <span className="gradient-text">Leadership</span>
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Our experienced leadership team is dedicated to your success and committed to 
            maintaining our position as the premier real estate office in Southlake.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { name: 'John Smith', role: 'Market Center Administrator', emoji: '👔' },
              { name: 'Lisa Anderson', role: 'Team Leader', emoji: '👩‍💼' },
              { name: 'David Park', role: 'Director of Training', emoji: '👨‍🏫' },
            ].map((leader, index) => (
              <div key={index} className="glass rounded-xl p-6 hover:glass-strong transition-all">
                <div className="text-6xl mb-4">{leader.emoji}</div>
                <div className="font-bold text-white text-lg">{leader.name}</div>
                <div className="text-sm text-gray-400">{leader.role}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </AnimatedSection>
    </div>
  )
}