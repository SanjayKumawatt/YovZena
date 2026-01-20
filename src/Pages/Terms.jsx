import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Gavel } from 'lucide-react';

const Terms = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gray-900 px-8 py-10 text-center">
          <div className="mx-auto w-12 h-12 bg-indigo-500/20 rounded-xl flex items-center justify-center text-[#4F46E5] mb-4">
            <FileText size={24} className="text-indigo-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Terms & Conditions</h1>
          <p className="text-gray-400 mt-2">Last Updated: 26 January 2026</p>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12 space-y-8 text-gray-600 leading-relaxed">
          
          <p className="text-lg">
            By accessing this website, you agree to the following terms outlined by <strong className="text-gray-900">Yovzena Technology Private Limited</strong>.
          </p>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#4F46E5] rounded-full"></span>
              Agreement Terms
            </h2>
            <ul className="space-y-4">
              {[
                "Content is provided for informational purposes only.",
                "Unauthorized use of website content is prohibited.",
                "All intellectual property belongs to Yovzena Technology Private Limited.",
                "Services are provided on an “as is” basis."
              ].map((term, index) => (
                <li key={index} className="flex items-start gap-3 bg-gray-50 p-4 rounded-lg border border-gray-100">
                  <div className="min-w-[24px] h-6 flex items-center justify-center bg-gray-200 rounded-full text-xs font-bold text-gray-600 mt-0.5">
                    {index + 1}
                  </div>
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Governing Law */}
          <div className="border-t border-gray-100 pt-8 mt-8">
            <div className="flex items-center gap-3 text-gray-900 font-bold">
              <Gavel className="text-[#4F46E5]" size={20} />
              <h3>Governing Law</h3>
            </div>
            <p className="mt-2 text-gray-600 pl-8">
              These terms are governed by the laws of <strong className="text-gray-900">India</strong>.
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default Terms;