import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Send, Phone, Check, Loader2 } from 'lucide-react'; // Loader2 aur Check add kiya

const Contact = () => {
  // State to manage form status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // Page reload rokne ke liye
    setIsSubmitting(true);

    // Simulate API Call (Fake delay of 2 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form (Optional: yahan inputs clear kar sakte ho)
      e.target.reset();

      // 3 Second baad wapas normal button dikhane ke liye
      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      
      {/* 1. Header Section */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="bg-indigo-100 text-[#4F46E5] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            We Reply Within 24 Hours
          </span>
          <h1 className="mt-4 text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Let's Build Something Amazing
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            Ready to turn your idea into reality? Fill out the form and let's discuss how we can help bring your vision to life.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* 2. LEFT SIDE: Contact Information */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6 lg:col-span-1"
        >
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Get in Touch</h3>
            
            {/* Email */}
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-indigo-50 p-3 rounded-lg text-[#4F46E5]">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Email Us</p>
                <a href="mailto:support@yovzena.in" className="text-gray-900 font-semibold hover:text-[#4F46E5] transition-colors break-all">
                  support@yovzena.in
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="bg-indigo-50 p-3 rounded-lg text-[#4F46E5]">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">Location</p>
                <p className="text-gray-900 font-medium text-sm leading-relaxed mt-1">
                  Shop No 126 Lk-k Lpc, Rohini,<br/>
                  Prashant Vihar, North West Delhi,<br/>
                  Delhi, India, 110085
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3. RIGHT SIDE: Detailed Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="lg:col-span-2"
        >
          {/* Form Tag me onSubmit lagaya hai */}
          <form onSubmit={handleSubmit} className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-8 border-b border-gray-100 pb-4">
              Tell Us About Your Project
            </h3>

            {/* Row 1: Name & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input required type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                <input required type="email" placeholder="john@company.com" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
              </div>
            </div>

            {/* Row 2: Phone & Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input type="text" placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name</label>
                <input type="text" placeholder="Your Company" className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-200 outline-none transition-all" />
              </div>
            </div>

            {/* Services Checkboxes */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-4">What services are you interested in?</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["MVP Development", "SaaS Platform", "Mobile App (iOS/Android)", "Web Application", "AI/ML Integration", "Cloud Infrastructure", "Code Audit & Review"].map((item) => (
                  <label key={item} className="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 text-[#4F46E5] rounded focus:ring-indigo-500 border-gray-300" />
                    <span className="text-gray-600 group-hover:text-gray-900 transition-colors text-sm">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Dropdowns Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Budget Range</label>
                <select className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-gray-600">
                  <option>Select budget</option>
                  <option>$1k - $5k</option>
                  <option>$5k - $10k</option>
                  <option>$10k - $25k</option>
                  <option>$25k+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Timeline</label>
                <select className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-gray-600">
                  <option>When do you need it?</option>
                  <option>Urgent (ASAP)</option>
                  <option>1-3 Months</option>
                  <option>3-6 Months</option>
                  <option>Flexible</option>
                </select>
              </div>
            </div>

            {/* Challenges Checkboxes */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-4">What challenges are you facing?</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {["Current development is too slow", "Development costs are too high", "Lack of technical expertise", "Struggling to scale", "Poor code quality", "Security vulnerabilities"].map((item) => (
                  <label key={item} className="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 text-[#4F46E5] rounded focus:ring-indigo-500 border-gray-300" />
                    <span className="text-gray-600 group-hover:text-gray-900 transition-colors text-sm">{item}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Project Details */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Project Details *</label>
              <textarea 
                required
                rows="4" 
                placeholder="Tell us about your project goals, and any specific requirements..." 
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#4F46E5] focus:ring-2 focus:ring-indigo-200 outline-none transition-all resize-none"
              ></textarea>
            </div>

            {/* Submit Button with Logic */}
            <button 
              type="submit"
              disabled={isSubmitting || isSuccess}
              className={`w-full font-bold py-4 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-95 
                ${isSuccess 
                  ? 'bg-green-500 hover:bg-green-600 text-white cursor-default' 
                  : 'bg-[#4F46E5] hover:bg-[#4338ca] hover:shadow-xl text-white'
                }
                ${isSubmitting ? 'opacity-75 cursor-wait' : ''}
              `}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Sending...
                </>
              ) : isSuccess ? (
                <>
                  <Check size={20} />
                  Message Sent Successfully!
                </>
              ) : (
                <>
                  <Send size={20} />
                  Send Message
                </>
              )}
            </button>
            
            {/* Optional: Small text below if success */}
            {isSuccess && (
              <p className="text-center text-green-600 text-sm mt-3 font-medium animate-pulse">
                Thanks! We'll get back to you within 24 hours.
              </p>
            )}

          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;