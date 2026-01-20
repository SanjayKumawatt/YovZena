import React from 'react';
import { motion } from 'framer-motion';
import { Database, Server, Code, Globe, Shield, Lock, CloudLightning } from 'lucide-react';

const TechStack = () => {
  return (
    <div className="bg-gray-900 py-24 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-extrabold sm:text-4xl mb-4">Technology Stack & Security</h2>
          <p className="text-gray-400 text-lg">Built on modern, scalable, and secure foundations.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column: Tech Stack */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <Code className="text-[#4F46E5]" /> Core Technologies
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                <div className="text-[#4F46E5] font-semibold mb-2">Frontend</div>
                <div className="text-gray-300">React, Next.js, Tailwind CSS</div>
              </div>
              <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                <div className="text-[#4F46E5] font-semibold mb-2">Backend</div>
                <div className="text-gray-300">Node.js, TypeScript, Express</div>
              </div>
              <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                <div className="text-[#4F46E5] font-semibold mb-2">Databases</div>
                <div className="text-gray-300">PostgreSQL, Redis, MongoDB</div>
              </div>
              <div className="p-4 bg-gray-800 rounded-lg border border-gray-700">
                <div className="text-[#4F46E5] font-semibold mb-2">DevOps</div>
                <div className="text-gray-300">Docker, AWS, CI/CD Pipelines</div>
              </div>
            </div>

            <div className="mt-10">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <CloudLightning className="text-[#4F46E5]" /> Architecture Principles
              </h3>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span> Microservices & Modular Design
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span> Auto-scaling & Load Balancing
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span> High Availability & Fault Tolerance
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Security & AI */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            {/* Security Section */}
            <div className="bg-gradient-to-br from-indigo-900/50 to-gray-800 p-8 rounded-2xl border border-indigo-500/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-[#4F46E5] rounded-full blur-3xl opacity-20"></div>
              
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-white">
                <Shield className="text-[#4F46E5]" /> Security & Compliance
              </h3>
              <p className="text-gray-300 mb-6">
                Security is embedded at every stage. We ensure your data is protected with enterprise-grade standards.
              </p>
              <ul className="space-y-4">
                {[
                  "Secure Authentication (OAuth/JWT)",
                  "Role-Based Access Control (RBAC)",
                  "Data Encryption (Transit & Rest)",
                  "Regular Security Audits"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-300">
                    <Lock size={16} className="text-[#4F46E5]" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* AI Capabilities (Short Summary) */}
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <h3 className="text-xl font-bold mb-4">AI & Machine Learning Ready</h3>
              <p className="text-gray-400">
                We integrate intelligent workflows, LLMs, and recommendation engines directly into your software ecosystem.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default TechStack;