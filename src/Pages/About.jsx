import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Users, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="bg-white min-h-screen">
      
      {/* 1. HERO SECTION (Small & Clean) */}
      <section className="relative bg-gray-900 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-[#4F46E5] rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-600 rounded-full blur-3xl opacity-20"></div>
        
        <div className="relative max-w-7xl mx-auto text-center z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#4F46E5] font-bold tracking-wide uppercase text-sm bg-gray-800 px-3 py-1 rounded-full border border-gray-700">
              About Yovzena
            </span>
            <h1 className="mt-6 text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Building the Backbone of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                Modern Digital Business
              </span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* 2. WHO WE ARE (Main Content) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: Image/Graphic Area */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" 
                alt="Team working together" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-indigo-900/10"></div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="bg-indigo-100 p-3 rounded-full text-[#4F46E5]">
                  <Users size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">Indian</div>
                  <div className="text-sm text-gray-500">Tech Startup</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Text Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <motion.h2 variants={fadeInUp} className="text-3xl font-extrabold text-gray-900 mb-6">
              Who We Are
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg text-gray-600 leading-relaxed mb-6">
              <strong className="text-gray-900">Yovzena Technology Private Limited</strong> is an Indian IT startup focused on cloud software engineering, AI-driven platforms, and SaaS product development.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-lg text-gray-600 leading-relaxed mb-8">
              We work closely with founders and technology leaders to design systems that scale efficiently and operate reliably. Unlike traditional agencies, we act as your technical partners, ensuring that every line of code contributes to your business growth.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Zap className="text-[#4F46E5] mt-1" size={20} />
                <span className="text-gray-700 font-medium">Cloud Engineering</span>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="text-[#4F46E5] mt-1" size={20} />
                <span className="text-gray-700 font-medium">Secure Systems</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. MISSION & VISION (Cards) */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Mission Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-10 rounded-2xl shadow-sm border-t-4 border-[#4F46E5] hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center text-[#4F46E5] mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                To enable businesses to build secure, scalable, and intelligent digital products using modern cloud technologies. We strive to simplify complex engineering challenges for our partners.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-10 rounded-2xl shadow-sm border-t-4 border-purple-500 hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6">
                <Eye size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                To become a trusted technology partner for startups and enterprises building the next generation of cloud-first products. We envision a future where technology is an enabler, not a barrier.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to build the future?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Whether you are a startup looking for an MVP or an enterprise needing a cloud overhaul, we are here to help.
          </p>
          <Link 
            to="/contact" 
            className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-[#4F46E5] rounded-full hover:bg-[#4338ca] shadow-lg hover:shadow-indigo-500/30"
          >
            Start a Conversation <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;