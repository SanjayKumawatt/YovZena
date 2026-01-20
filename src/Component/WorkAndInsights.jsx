import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen } from 'lucide-react';

const WorkAndInsights = () => {
  const caseStudies = [
    {
      title: "FinTech Analytics Platform",
      desc: "Built a real-time analytics dashboard handling high concurrency and live market data.",
      results: ["4× Faster Data Refresh", "Sub-second Latency", "99.95% Uptime"],
      tags: ["FinTech", "Big Data"]
    },
    {
      title: "SaaS Platform Modernization",
      desc: "Migrated a legacy system to a cloud-native architecture.",
      results: ["40% Lower Infra Cost", "3× Faster Deployments", "Improved Stability"],
      tags: ["Cloud Migration", "SaaS"]
    },
    {
      title: "AI-Powered Insights",
      desc: "Developed an AI-driven analytics system processing large-scale data streams.",
      results: ["5× Faster Processing", "Real-time Insights", "Enterprise Reliability"],
      tags: ["AI/ML", "Analytics"]
    }
  ];

  const blogPosts = [
    "Designing Scalable SaaS Platforms",
    "AI Integration in Modern Software",
    "Cloud Cost Optimization Strategies",
    "API-First Backend Design Patterns"
  ];

  return (
    <div className="w-full bg-white">
      
      {/* CASE STUDIES SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-[#4F46E5] font-bold tracking-wide uppercase text-sm">Our Work</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Case Studies</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-[#4F46E5] transition-colors"
            >
              <div className="flex flex-wrap gap-2 mb-4">
                {study.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-white text-xs font-semibold text-gray-600 rounded-full border border-gray-200">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#4F46E5] transition-colors flex items-center gap-2">
                {study.title} <ArrowUpRight size={18} />
              </h3>
              <p className="text-gray-600 mb-6 text-sm">{study.desc}</p>
              <div className="space-y-2 pt-4 border-t border-gray-200">
                {study.results.map((res, i) => (
                  <div key={i} className="flex items-center text-sm font-medium text-gray-800">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                    {res}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BLOG SECTION */}
      <section className="py-20 bg-indigo-50 border-t border-indigo-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-10">
            <div>
              <span className="text-[#4F46E5] font-bold tracking-wide uppercase text-sm">Blog & Resources</span>
              <h2 className="text-3xl font-extrabold text-gray-900 mt-2">Engineering Insights</h2>
            </div>
            
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {blogPosts.map((post, index) => (
              <motion.a
                href="#"
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all block"
              >
                <BookOpen className="text-gray-400 mb-4" size={24} />
                <h4 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{post}</h4>
              </motion.a>
            ))}
          </div>
          
          
        </div>
      </section>
    </div>
  );
};

export default WorkAndInsights;