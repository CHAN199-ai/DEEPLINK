import { Award, Users, Target, Lightbulb } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We embrace cutting-edge technologies and creative thinking to solve complex challenges.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work closely with our clients as partners, ensuring their vision becomes reality.",
    },
    {
      icon: Target,
      title: "Excellence",
      description: "We maintain the highest standards of quality in everything we deliver.",
    },
    {
      icon: Award,
      title: "Integrity",
      description: "We build trust through transparency, reliability, and ethical business practices.",
    },
  ];

  const teamMembers = [
    {
      name: "YUANLONG QIN",
      title: "CEO & Founder",
      bio: "Visionary leader with 15+ years of experience in software development and digital transformation.",
    },
    {
      name: "Development Team",
      title: "Expert Engineers",
      bio: "Highly skilled developers specializing in modern architectures, cloud technologies, and scalable solutions.",
    },
    {
      name: "Marketing Team",
      title: "Digital Strategists",
      bio: "Creative professionals dedicated to crafting compelling brand narratives and driving engagement.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
            About <span className="gradient-text">DEEPLINK</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            We are a forward-thinking technology and marketing company dedicated to transforming businesses through innovation and strategic excellence.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  DEEPLINK SOFTWARE DEVELOPMENT was founded with a simple yet powerful mission: to help businesses unlock their full potential through innovative technology solutions and strategic digital marketing.
                </p>
                <p>
                  Based in Dubai, UAE, we combine deep technical expertise with creative marketing prowess to deliver comprehensive solutions that drive real business impact. Our team is passionate about understanding each client's unique challenges and delivering tailored solutions that exceed expectations.
                </p>
                <p>
                  From custom software development to data-driven social media campaigns, we're committed to being your trusted partner in digital transformation.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-glass text-center">
                <div className="text-4xl font-black gradient-text mb-2">50+</div>
                <p className="text-gray-600 font-semibold">Projects Delivered</p>
              </div>
              <div className="card-glass text-center">
                <div className="text-4xl font-black gradient-text mb-2">30+</div>
                <p className="text-gray-600 font-semibold">Happy Clients</p>
              </div>
              <div className="card-glass text-center">
                <div className="text-4xl font-black gradient-text mb-2">15+</div>
                <p className="text-gray-600 font-semibold">Years Experience</p>
              </div>
              <div className="card-glass text-center">
                <div className="text-4xl font-black gradient-text mb-2">24/7</div>
                <p className="text-gray-600 font-semibold">Support Available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="card-glass border-l-4 border-cyan-500">
              <h3 className="text-2xl font-black mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To empower businesses of all sizes with innovative software solutions and strategic digital marketing services that drive growth, enhance efficiency, and create lasting competitive advantages in the digital marketplace.
              </p>
            </div>
            <div className="card-glass border-l-4 border-blue-500">
              <h3 className="text-2xl font-black mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading partner for digital transformation, recognized globally for delivering exceptional results, fostering innovation, and building long-term relationships with our clients based on trust and mutual success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Our Core Values</h2>

          <div className="grid-cols-responsive">
            {values.map((value, idx) => {
              const Icon = value.icon;
              return (
                <div key={idx} className="card-glass group">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Our Leadership</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="card-glass text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-black mb-1">{member.name}</h3>
                <p className="text-cyan-600 font-semibold mb-3">{member.title}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title">Why Choose DEEPLINK?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              "Expert team with 15+ years of combined experience",
              "Custom solutions tailored to your specific needs",
              "Proven track record of successful projects",
              "Dedicated support and ongoing optimization",
              "Transparent communication and collaboration",
              "Competitive pricing with exceptional value",
              "Latest technologies and best practices",
              "Long-term partnership approach",
            ].map((reason, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white font-bold text-sm">✓</span>
                </div>
                <p className="text-gray-700 font-semibold">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-6">
            Let's Build Something Great Together
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            We're excited to learn about your project and discuss how we can help you succeed.
          </p>
          <Link href="/contact">
            <a className="inline-block px-8 py-4 bg-white text-cyan-600 font-bold rounded-lg hover:shadow-lg transition-all duration-300">
              Get in Touch
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
