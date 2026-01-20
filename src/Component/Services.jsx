import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, Layers, Smartphone, Network, Clock, UserCog, CheckCircle } from 'lucide-react';

const services = [
  {
    title: "MVP Development",
    desc: "We help founders validate ideas quickly by building production-ready MVPs.",
    icon: <Rocket className="w-8 h-8 text-white" />,
    features: ["Product scoping & prioritization", "UI-ready web/mobile MVP", "Backend & database setup", "Deployment-ready architecture"]
  },
  {
    title: "SaaS Development",
    desc: "Full-scale SaaS applications built with clean architecture for growing businesses.",
    icon: <Layers className="w-8 h-8 text-white" />,
    features: ["Custom SaaS development", "User roles & permissions", "Subscription systems", "API-first backend design"]
  },
  {
    title: "Mobile App Development",
    desc: "High-performance native and cross-platform apps for seamless user experiences.",
    icon: <Smartphone className="w-8 h-8 text-white" />,
    features: ["iOS & Android apps", "Cross-platform (React Native)", "Secure backend integration", "Performance optimization"]
  },
  {
    title: "System Integrations",
    desc: "Connect tools, platforms, and data through secure system integrations.",
    icon: <Network className="w-8 h-8 text-white" />,
    features: ["Custom API development", "Third-party integrations", "Data synchronization", "Internal system connectivity"]
  },
  {
    title: "Engineering Retainers",
    desc: "Continuous development support ensuring consistent progress and code quality.",
    icon: <Clock className="w-8 h-8 text-white" />,
    features: ["Ongoing feature development", "Performance improvements", "Bug fixes & optimizations", "Long-term scaling"]
  },
  {
    title: "CTO-as-a-Service",
    desc: "Strategic technical leadership for startups without a full-time CTO.",
    icon: <UserCog className="w-8 h-8 text-white" />,
    features: ["Technology roadmap planning", "Architecture decisions", "Team guidance", "Technical risk assessment"]
  }
];

const Services = () => {
  return (
    <section className="py-24 bg-gray-50" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#4F46E5] font-bold tracking-wide uppercase text-sm">What We Offer</span>
          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Engineering Services
          </h2>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            From Day 1 MVP to enterprise-scale SaaS, we provide end-to-end engineering solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
            >
              <div className="w-14 h-14 bg-[#4F46E5] rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.desc}</p>
              
              <ul className="space-y-3">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-500">
                    <CheckCircle className="w-4 h-4 text-[#4F46E5] mt-0.5 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;