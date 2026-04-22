import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ChevronRight, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Capabilities', path: '/products' },
    { name: 'Why Us', path: '/why-choose-us' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'pt-4' : 'pt-6'}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className={`glass rounded-full flex justify-between items-center px-6 transition-all duration-300 ${scrolled ? 'h-16 shadow-2xl' : 'h-20 shadow-lg'}`}>
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center group flex-shrink-0">
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-full border-2 border-sky-400 bg-gradient-to-tr from-sky-50 to-white flex items-center justify-center text-sky-600 font-black text-lg shadow-inner group-hover:shadow-sky-200/50 transition-all">
              RF
            </div>
            <div className="ml-3 hidden sm:flex flex-col">
              <span className="text-xl font-extrabold text-slate-800 tracking-tight leading-none group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-sky-500 group-hover:to-blue-600 transition-all">
                R.F. Electrotech
              </span>
            </div>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, i) => (
              <NavLink 
                key={link.name} 
                to={link.path}
                className={({isActive}) => 
                  `relative text-sm font-bold tracking-wide transition-all hover:-translate-y-0.5 ${
                    isActive 
                      ? 'text-sky-500' 
                      : 'text-slate-600 hover:text-sky-500'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            <Link to="/contact" className="hidden lg:flex items-center text-sm font-bold text-slate-700 hover:text-sky-500 transition-colors group">
               Contact Support <ChevronRight className="w-4 h-4 ml-0.5 text-sky-400 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <Link to="/contact" className="bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-sky-500/30 transform hover:-translate-y-0.5 hover:shadow-sky-500/50 transition-all flex items-center">
              <Zap className="w-4 h-4 mr-1.5 fill-current" /> Instant Quote
            </Link>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-full text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2"
          >
            <div className="glass rounded-2xl p-4 flex flex-col space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({isActive}) => `px-4 py-3 rounded-xl text-base font-bold transition-all ${isActive ? 'bg-sky-50 text-sky-600' : 'text-slate-700 hover:bg-slate-50'}`}
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="h-px bg-slate-100 my-2"></div>
              <NavLink
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 rounded-xl text-base font-bold text-slate-700 hover:bg-slate-50 w-full flex justify-between items-center"
              >
                Contact Support <ChevronRight className="w-5 h-5 text-slate-400" />
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
