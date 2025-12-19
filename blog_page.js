import GlassCard from '@/components/GlassCard'
import AnimatedSection from '@/components/AnimatedSection'
import { Calendar, Clock, ArrowRight, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function Blog() {
  const featuredPost = {
    title: 'The Future of Real Estate: Trends to Watch in 2024',
    excerpt: 'Discover the latest trends shaping the real estate industry and how top agents are adapting to stay ahead of the curve.',
    date: 'December 15, 2024',
    readTime: '8 min read',
    category: 'Industry Insights',
  }

  const blogPosts = [
    {
      title: '10 Strategies to Double Your Real Estate Income',
      excerpt: 'Proven tactics used by our top-performing agents to dramatically increase their earnings.',
      date: 'December 12, 2024',
      readTime: '6 min read',
      category: 'Career Growth',
    },
    {
      title: 'Mastering Social Media Marketing for Real Estate',
      excerpt: 'Learn how to leverage Instagram, Facebook, and TikTok to generate quality leads.',
      date: 'December 10, 2024',
      readTime: '5 min read',
      category: 'Marketing',
    },
    {
      title: 'Building a Sustainable Real Estate Business',
      excerpt: 'Essential systems and processes every successful agent needs to implement.',
      date: 'December 8, 2024',
      readTime: '7 min read',
      category: 'Business Strategy',
    },
    {
      title: 'The Psychology of Successful Negotiations',
      excerpt: 'Understanding buyer and seller psychology to close more deals at better prices.',
      date: 'December 5, 2024',
      readTime: '6 min read',
      category: 'Skills Development',
    },
    {
      title: 'Tech Tools Every Modern Agent Should Use',
      excerpt: 'A comprehensive guide to the technology stack that will streamline your business.',
      date: 'December 3, 2024',
      readTime: '9 min read',
      category: 'Technology',
    },
    {
      title: 'Creating Powerful Client Relationships',
      excerpt: 'How to build lasting connections that generate referrals and repeat business.',
      date: 'December 1, 2024',
      readTime: '5 min read',
      category: 'Client Relations',
    },
  ]

  const categories = [
    'All Posts',
    'Industry Insights',
    'Career Growth',
    'Marketing',
    'Business Strategy',
    'Skills Development',
    'Technology',
  ]

  return (
    <div className="pt-32 pb-20">
      {/* Hero Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Insights</span> & Articles
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Expert advice, industry trends, and success strategies from top-performing 
            real estate professionals
          </p>
        </div>
      </AnimatedSection>

      {/* Categories */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-6 py-2 rounded-full transition-all ${
                index === 0
                  ? 'bg-kw-red text-white'
                  : 'glass text-gray-300 hover:glass-strong'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </AnimatedSection>

      {/* Featured Post */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <GlassCard className="p-8 md:p-12">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp size={20} className="text-kw-red" />
            <span className="text-kw-red font-semibold">Featured Post</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            {featuredPost.title}
          </h2>
          <p className="text-gray-400 mb-6 text-lg">{featuredPost.excerpt}</p>
          <div className="flex flex-wrap items-center gap-4 mb-6 text-gray-400 text-sm">
            <div className="flex items-center space-x-2">
              <Calendar size={16} />
              <span>{featuredPost.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock size={16} />
              <span>{featuredPost.readTime}</span>
            </div>
            <div className="px-3 py-1 glass rounded-full text-xs">
              {featuredPost.category}
            </div>
          </div>
          <button className="group flex items-center space-x-2 text-kw-red hover:text-red-400 transition-colors font-semibold">
            <span>Read Full Article</span>
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </GlassCard>
      </AnimatedSection>

      {/* Blog Grid */}
      <AnimatedSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-3xl font-bold mb-8 text-center">Latest Articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <GlassCard key={index} className="flex flex-col h-full">
              <div className="px-3 py-1 glass-strong rounded-full text-xs text-gray-400 w-fit mb-4">
                {post.category}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{post.title}</h3>
              <p className="text-gray-400 mb-4 flex-grow">{post.excerpt}</p>
              <div className="flex items-center justify-between text-gray-500 text-sm pt-4 border-t border-white/10">
                <div className="flex items-center space-x-2">
                  <Calendar size={14} />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock size={14} />
                  <span>{post.readTime}</span>
                </div>
              </div>
              <button className="group flex items-center space-x-2 text-kw-red hover:text-red-400 transition-colors mt-4 font-semibold">
                <span>Read More</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </GlassCard>
          ))}
        </div>
      </AnimatedSection>

      {/* Newsletter CTA */}
      <AnimatedSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlassCard hover={false} className="text-center p-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Stay <span className="gradient-text">Informed</span>
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Get the latest insights, tips, and industry news delivered directly to your inbox
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 glass rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-kw-red"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-kw-red hover:bg-red-700 text-white rounded-lg transition-all duration-300 hover:scale-105 font-semibold whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </GlassCard>
      </AnimatedSection>
    </div>
  )
}