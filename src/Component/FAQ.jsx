import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "How long does it take to build an MVP?",
    answer: "Typically, our MVP development timeline ranges from 4 to 8 weeks, depending on the complexity of features. We focus on core functionalities to help you go to market quickly and gather user feedback."
  },
  {
    question: "Do I own the intellectual property (source code)?",
    answer: "Absolutely. Once the project is fully paid for, you own 100% of the source code, design assets, and intellectual property. We act as your engineering partners, not owners of your product."
  },
  {
    question: "What is your pricing model?",
    answer: "We offer both Fixed-Cost project-based pricing (for well-defined scopes like MVPs) and dedicated Engineering Retainers (monthly) for long-term development and scaling. Check our Pricing section for starter packages."
  },
  {
    question: "Which technologies do you use?",
    answer: "We are experts in the modern Javascript ecosystem. Our core stack includes React.js, Next.js for frontend; Node.js, Express for backend; and PostgreSQL/MongoDB for databases. We deploy on AWS/Google Cloud using Docker."
  },
  {
    question: "Do you provide support after the product launch?",
    answer: "Yes, every project comes with a standard 30-day free support period for bug fixes. After that, we offer Annual Maintenance Contracts (AMC) or Retainer plans for ongoing updates, security patches, and new feature additions."
  },
  {
    question: "Can you help if I already have an existing app?",
    answer: "Yes, we specialize in legacy modernization. We can audit your existing code, improve performance, fix bugs, or migrate it to a modern cloud-native architecture."
  }
];

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#4F46E5] font-bold tracking-wide uppercase text-sm">Have Questions?</span>
          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Everything you need to know about working with us.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-gray-300 transition-colors"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
              >
                <span className={`text-lg font-medium ${activeIndex === index ? 'text-[#4F46E5]' : 'text-gray-900'}`}>
                  {faq.question}
                </span>
                <span className="ml-6 flex-shrink-0 text-gray-400">
                  {activeIndex === index ? (
                    <Minus className="w-5 h-5 text-[#4F46E5]" />
                  ) : (
                    <Plus className="w-5 h-5" />
                  )}
                </span>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>



      </div>
    </section>
  );
};

export default Faq;