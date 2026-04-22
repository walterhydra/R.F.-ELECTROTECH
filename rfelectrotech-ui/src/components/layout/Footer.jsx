import React from 'react';
import { MapPin, Phone, Mail, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-0 pb-10 relative overflow-hidden">
      
      {/* MASSIVE CTA SECTION (Overlapping Footer) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -translate-y-12">
        <div className="bg-gradient-to-r from-sky-500 to-blue-700 rounded-3xl p-10 lg:p-16 shadow-2xl flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
           {/* Abstract shapes */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
           <div className="absolute bottom-0 left-10 w-40 h-40 bg-sky-300/20 rounded-full blur-2xl translate-y-1/2"></div>
           
           <div className="relative z-10 text-center md:text-left mb-8 md:mb-0 max-w-2xl">
             <h2 className="text-3xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
               Let's build your next <br /> breakthrough together.
             </h2>
             <p className="text-sky-100 text-lg font-medium">Send us your Gerber files. We'll send you precision.</p>
           </div>
           
           <div className="relative z-10">
             <Link to="/contact" className="bg-white text-blue-600 px-10 py-5 rounded-full font-extrabold text-lg shadow-xl hover:scale-105 hover:shadow-white/20 transition-all flex items-center group">
               Start a Project <ArrowUpRight className="ml-2 w-6 h-6 group-hover:rotate-45 transition-transform" />
             </Link>
           </div>
        </div>
      </div>

      {/* FOOTER CORE LINKS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center group mb-6 inline-flex">
              <div className="h-10 w-10 md:h-12 md:w-12 rounded-full border border-sky-500/30 bg-slate-900 flex items-center justify-center text-sky-400 font-black text-lg shadow-inner group-hover:border-sky-400 transition-all">
                RF
              </div>
              <div className="ml-3 flex flex-col">
                <span className="text-xl font-extrabold text-white tracking-tight leading-none group-hover:text-sky-400 transition-colors">
                  R.F. Electrotech
                </span>
              </div>
            </Link>
            <p className="text-slate-400 font-medium leading-relaxed mb-8">
              Pioneering high-precision printed circuit board manufacturing since 1992.
            </p>
            {/* Social SVGs */}
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all"><svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all"><svg className="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg></a>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Capabilities</h4>
            <ul className="space-y-4">
              <li><Link to="#" className="font-medium hover:text-sky-400 transition-colors inline-block w-full">Single/Double Sided</Link></li>
              <li><Link to="#" className="font-medium hover:text-sky-400 transition-colors inline-block w-full">Multilayer Boards</Link></li>
              <li><Link to="#" className="font-medium hover:text-sky-400 transition-colors inline-block w-full">Flexible Circuits</Link></li>
              <li><Link to="#" className="font-medium hover:text-sky-400 transition-colors inline-block w-full">Metal Core PCBs</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="font-medium hover:text-sky-400 transition-colors inline-block w-full">About Us</Link></li>
              <li><Link to="/why-choose-us" className="font-medium hover:text-sky-400 transition-colors inline-block w-full">Why Choose Us</Link></li>
              <li><Link to="/careers" className="font-medium hover:text-sky-400 transition-colors inline-block w-full">Careers</Link></li>
              <li><Link to="#" className="font-medium hover:text-sky-400 transition-colors inline-block w-full">Certifications</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Connect</h4>
            <ul className="space-y-5">
              <li className="flex items-start group">
                <MapPin className="w-5 h-5 text-sky-500 mr-4 mt-1 shrink-0" />
                <span className="font-medium group-hover:text-white transition-colors">Plot No.205/3, G.I.D.C Ind. Estate, Sector-28, Gandhinagar - 382028</span>
              </li>
              <li className="flex items-center group">
                <Phone className="w-5 h-5 text-sky-500 mr-4 shrink-0" />
                <span className="font-medium group-hover:text-white transition-colors">+91 - 9825608779</span>
              </li>
              <li className="flex items-center group">
                <Mail className="w-5 h-5 text-sky-500 mr-4 shrink-0" />
                <span className="font-medium group-hover:text-white transition-colors">info@rfelectrotech.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 font-medium text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} R.F. Electrotech. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm font-medium text-slate-500">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="#" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
