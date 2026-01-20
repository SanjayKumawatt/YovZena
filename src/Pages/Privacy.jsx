import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock } from 'lucide-react';

const PrivacyPolicy = () => {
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
            <Shield size={24} className="text-indigo-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
          <p className="text-gray-400 mt-2">Last Updated: 26 January 2026</p>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12 space-y-8 text-gray-600 leading-relaxed">
          
          <p className="text-lg">
            <strong className="text-gray-900">Yovzena Technology Private Limited</strong> respects your privacy and is committed to protecting personal information collected through our website.
          </p>

          {/* Section 1 */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#4F46E5] rounded-full"></span>
              Information We Collect
            </h2>
            <ul className="list-disc pl-6 space-y-2 marker:text-[#4F46E5]">
              <li>Name, email address, company details</li>
              <li>Information submitted via contact forms</li>
              <li>Technical data such as IP address and browser type</li>
            </ul>
          </div>

          {/* Section 2 */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#4F46E5] rounded-full"></span>
              How We Use Information
            </h2>
            <ul className="list-disc pl-6 space-y-2 marker:text-[#4F46E5]">
              <li>Respond to inquiries</li>
              <li>Provide services</li>
              <li>Improve website experience</li>
              <li>Maintain security and compliance</li>
            </ul>
          </div>

          {/* Note */}
          <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 flex gap-4">
            <Lock className="flex-shrink-0 text-[#4F46E5] mt-1" size={20} />
            <p className="text-sm text-indigo-900 font-medium">
              We do not sell or share personal data with third parties except where legally required.
            </p>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default PrivacyPolicy;