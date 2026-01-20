import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Rocket, Layers, Smartphone, Network, Clock, UserCog, 
  LayoutGrid, Brain, Globe, CloudLightning, ArrowRight, CheckCircle 
} from 'lucide-react';

const servicesData = [
  {
    title: "MVP Development",
    description: "We help founders and early-stage teams validate ideas quickly by building production-ready MVPs. Focus on speed, clarity, and scalability.",
    icon: <Rocket />,
    features: [
      "Product scoping & feature prioritization",
      "UI-ready web or mobile MVP",
      "Backend & database setup",
      "Authentication & core workflows",
      "Deployment-ready architecture"
    ]
  },
  {
    title: "SaaS Development",
    description: "We design and develop full-scale SaaS applications built with clean architecture, modular components, and long-term maintainability.",
    icon: <Layers />,
    features: [
      "Custom SaaS product development",
      "User roles & permissions",
      "Subscription-ready systems",
      "Analytics & reporting dashboards",
      "API-first backend design"
    ]
  },
  {
    title: "Mobile App Development",
    description: "High-performance mobile applications that deliver seamless user experiences, optimized for performance and scalability.",
    icon: <Smartphone />,
    features: [
      "Android & iOS applications",
      "Cross-platform development",
      "Secure backend integration",
      "Performance optimization"
    ]
  },
  {
    title: "System Integrations",
    description: "We help businesses connect tools, platforms, and data through secure system integrations.",
    icon: <Network />,
    features: [
      "Custom API development",
      "Third-party service integrations",
      "Internal system connectivity",
      "Data synchronization"
    ]
  },
  {
    title: "Engineering Retainers",
    description: "Continuous development support ensuring consistent progress, code quality, and faster iteration cycles for growing teams.",
    icon: <Clock />,
    features: [
      "Ongoing feature development",
      "Performance improvements",
      "Bug fixes & optimizations",
      "Long-term product scaling"
    ]
  },
  {
    title: "CTO-as-a-Service",
    description: "Strategic technical leadership for startups that need direction without a full-time CTO.",
    icon: <UserCog />,
    features: [
      "Technology roadmap planning",
      "Architecture decisions & reviews",
      "Team guidance & best practices",
      "Technical risk assessment"
    ]
  },
  {
    title: "SaaS Platform Development",
    description: "End-to-end development of multi-tenant SaaS platforms focused on high availability.",
    icon: <LayoutGrid />,
    features: [
      "Secure user authentication & authorization",
      "Subscription & billing-ready architecture",
      "Analytics & reporting systems",
      "High availability and fault tolerance"
    ]
  },
  {
    title: "AI & ML Solutions",
    description: "Integrating AI capabilities like analytics, automation, and LLMs into modern software products.",
    icon: <Brain />,
    features: [
      "AI-powered analytics & insights",
      "Intelligent automation workflows",
      "Recommendation engines",
      "LLM and data pipeline integration"
    ]
  },
  {
    title: "Web & Mobile Applications",
    description: "High-performance applications designed for usability, scale, and responsiveness.",
    icon: <Globe />,
    features: [
      "Responsive web applications",
      "Cross-platform mobile apps",
      "API-driven architecture",
      "Performance optimization"
    ]
  },
  {
    title: "Cloud & DevOps Engineering",
    description: "Cloud infrastructure designed for growth, cost efficiency, and automation.",
    icon: <CloudLightning />,
    features: [
      "Cloud-native infrastructure setup",
      "CI/CD automation pipelines",
      "Containerization & orchestration",
      "Monitoring, logging & observability"
    ]
  }
];

const ServicesPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      
      {/* Hero Section */}
      <section className="bg-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#4F46E5] font-bold tracking-wide uppercase text-sm bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
              Our Expertise
            </span>
            <h1 className="mt-6 text-4xl md:text-5xl font-extrabold tracking-tight">
              Comprehensive Engineering <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                Solutions for Every Stage
              </span>
            </h1>
            <p className="mt-4 text-xl text-gray-400 max-w-3xl mx-auto">
              From validating early ideas to scaling enterprise systems, we provide the technical foundation your business needs to grow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center text-[#4F46E5] mb-6 group-hover:bg-[#4F46E5] group-hover:text-white transition-colors duration-300">
                {React.cloneElement(service.icon, { size: 28 })}
              </div>

              {/* Title & Desc */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed min-h-[60px]">
                {service.description}
              </p>

              {/* Feature List */}
              <div className="space-y-3 border-t border-gray-100 pt-5">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start text-sm text-gray-500">
                    <CheckCircle className="w-4 h-4 text-[#4F46E5] mt-0.5 mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Not sure which service you need?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Let's discuss your project requirements. We can tailor a solution that fits your specific needs and budget.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-[#4F46E5] rounded-full hover:bg-[#4338ca] shadow-lg"
          >
            Book a Free Consultation <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default ServicesPage;