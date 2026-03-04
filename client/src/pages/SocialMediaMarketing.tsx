import { Link } from "wouter";
import { ArrowRight, TrendingUp, Users, BarChart3, Zap, Target, MessageCircle } from "lucide-react";

export default function SocialMediaMarketing() {
  const services = [
    {
      icon: TrendingUp,
      title: "Social Media Strategy",
      description: "Comprehensive strategies to grow your audience, increase engagement, and build brand loyalty.",
      benefits: ["Audience analysis", "Content calendar", "Platform optimization", "Growth tracking"],
    },
    {
      icon: Users,
      title: "Content Creation & Management",
      description: "Engaging, on-brand content that resonates with your audience and drives conversations.",
      benefits: ["Professional copywriting", "Visual design", "Video production", "Community management"],
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Data-driven insights and detailed reports that show ROI and guide decisions.",
      benefits: ["Performance metrics", "Competitor analysis", "Custom dashboards", "Monthly reports"],
    },
    {
      icon: Zap,
      title: "Paid Social Advertising",
      description: "Targeted ad campaigns that maximize reach, conversions, and return on investment.",
      benefits: ["Campaign optimization", "A/B testing", "Audience targeting", "Budget management"],
    },
    {
      icon: Target,
      title: "Influencer Partnerships",
      description: "Strategic collaborations with influencers to amplify your brand message.",
      benefits: ["Influencer matching", "Campaign management", "Performance tracking", "Relationship building"],
    },
    {
      icon: MessageCircle,
      title: "Community Engagement",
      description: "Building and nurturing an engaged community around your brand.",
      benefits: ["Response management", "Community guidelines", "Event coordination", "Brand advocacy"],
    },
  ];

  const platforms = [
    { name: "Facebook", icon: "f", color: "from-blue-600 to-blue-400" },
    { name: "Instagram", icon: "📷", color: "from-pink-600 to-yellow-400" },
    { name: "LinkedIn", icon: "in", color: "from-blue-700 to-blue-500" },
    { name: "Twitter/X", icon: "𝕏", color: "from-gray-900 to-gray-700" },
    { name: "TikTok", icon: "♪", color: "from-gray-900 to-pink-600" },
    { name: "YouTube", icon: "▶", color: "from-red-600 to-red-400" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Social Media <span className="gradient-text">Marketing</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Data-driven social media strategies that amplify your brand presence and drive meaningful engagement across all platforms.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Marketing Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive social media solutions to grow your brand and connect with your audience.
            </p>
          </div>

          <div className="grid-cols-responsive">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="card-glass group hover:scale-105 transition-transform duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.benefits.map((benefit, bidx) => (
                      <li key={bidx} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Platforms We Manage</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Expert management across all major social media platforms.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {platforms.map((platform, idx) => (
              <div
                key={idx}
                className={`card-glass text-center p-6 bg-gradient-to-br ${platform.color} text-white transform hover:scale-110 transition-transform duration-300`}
              >
                <div className="text-4xl font-black mb-2">{platform.icon}</div>
                <p className="font-bold text-sm">{platform.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Results We Deliver</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { metric: "300%", label: "Average Engagement Growth", icon: "📈" },
              { metric: "50K+", label: "Followers Gained Per Client", icon: "👥" },
              { metric: "5x", label: "ROI Improvement", icon: "💰" },
            ].map((result, idx) => (
              <div key={idx} className="card-glass text-center">
                <div className="text-5xl mb-4">{result.icon}</div>
                <p className="text-3xl font-black gradient-text mb-2">{result.metric}</p>
                <p className="text-gray-600">{result.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
            Ready to Grow Your Social Presence?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's create a customized social media strategy that drives real results for your business.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-cyan-600 font-bold rounded-lg hover:shadow-lg transition-all duration-300 group">
            Start Your Campaign
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
