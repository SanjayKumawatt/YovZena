import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const articles = [
  {
    title: "Designing Scalable SaaS Platforms",
    category: "SaaS Scalability",
    desc: "Architectural patterns for building multi-tenant systems that scale seamlessly with user growth.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "AI Integration in Modern Software",
    category: "AI/ML System Design",
    desc: "Best practices for embedding AI models into production applications reliably.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Cloud Cost Optimization Strategies",
    category: "DevOps & Cost Optimization",
    desc: "How to manage infrastructure costs effectively without compromising performance.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "API-First Architecture Best Practices",
    category: "Cloud-Native Architecture",
    desc: "Building robust backend systems where APIs are the primary product interface.",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=800"
  }
];

const Blog = () => {
  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. Header Section */}
      <section className="bg-gray-900 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#4F46E5] font-bold tracking-wide uppercase text-sm bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
              Blog & Resources
            </span>
            <h1 className="mt-6 text-4xl md:text-5xl font-extrabold tracking-tight">
              Engineering & Cloud Insights
            </h1>
            <p className="mt-6 text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              We publish technical articles on: <br className="hidden md:block" />
              <span className="text-gray-300 font-medium">
                Cloud-native architecture, SaaS scalability, AI/ML system design, DevOps & cost optimization.
              </span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Sample Articles Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {articles.map((article, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="h-56 overflow-hidden relative">
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#4F46E5] px-3 py-1 rounded-full text-xs font-bold z-10 shadow-sm">
                  {article.category}
                </span>
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-[#4F46E5] transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-6 flex-1">
                  {article.desc}
                </p>
                
                
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Blog;