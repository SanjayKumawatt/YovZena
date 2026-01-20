import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Linkedin, Twitter, Github, Globe } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          
          {/* Column 1: Brand & Contact Info */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-extrabold text-white tracking-tight">
              YOVZENA<span className="text-[#4F46E5]">.</span>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Engineering cloud-native products and scalable digital infrastructure for modern startups and enterprises.
            </p>
            
            {/* Contact Details */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#4F46E5] flex-shrink-0 mt-1" />
                <span className="text-sm text-gray-400">
                  Shop No 126 Lk-k Lpc, Rohini,<br />
                  Prashant Vihar, North West Delhi,<br />
                  Delhi, India, 110085
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#4F46E5] flex-shrink-0" />
                <a 
                  href="mailto:support@yovzena.in" 
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  support@yovzena.in
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-6">Company</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-gray-400 hover:text-[#4F46E5] transition-colors text-sm">Home</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-[#4F46E5] transition-colors text-sm">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-[#4F46E5] transition-colors text-sm">Contact</Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-[#4F46E5] transition-colors text-sm">Blog & News</Link>
              </li>
            </ul>
          </div>

          

          {/* Column 4: Legal & Social */}
          <div>
            <h3 className="text-white font-semibold uppercase tracking-wider text-sm mb-6">Legal</h3>
            <ul className="space-y-4 mb-8">
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-[#4F46E5] transition-colors text-sm">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-[#4F46E5] transition-colors text-sm">Terms & Conditions</Link>
              </li>
            </ul>

            {/* Social Icons */}
            
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} Yovzena Technology Private Limited. All rights reserved.
          </p>
          <div className="mt-4 md:mt-0 flex items-center space-x-2 text-sm text-gray-600">
            <Globe size={14} />
            <span>Made in India, for the World.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;