import GlassCard from '@/components/GlassCard'
import AnimatedSection from '@/components/AnimatedSection'
import {
  Calculator,
  FileText,
  TrendingUp,
  Users,
  BarChart,
  Smartphone,
  Globe,
  Database,
  MessageSquare,
  Video,
  Camera,
  PieChart,
} from 'lucide-react'

export default function Tools() {
  const toolCategories = [
    {
      title: 'Financial Tools',
      icon: <Calculator size={32} />,
      tools: [
        {
          name: 'Mortgage Calculator',
          description: 'Help clients calculate monthly payments and affordability',
          icon: <Calculator size={24} />,
        },
        {
          name: 'Commission Calculator',
          description: 'Instantly calculate your earnings on any transaction',
          icon: <PieChart size={24} />,
        },
        {
          name: 'Investment Analysis',
          description: 'Analyze ROI on investment properties',
          icon: <TrendingUp size={24} />,
        },
      ],
    },
    {
      title: 'Marketing & Lead Generation',
      icon: <Users size={32} />,
      tools: [
        {
          name: 'CRM Platform',
          description: 'Manage contacts, leads, and follow-ups efficiently',
          icon: <Database size={24} />,
        },
        {
          name: 'Social Media Manager',
          description: 'Schedule and track your social media presence',
          icon: <Smartphone size={24} />,
        },
        {
          name: 'Email Campaigns',
          description: 'Professional email marketing templates and automation',
          icon: <MessageSquare size={24} />,
        },
      ],
    },
    {
      title: 'Property Marketing',
      icon: <Camera size={32} />,
      tools: [
        {
          name: 'Virtual Tour Creator',
          description: 'Create immersive 3D property tours',
          icon: <Video size={24} />,
        },
        {
          name: 'Listing Presentation Builder',
          description: 'Professional presentation templates for listings',
          icon: <FileText size={24} />,
        },
        {
          name: 'Property Website Generator',
          description: 'Custom websites for your premium listings',
          icon: <Globe size={24} />,
        },
      ],
    },
    {
      title: 'Market Analysis',
      icon: <BarChart size={32} />,
      tools: [
        {
          name: 'Comparative Market Analysis',
          description: 'Generate professional CMA reports instantly',
          icon: <BarChart size={24} />,
        },
        {
          name: 'Market Trends Dashboard',
          description: 'Real-time market data and trends for your area',
          icon: <TrendingUp size={24} />,
        },
        {
          name: 'Property Valuation Tool',
          description: 'Accurate property value estimates',
          icon: <Calculator size={24} />,
        },
      ],
    },
  ]

  const features = [
    {
      title: 'Cloud-Based Access',
      description: 'Access your tools anywhere, anytime from any device',
    },
    {
      title: 'Regular Updates',
      description: 'Always have the latest features and market data',
    },
    {
      title: 'Training & Support',
      description: 'Comprehensive training on all tools and ongoing support',
    },
    {
      title: 'Integration',
      description: 'Seamlessly integrates with your existing workflow',
    },
  ]

  return (
    <div className="pt-32 pb-20">
      {/* Hero Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Agent <span className="gradient-text">Tools</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Access our comprehensive suite of cutting-edge tools designed to streamline 
            your workflow, enhance client service, and grow your business
          </p>
        </div>
      </AnimatedSection>

      {/* Features Overview */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <GlassCard key={index} className="text-center">
              <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm">{feature.description}</p>
            </GlassCard>
          ))}
        </div>
      </AnimatedSection>

      {/* Tool Categories */}
      {toolCategories.map((category, categoryIndex) => (
        <AnimatedSection
          key={categoryIndex}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20"
        >
          <div className="flex items-center space-x-3 mb-8">
            <div className="text-kw-red">{category.icon}</div>
            <h2 className="text-3xl font-bold">{category.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {category.tools.map((tool, toolIndex) => (
              <GlassCard key={toolIndex}>
                <div className="text-kw-red mb-4">{tool.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{tool.name}</h3>
                <p className="text-gray-400 mb-6">{tool.description}</p>
                <button className="w-full px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-all duration-300 font-semibold">
                  Launch Tool
                </button>
              </GlassCard>
            ))}
          </div>
        </AnimatedSection>
      ))}

      {/* Technology Stack */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <GlassCard hover={false} className="p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powered by <span className="gradient-text">Technology</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our platform leverages the latest technology to give you a competitive advantage
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              'AI-Powered Analytics',
              'Real-Time Data Sync',
              'Mobile Optimization',
              'Cloud Storage',
              'Advanced Security',
              'API Integrations',
              'Automated Workflows',
              '24/7 Availability',
            ].map((tech, index) => (
              <div
                key={index}
                className="glass rounded-xl p-4 text-center hover:glass-strong transition-all"
              >
                <span className="text-gray-300 text-sm">{tech}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlassCard hover={false} className="text-center p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to <span className="gradient-text">Elevate</span> Your Business?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Join KW Southlake today and get instant access to all our premium tools and resources
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-kw-red hover:bg-red-700 text-white rounded-full transition-all duration-300 hover:scale-105 font-semibold">
              Schedule a Demo
            </button>
            <button className="px-8 py-4 glass hover:glass-strong text-white rounded-full transition-all duration-300 hover:scale-105 font-semibold">
              View All Features
            </button>
          </div>
        </GlassCard>
      </AnimatedSection>
    </div>
  )
}