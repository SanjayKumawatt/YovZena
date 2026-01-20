import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-router-dom'; // Link import kiya
import { ArrowRight, Globe, Server, Cpu } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-gray-900">
      
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Tech Office" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-gray-900/40"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Top Tagline Pill */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-600 bg-gray-800/50 backdrop-blur-sm mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#4F46E5] animate-pulse"></span>
            <span className="text-gray-300 text-sm font-medium tracking-wide uppercase">
              Engineering Excellence for Modern Startups
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.div variants={itemVariants} className="mb-6">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight">
              Building The Future of <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4F46E5] to-purple-400">
                <TypeAnimation
                  sequence={[
                    'Cloud Engineering',
                    1500,
                    'AI Platforms',
                    1500,
                    'Scalable Software',
                    1500,
                    'Secure Systems',
                    1500
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </span>
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p 
            variants={itemVariants}
            className="max-w-3xl text-lg md:text-xl text-gray-300 leading-relaxed mb-10"
          >
            Yovzena Technology Private Limited is a technology-driven startup focused on designing and building 
            cloud-native software products, AI-enabled platforms, and scalable digital infrastructure. 
            We help startups and enterprises transform ideas into reliable, production-ready systems.
          </motion.p>

          {/* Call to Action Buttons (Fixed with Link) */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            {/* Primary Button -> Contact Page */}
            <Link 
              to="/contact" 
              className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-[#4F46E5] rounded-full hover:bg-[#4338ca] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 overflow-hidden"
            >
              <span className="mr-2">Start Your Project</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {/* Secondary Button -> Services Page */}
            <Link 
              to="/services" 
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-gray-900 transition-all duration-200 bg-white rounded-full hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200"
            >
              Explore Services
            </Link>
          </motion.div>

          {/* Tech Stack Icons */}
          <motion.div 
            variants={itemVariants}
            className="mt-16 pt-8 border-t border-gray-800 flex flex-wrap justify-center gap-8 md:gap-16 opacity-50"
          >
            <div className="flex items-center gap-2 text-gray-400">
              <Server size={20} /> <span>Cloud Native</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Cpu size={20} /> <span>AI Engineering</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Globe size={20} /> <span>Global Scale</span>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
};

export default Hero;