import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code2, Users, Layers, Activity, // For Stats
  Clock, TrendingUp, DollarSign, ShieldAlert, // For Challenges
  Cpu, Cloud, Zap, ShieldCheck // For Philosophy
} from 'lucide-react';

const InfoSections = () => {
  
  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="w-full">
      
      

      {/* SECTION 2: THE CHALLENGE WE SOLVE (White Theme) */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Left Side: Text */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="lg:w-1/3 sticky top-24"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                The Challenge <br/>
                <span className="text-[#4F46E5]">We Solve</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Modern digital products often fail due to weak technical foundations. We bridge the gap between idea and execution.
              </p>
              <div className="h-1 w-20 bg-[#4F46E5] rounded-full"></div>
            </motion.div>

            {/* Right Side: Problem Cards */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {[
                {
                  icon: <Clock size={28} />,
                  title: "Slow Product Launches",
                  desc: "Missed deadlines and slow time-to-market allow competitors to get ahead."
                },
                {
                  icon: <TrendingUp size={28} />,
                  title: "Scaling Issues",
                  desc: "Systems that crash or slow down when real users start joining the platform."
                },
                {
                  icon: <DollarSign size={28} />,
                  title: "High Infrastructure Costs",
                  desc: "Burning money on cloud servers due to poor architecture and unoptimized code."
                },
                {
                  icon: <ShieldAlert size={28} />,
                  title: "Security Risks",
                  desc: "Vulnerabilities that put user data and compliance at risk."
                }
              ].map((item, index) => (
                <motion.div 
                  key={index} 
                  variants={fadeInUp}
                  className="p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-gray-100"
                >
                  <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center text-[#4F46E5] mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ENGINEERING PHILOSOPHY (Light Indigo Theme) */}
      <section className="bg-indigo-50/50 py-24 overflow-hidden relative">
        {/* Decorative Background blob */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl mb-4">
              Our Engineering Philosophy
            </h2>
            <p className="text-xl text-gray-600">
              We don’t just write code - we engineer business-ready systems.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                icon: <Cpu />,
                title: "Product-First",
                desc: "Development mindset focused on user value."
              },
              {
                icon: <Cloud />,
                title: "Cloud-Native",
                desc: "Scalable architecture built from day one."
              },
              {
                icon: <Zap />,
                title: "Agile Delivery",
                desc: "Fast, sprint-based iterations & shipping."
              },
              {
                icon: <ShieldCheck />,
                title: "Secure & Scalable",
                desc: "Built-in security and observability."
              }
            ].map((item, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-lg transition-all"
              >
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-[#4F46E5] to-purple-600 rounded-full flex items-center justify-center text-white mb-6 shadow-lg">
                  {React.cloneElement(item.icon, { size: 32 })}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default InfoSections;