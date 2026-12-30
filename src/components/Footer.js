import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Zap, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Facebook,
  Instagram,
  ArrowUp
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Quote', path: '/quote' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-secondary-900 text-white">
      {/* Main Footer - Minimal Design */}
      <div className="container-custom py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Company Info - Mobile First */}
          <div className="text-center sm:text-left">
            <Link to="/" className="inline-flex items-center space-x-2 mb-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg flex items-center justify-center p-1"
              >
                <img 
                  src="/SRE_LOGO.png" 
                  alt="SRE Logo" 
                  className="w-full h-full object-contain"
                />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-lg sm:text-xl text-white">
                  SHREE RADHE ENGINEERS
                </span>
                <span className="text-xs text-gray-400">
                  Railway & Industrial Components
                </span>
              </div>
            </Link>
            
            <p className="text-gray-400 text-sm sm:text-base mb-4 leading-relaxed max-w-xs mx-auto sm:mx-0">
              Roxtec cable sealing, Danfoss pressure control and railway components supplied across India from Kapurthala, Punjab.
            </p>
          </div>

          {/* Contact Info - Mobile Optimized */}
          <div className="text-center sm:text-left">
            <h3 className="font-display font-semibold text-base sm:text-lg mb-4">Contact</h3>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center justify-center sm:justify-start space-x-2 sm:space-x-3">
                <Mail className="w-4 h-4 text-primary-500 flex-shrink-0" />
                <a href="mailto:er.shreeradhe@gmail.com" className="text-gray-400 hover:text-primary-400 text-sm sm:text-base">er.shreeradhe@gmail.com</a>
              </div>
              <div className="flex items-center justify-center sm:justify-start space-x-2 sm:space-x-3">
                <Phone className="w-4 h-4 text-primary-500 flex-shrink-0" />
                <a href="tel:+918847518402" className="text-gray-400 hover:text-primary-400 text-sm sm:text-base">+91 88475-18402</a>
              </div>
                             <div className="flex items-start justify-center sm:justify-start space-x-2 sm:space-x-3">
                 <MapPin className="w-4 h-4 text-primary-500 flex-shrink-0 mt-1" />
                 <span className="text-gray-400 text-sm sm:text-base leading-relaxed">
                   Dubey Niwas, Near Chinnmastika Dham Mandir, Narotam Vihar (Sant Pura), Kapurthala, Punjab - 144601, India
                 </span>
               </div>
            </div>
          </div>

          {/* Quick Links & Social - Mobile Friendly */}
          <div className="text-center sm:text-left">
            <h3 className="font-display font-semibold text-base sm:text-lg mb-4">Quick Links</h3>
            <div className="flex flex-wrap justify-center sm:justify-start gap-4 sm:gap-6 mb-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-gray-400 hover:text-primary-400 transition-colors duration-300 text-sm sm:text-base"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Mobile Optimized */}
      <div className="border-t border-secondary-800">
        <div className="container-custom py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0">
            
            {/* Copyright - Mobile First */}
            <div className="text-gray-400 text-xs sm:text-sm text-center sm:text-left">
              © {new Date().getFullYear()} SHREE RADHE ENGINEERS. All rights reserved.
            </div>
            
            {/* Legal Links - Mobile Stacked */}
            <div className="flex flex-col xs:flex-row items-center space-y-2 xs:space-y-0 xs:space-x-4 sm:space-x-6">
              <Link
                to="/privacy"
                className="text-gray-400 hover:text-primary-400 text-xs sm:text-sm transition-colors duration-300"
              >
                Privacy
              </Link>
              <Link
                to="/terms"
                className="text-gray-400 hover:text-primary-400 text-xs sm:text-sm transition-colors duration-300"
              >
                Terms
              </Link>
            </div>

            {/* Scroll to Top Button */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-500 rounded-lg flex items-center justify-center text-white hover:bg-primary-600 transition-colors duration-300"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Minimal Certifications - Mobile Friendly */}
      <div className="bg-secondary-800 py-3 sm:py-4">
        <div className="container-custom">
          <div className="flex flex-col xs:flex-row justify-center items-center space-y-2 xs:space-y-0 xs:space-x-4 sm:space-x-8 text-gray-400 text-xs sm:text-sm">
            <span className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>GST Registered</span>
            </span>
            <span className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Electrical Solutions</span>
            </span>
            <span className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
              <span>Electronics Expert</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
