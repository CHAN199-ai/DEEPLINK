import { Link } from "wouter";
import { ArrowRight, Code2, TrendingUp, Zap, Cloud, BarChart3, Rocket, Users } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Code2,
      title: "Software Systems Design",
      description:
        "Enterprise-grade software solutions tailored to your business needs with cutting-edge architecture and scalability.",
    },
    {
      icon: TrendingUp,
      title: "Social Media Marketing",
      description:
        "Data-driven social media strategies that amplify your brand presence and drive meaningful engagement.",
    },
    {
      icon: Zap,
      title: "Digital Transformation",
      description:
        "Accelerate your digital journey with innovative solutions that streamline operations and boost efficiency.",
    },
    {
      icon: Cloud,
      title: "SaaS Solutions",
      description:
        "Cloud-based software as a service platforms designed for scalability, reliability, and seamless integration with your workflows.",
    },
  ];

  const caseStudies = [
    {
      title: "E-Commerce Platform Redesign",
      description: "Increased conversion rates by 45% through strategic UX improvements",
      category: "Software Development",
      icon: BarChart3,
      metric: "+45%",
      metricLabel: "Conversion Increase",
    },
    {
      title: "Brand Social Media Growth",
      description: "Grew follower base from 50K to 500K in 12 months with targeted campaigns",
      category: "Social Media Marketing",
      icon: Rocket,
      metric: "10x",
      metricLabel: "Follower Growth",
    },
    {
      title: "Cloud Migration Project",
      description: "Successfully migrated legacy systems to cloud infrastructure, reducing costs by 30%",
      category: "Software Development",
      icon: Users,
      metric: "-30%",
      metricLabel: "Cost Reduction",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-32 pb-16 md:pb-24 overflow-hidden">
        {/* Floating geometric shapes */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-cyan-500 rounded-full opacity-10 blur-3xl animate-float"></div>
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl animate-float-slow"></div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full font-semibold text-sm">
                ✨ Welcome to DEEPLINK
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
                Transform Your Business with <span className="gradient-text">Digital Excellence</span>
              </h1>

              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                We combine cutting-edge software development with strategic social media marketing to help your business thrive in the digital age.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold rounded-lg hover:shadow-lg transition-all duration-300 group">
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/services" className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-gray-300 text-gray-700 font-bold rounded-lg hover:border-cyan-500 hover:text-cyan-600 transition-colors">
                  Learn More
                </Link>
              </div>
            </div>

            {/* Right visual */}
            <div className="relative h-96 md:h-full min-h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-3xl transform rotate-3 animate-float-slower"></div>
              <div className="absolute inset-0 bg-gradient-to-tl from-blue-500/20 to-cyan-500/20 rounded-3xl transform -rotate-3 animate-float"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl md:text-8xl font-black gradient-text opacity-20">DL</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Core Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We deliver comprehensive solutions that drive growth and innovation across all aspects of your digital presence.
            </p>
          </div>

          <div className="grid-cols-responsive">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="card-glass group hover:scale-105 transition-transform duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Client Success Stories</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See how we've helped businesses like yours achieve remarkable results.
            </p>
          </div>

          <div className="grid-cols-responsive">
            {caseStudies.map((study, idx) => {
              const StudyIcon = study.icon;
              return (
                <div
                  key={idx}
                  className="card-glass border-l-4 border-cyan-500 hover:border-blue-500 transition-colors duration-300 relative overflow-hidden"
                >
                  {/* Background visual element */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full -mr-12 -mt-12"></div>
                  
                  <div className="relative z-10">
                    <div className="inline-block px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-xs font-semibold mb-3">
                      {study.category}
                    </div>
                    
                    {/* Metric Display */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold mb-2">{study.title}</h3>
                        <p className="text-gray-600">{study.description}</p>
                      </div>
                      <div className="flex-shrink-0 ml-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center text-white">
                          <StudyIcon className="w-8 h-8" />
                        </div>
                      </div>
                    </div>
                    
                    {/* Metric Badge */}
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="text-center">
                        <p className="text-2xl font-black gradient-text">{study.metric}</p>
                        <p className="text-sm text-gray-500 font-semibold">{study.metricLabel}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-cyan-500 to-blue-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-40 h-40 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-20 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">Ready to Transform Your Business?</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's work together to achieve your digital goals and unlock new opportunities for growth.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-cyan-600 font-bold rounded-lg hover:shadow-lg transition-all duration-300 group">
            Start Your Journey
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
