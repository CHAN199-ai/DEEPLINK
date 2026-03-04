import { Link } from "wouter";
import { ArrowRight, Code2, Smartphone, Zap, BarChart3, Shield, Rocket } from "lucide-react";

export default function SoftwareDevelopment() {
  const services = [
    {
      icon: Code2,
      title: "Custom Software Development",
      description: "Bespoke software solutions built from scratch to solve your unique business challenges.",
      benefits: ["Tailored to your needs", "Scalable architecture", "Future-proof design", "Full source code ownership"],
    },
    {
      icon: Smartphone,
      title: "Web & Mobile Applications",
      description: "Responsive web apps and native mobile applications for iOS and Android.",
      benefits: ["Cross-platform compatibility", "Intuitive UI/UX", "Offline capabilities", "Real-time synchronization"],
    },
    {
      icon: Zap,
      title: "System Architecture & Design",
      description: "Enterprise-grade system design for performance, security, and scalability.",
      benefits: ["Microservices architecture", "Cloud-native design", "High availability", "Disaster recovery"],
    },
    {
      icon: BarChart3,
      title: "API Development & Integration",
      description: "Robust APIs and seamless integrations with your existing systems.",
      benefits: ["RESTful & GraphQL APIs", "Third-party integrations", "Webhook support", "API documentation"],
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Enterprise security solutions including encryption, authentication, and compliance.",
      benefits: ["GDPR compliant", "Data encryption", "Penetration testing", "Security audits"],
    },
    {
      icon: Rocket,
      title: "DevOps & Infrastructure",
      description: "Modern DevOps practices and cloud infrastructure management.",
      benefits: ["CI/CD pipelines", "Infrastructure as code", "Container orchestration", "Monitoring & logging"],
    },
  ];

  const technologies = [
    { category: "Frontend", tech: ["React", "Vue.js", "TypeScript", "Tailwind CSS"] },
    { category: "Backend", tech: ["Node.js", "Python", "Java", "Go"] },
    { category: "Databases", tech: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"] },
    { category: "Cloud", tech: ["AWS", "Google Cloud", "Azure", "Docker"] },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Custom <span className="gradient-text">Software Development</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Enterprise-grade software solutions tailored to your business needs with cutting-edge technology and best practices.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Development Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive software development services to bring your vision to life.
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

      {/* Technology Stack Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Technology Stack</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We work with the latest and most reliable technologies to build robust solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {technologies.map((tech, idx) => (
              <div key={idx} className="card-glass text-center">
                <h3 className="text-lg font-bold mb-4 text-cyan-600">{tech.category}</h3>
                <div className="space-y-2">
                  {tech.tech.map((t, tidx) => (
                    <div
                      key={tidx}
                      className="px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg text-sm font-semibold text-gray-700"
                    >
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our Development Process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "Understanding your requirements and business goals" },
              { step: "02", title: "Design", desc: "Creating architecture and UI/UX designs" },
              { step: "03", title: "Development", desc: "Building and testing your solution" },
              { step: "04", title: "Deployment", desc: "Launching and supporting your application" },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 text-white rounded-full flex items-center justify-center font-black text-xl mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
            Ready to Build Your Next Project?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's discuss your requirements and create a custom development plan tailored to your needs.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-cyan-600 font-bold rounded-lg hover:shadow-lg transition-all duration-300 group">
            Schedule a Consultation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
