import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = React.memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Check if current page is home
  const isHomePage = location.pathname === '/';

  // Disabled scroll handler - navbar will not change on scroll
  // const handleScroll = useCallback(() => {
  //   const isScrolled = window.scrollY > 10;
  //   setScrolled(isScrolled);
  // }, []);

  // useEffect(() => {
  //   window.addEventListener('scroll', handleScroll, { passive: true });
  //   return () => window.removeEventListener('scroll', handleScroll);
  // }, [handleScroll]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products & Services', path: '/products' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  // Fixed navbar styles - no scroll-based changes
  const getNavbarStyles = () => {
    if (isHomePage) {
      // Home page: fully transparent
      return 'bg-transparent';
    } else {
      // Non-home pages: white background
      return 'bg-white/95 backdrop-blur-md shadow-lg';
    }
  };

  const getTextColor = (isActiveLink = false) => {
    if (isHomePage) {
      // Home page: always white text for contrast with dark background
      if (isActiveLink) {
        return 'text-primary-400';
      }
      return 'text-gray-300 hover:text-white';
    } else {
      // Non-home pages: dark text for contrast with white background
      if (isActiveLink) {
        return 'text-primary-600';
      }
      return 'text-gray-700 hover:text-primary-600';
    }
  };

  const getLogoTextColor = () => {
    if (isHomePage) {
      return 'text-white';
    } else {
      return 'text-gray-900';
    }
  };


  const getMobileButtonColor = () => {
    if (isHomePage) {
      return 'text-white hover:text-primary-400';
    } else {
      return 'text-gray-700 hover:text-primary-600';
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${getNavbarStyles()}`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 sm:h-18 lg:h-22">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 sm:space-x-4">
                         <motion.div
               whileHover={{ scale: 1.1 }}
               transition={{ duration: 0.3 }}
               className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-lg bg-white flex items-center justify-center p-0.5 sm:p-1"
             >
               <img 
                 src="/SRE_LOGO.png" 
                 alt="SRE Logo" 
                 className="w-full h-full object-contain"
               />
             </motion.div>
                         <div className="flex flex-col">
               <span className={`font-display font-bold text-base sm:text-lg lg:text-xl ${getLogoTextColor()}`}>
                 SHREE RADHE ENGINEERS
               </span>
             </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative font-medium transition-colors duration-300 text-sm xl:text-base ${getTextColor(isActive(item.path))}`}
              >
                {item.name}
                {isActive(item.path) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-500"
                  />
                )}
              </Link>
            ))}
            
            <Link to="/quote">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary text-sm xl:text-base"
              >
                Get Quote
              </motion.button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-md transition-colors ${getMobileButtonColor()}`}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200"
          >
            <div className="container-custom py-4">
              <div className="flex flex-col space-y-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`block py-3 px-4 rounded-lg font-medium transition-colors text-sm ${
                        isActive(item.path)
                          ? 'bg-primary-50 text-primary-600'
                          : 'text-gray-700 hover:bg-gray-50 hover:text-primary-600'
                      }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                <Link to="/quote">
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: navItems.length * 0.1 }}
                    className="btn-primary w-full mt-4 text-sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Get Quote
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
});

export default Navbar;
