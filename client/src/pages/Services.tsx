import { Code2, TrendingUp, Zap, Users, BarChart3, Smartphone } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const softwareDevelopmentServices = [
    {
      icon: Code2,
      title: "Custom Software Development",
      description: "Tailored software solutions built from the ground up to meet your specific business requirements and scale with your growth.",
    },
    {
      icon: Smartphone,
      title: "Web & Mobile Applications",
      description: "Responsive web applications and native mobile apps that deliver exceptional user experiences across all devices.",
    },
    {
      icon: Zap,
      title: "System Architecture & Design",
      description: "Enterprise-grade system architecture designed for performance, security, and long-term maintainability.",
    },
    {
      icon: BarChart3,
      title: "API Development & Integration",
      description: "Robust APIs and seamless integrations that connect your systems and streamline business processes.",
    },
  ];

  const socialMediaServices = [
    {
      icon: TrendingUp,
      title: "Social Media Strategy",
      description: "Comprehensive strategies designed to grow your audience, increase engagement, and build brand loyalty across all platforms.",
    },
    {
      icon: Users,
      title: "Content Creation & Management",
      description: "Engaging, on-brand content that resonates with your audience and drives meaningful conversations.",
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Data-driven insights and detailed reports that show ROI and guide strategic decision-making.",
    },
    {
      icon: Zap,
      title: "Paid Social Advertising",
      description: "Targeted ad campaigns that maximize reach, conversions, and return on investment across social platforms.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive solutions across software development and social media marketing to drive your business forward.
          </p>
        </div>
      </section>

      {/* Software Development Services */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <div className="inline-block px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full font-semibold text-sm mb-4">
              💻 Software Development
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
              Enterprise Software Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl">
              From concept to deployment, we design and build scalable software systems that power your business operations and drive innovation.
            </p>
          </div>

          <div className="grid-cols-responsive">
            {softwareDevelopmentServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="card-glass group">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Media Marketing Services */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <div className="inline-block px-4 py-2 bg-coral-100 text-coral-700 rounded-full font-semibold text-sm mb-4">
              📱 Social Media Marketing
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
              Digital Marketing Excellence
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl">
              Strategic social media campaigns that amplify your brand voice, engage your audience, and deliver measurable business results.
            </p>
          </div>

          <div className="grid-cols-responsive">
            {socialMediaServices.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="card-glass group">
                  <div className="w-14 h-14 bg-gradient-to-br from-red-400 to-coral-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Our Process</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4">
            {[
              { step: 1, title: "Discovery", description: "We understand your goals, challenges, and vision" },
              { step: 2, title: "Strategy", description: "We develop a comprehensive plan tailored to your needs" },
              { step: 3, title: "Execution", description: "We build and implement with precision and expertise" },
              { step: 4, title: "Optimization", description: "We monitor, measure, and continuously improve results" },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="card-glass text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
                {item.step < 4 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-cyan-500 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss how our services can help achieve your business objectives.
          </p>
          <Link href="/contact">
            <a className="inline-block px-8 py-4 bg-white text-cyan-600 font-bold rounded-lg hover:shadow-lg transition-all duration-300">
              Schedule a Consultation
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
