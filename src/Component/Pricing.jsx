import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const plans = [
    {
      name: "Beginner",
      price: "$1500",
      description: "Perfect for validating ideas.",
      features: [
        "Simple landing page or MVP",
        "Basic functionality",
        "Standard design template",
        "Email support"
      ],
      popular: false
    },
    {
      name: "Intermediate",
      price: "$2500",
      description: "For growing businesses.",
      features: [
        "Everything in Beginner",
        "Custom web application",
        "Basic authentication & database",
        "Custom design",
        "Essential integrations",
        "Email support"
      ],
      popular: false
    },
    {
      name: "Advance",
      price: "$3500",
      description: "For scaling startups.",
      features: [
        "Everything in Intermediate",
        "Advanced web application",
        "Complete authentication & DB",
        "Custom UI/UX design",
        "3rd party integrations (Stripe, etc.)",
        "Priority support"
      ],
      popular: true // Isse hum highlight karenge
    },
    {
      name: "Expert",
      price: "Custom",
      description: "For enterprise needs.",
      features: [
        "Everything in Advance",
        "Complex enterprise system",
        "Mobile & Web platforms",
        "Advanced architecture",
        "Dedicated engineering team",
        "Ongoing retainer options",
        "24/7 SLA support"
      ],
      popular: false
    }
  ];

  return (
    <section className="py-24 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Transparent Pricing
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Choose the engagement model that fits your stage and budget.
          </p>
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex flex-col p-8 bg-white rounded-2xl transition-all duration-300 ${
                plan.popular 
                  ? 'border-2 border-[#4F46E5] shadow-xl scale-105 z-10' 
                  : 'border border-gray-200 hover:shadow-lg hover:-translate-y-1'
              }`}
            >
              {/* Most Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-gradient-to-r from-blue-500 to-[#4F46E5] text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-medium text-gray-900">{plan.name}</h3>
                <div className="mt-4 flex items-baseline">
                  <span className="text-4xl font-extrabold text-gray-900 tracking-tight">
                    {plan.price}
                  </span>
                  {plan.price !== "Custom" && (
                    <span className="ml-1 text-xl font-semibold text-gray-500">/mo</span>
                  )}
                </div>
                {/* <p className="mt-2 text-sm text-gray-500">{plan.description}</p> */}
              </div>

              {/* Features List */}
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="flex-shrink-0 w-5 h-5 text-[#4F46E5] mt-0.5" />
                    <span className="ml-3 text-sm text-gray-600">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link 
                to="/contact"
                className={`w-full block text-center py-3 rounded-xl font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-[#4F46E5] text-white hover:bg-[#4338ca] shadow-md'
                    : 'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                Contact Us
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;