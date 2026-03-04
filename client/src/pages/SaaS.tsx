import { Link } from "wouter";
import { ArrowRight, Cloud, BarChart3, Lock, Zap, Users, TrendingUp } from "lucide-react";

export default function SaaS() {
  const saasSolutions = [
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "Scalable, reliable cloud-based infrastructure designed for enterprise-grade performance and uptime.",
      features: ["99.9% Uptime SLA", "Auto-scaling", "Global CDN", "Disaster Recovery"],
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Real-time analytics and reporting platform to track key metrics and drive data-driven decisions.",
      features: ["Real-time Dashboards", "Custom Reports", "Data Visualization", "API Access"],
    },
    {
      icon: Lock,
      title: "Security Suite",
      description: "Comprehensive security solutions including encryption, access control, and threat detection.",
      features: ["End-to-End Encryption", "Multi-factor Auth", "Compliance Ready", "Audit Logs"],
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Seamless collaboration tools for distributed teams with real-time communication and project management.",
      features: ["Real-time Sync", "File Sharing", "Task Management", "Team Chat"],
    },
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "$299",
      period: "/month",
      description: "Perfect for small teams",
      features: ["Up to 10 users", "5GB storage", "Basic analytics", "Email support"],
      cta: "Get Started",
    },
    {
      name: "Professional",
      price: "$799",
      period: "/month",
      description: "For growing businesses",
      features: ["Up to 50 users", "500GB storage", "Advanced analytics", "Priority support", "Custom integrations"],
      cta: "Choose Plan",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For large organizations",
      features: ["Unlimited users", "Unlimited storage", "Custom analytics", "24/7 support", "Dedicated account manager"],
      cta: "Contact Sales",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            Enterprise <span className="gradient-text">SaaS Solutions</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Cloud-based software platforms designed for scalability, security, and seamless integration with your business workflows.
          </p>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Our SaaS Offerings</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive cloud solutions tailored to meet your business needs.
            </p>
          </div>

          <div className="grid-cols-responsive">
            {saasSolutions.map((solution, idx) => {
              const Icon = solution.icon;
              return (
                <div key={idx} className="card-glass group hover:scale-105 transition-transform duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{solution.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{solution.description}</p>
                  <ul className="space-y-2">
                    {solution.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Simple, Transparent Pricing</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the plan that fits your business needs. All plans include core features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-gradient-to-br from-cyan-500 to-blue-500 text-white shadow-2xl scale-105"
                    : "bg-white border-2 border-gray-200 text-gray-900"
                }`}
              >
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className={`text-sm mb-4 ${plan.highlighted ? "text-cyan-100" : "text-gray-600"}`}>
                    {plan.description}
                  </p>
                  <div className="mb-6">
                    <span className="text-4xl font-black">{plan.price}</span>
                    <span className={`text-sm ${plan.highlighted ? "text-cyan-100" : "text-gray-600"}`}>
                      {plan.period}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center gap-2 text-sm">
                        <div className={`w-1.5 h-1.5 rounded-full ${plan.highlighted ? "bg-white" : "bg-cyan-500"}`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className={`w-full px-6 py-3 font-bold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                      plan.highlighted
                        ? "bg-white text-cyan-600 hover:shadow-lg"
                        : "bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:shadow-lg"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
            Ready to Elevate Your Business?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Start your free trial today and experience the power of enterprise SaaS solutions.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-cyan-600 font-bold rounded-lg hover:shadow-lg transition-all duration-300 group">
            Start Free Trial
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
}
