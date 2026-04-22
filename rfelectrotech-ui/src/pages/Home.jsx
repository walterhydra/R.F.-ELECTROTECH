import React from 'react';
import { Mail, ArrowRight, Zap, Target, ShieldCheck, Factory, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  // Common animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };
  
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="bg-[#f4f7f9] overflow-hidden">
      
      {/* 1. HERO SECTION (Split UI, Floating 3D Elements) */}
      <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Subtle animated background gradients */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-sky-200/40 to-transparent rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-t from-blue-200/30 to-transparent rounded-full blur-3xl opacity-60 translate-y-1/3 -translate-x-1/4"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            
            {/* Left Content (Text) */}
            <motion.div 
              className="w-full lg:w-1/2 flex flex-col items-start text-left"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center px-3 py-1.5 rounded-full bg-white shadow-sm border border-slate-100 mb-6">
                 <span className="flex h-2 w-2 rounded-full bg-sky-500 mr-2 animate-pulse"></span>
                 <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">ISO 9001 & 14001 Certified Foundry</span>
              </motion.div>
              
              <motion.h1 variants={fadeInUp} className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
                Engineering <br />
                <span className="text-gradient">Precision</span> into <br />
                every circuit.
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed font-medium">
                High-volume, flawless PCB manufacturing. From rigid multilayers to flexible circuits, we power the hardware of tomorrow with uncompromising reliability.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
                <Link to="/contact" className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-bold shadow-xl shadow-slate-900/20 transform hover:-translate-y-1 transition-all flex justify-center items-center group">
                  Build With Us <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/products" className="w-full sm:w-auto glass text-slate-800 px-8 py-4 rounded-full font-bold hover:bg-white transition-all flex justify-center items-center">
                  Explore Capabilities
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Content (Floating Tech Image) */}
            <motion.div 
              className="w-full lg:w-1/2 relative h-[400px] lg:h-[600px] hidden md:block"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              {/* Massive floating image layer */}
              <div className="absolute inset-0 animate-float">
                <img 
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" 
                  alt="High Tech PCB Board" 
                  className="w-full h-full object-cover rounded-3xl shadow-2xl shadow-sky-900/20"
                />
                <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/20"></div>
                
                {/* Floating Glass achievement badge */}
                <div className="absolute -bottom-8 -left-8 glass rounded-2xl p-6 shadow-2xl animate-float" style={{ animationDelay: '1s' }}>
                   <div className="flex items-center space-x-4">
                     <div className="bg-sky-100 p-3 rounded-full text-sky-600">
                       <Zap className="w-8 h-8 fill-current" />
                     </div>
                     <div>
                       <p className="text-3xl font-black text-slate-900 leading-none">30+</p>
                       <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mt-1">Years Masters</p>
                     </div>
                   </div>
                </div>

                 {/* Another floating Glass badge */}
                 <div className="absolute -top-6 -right-6 glass rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '2s' }}>
                   <div className="flex items-center space-x-3">
                     <ShieldCheck className="w-6 h-6 text-green-500" />
                     <p className="font-bold text-slate-800 text-sm">100% Quality Yield</p>
                   </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES BENTO GRID */}
      <section className="py-24 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           
           <motion.div 
             initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp}
             className="mb-16 flex flex-col items-center text-center"
           >
             <h2 className="text-sky-500 font-bold tracking-widest uppercase text-sm mb-3">Core Foundry Capabilities</h2>
             <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Everything your hardware needs.</h3>
           </motion.div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Feature 1: Large Box */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                className="md:col-span-2 bg-white rounded-3xl p-10 shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-sky-500/10 transition-all duration-500 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-sky-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-bl-full rounded-tr-3xl"></div>
                <Cpu className="w-12 h-12 text-sky-500 mb-6 group-hover:scale-110 transition-transform duration-500" />
                <h4 className="text-2xl font-extrabold text-slate-900 mb-4">Multilayer Rigid Boards</h4>
                <p className="text-slate-600 font-medium max-w-md leading-relaxed">
                  High-density interconnects built with immaculate precision. From standard 4-layers to highly complex 24+ layer structures tailored for advanced computing and aerospace applications.
                </p>
              </motion.div>

              {/* Feature 2: Tall Box */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-slate-900 rounded-3xl p-10 shadow-xl relative overflow-hidden group hover:-translate-y-2 transition-all duration-500"
              >
                {/* Glowing orb inside dark card */}
                <div className="absolute -top-20 -right-20 w-48 h-48 bg-sky-500 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>
                <Factory className="w-12 h-12 text-white mb-6 relative z-10" />
                <h4 className="text-2xl font-extrabold text-white mb-4 relative z-10">High-Volume Scale</h4>
                <p className="text-slate-400 font-medium leading-relaxed relative z-10">
                  Fully automated assembly lines designed to take your prototype directly into mass production without a single hiccup in quality.
                </p>
              </motion.div>

              {/* Feature 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
                className="bg-white rounded-3xl p-10 shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-sky-500/10 transition-all duration-500 group relative overflow-hidden"
              >
                <Target className="w-12 h-12 text-sky-500 mb-6 group-hover:scale-110 transition-transform duration-500" />
                <h4 className="text-xl font-extrabold text-slate-900 mb-3">Flex & Rigid-Flex</h4>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Advanced polyimide circuits for dynamic movement environments.
                </p>
              </motion.div>

              {/* Feature 4 */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
                className="md:col-span-2 bg-gradient-to-r from-sky-500 to-blue-600 rounded-3xl p-10 shadow-xl overflow-hidden group hover:shadow-sky-500/30 transition-all duration-500 relative flex items-center justify-between"
              >
                {/* Tech background pattern overlay */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
                
                <div className="relative z-10 max-w-lg">
                  <h4 className="text-2xl md:text-3xl font-extrabold text-white mb-4">Ready to start prototyping?</h4>
                  <p className="text-sky-100 font-medium text-lg">Our engineering team guarantees a 24-hour turnaround on initial DFM checks and quotes.</p>
                </div>
                
                <div className="relative z-10 hidden md:block">
                  <button className="bg-white text-sky-600 px-8 py-4 rounded-full font-extrabold shadow-lg hover:scale-105 transition-transform flex items-center group-hover:shadow-white/20">
                     Quote Engine <ArrowRight className="ml-2 w-5 h-5" />
                  </button>
                </div>
              </motion.div>
           </div>
        </div>
      </section>

      {/* 3. INFINITE MARQUEE TESTIMONIALS */}
      <section className="py-24 bg-white overflow-hidden border-t border-slate-100">
         <div className="mb-16 text-center">
            <h2 className="text-sky-500 font-bold tracking-widest uppercase text-sm mb-3">Industry Trust</h2>
            <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">Trusted by engineers worldwide.</h3>
         </div>

         {/* Marquee Wrapper with faded edges */}
         <div className="relative w-full flex overflow-hidden mask-radial-faded py-4">
            <div className="animate-marquee flex whitespace-nowrap space-x-6 shrink-0 group hover:[animation-play-state:paused]">
               {/* 6 Reviews looping */}
               {[1, 2, 3, 4, 5, 6].map((i) => (
                 <div key={i} className="inline-flex flex-col w-[400px] whitespace-normal bg-[#f4f7f9] p-8 rounded-3xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-1">
                   <div className="flex space-x-1 mb-4 text-amber-400">
                     {[1,2,3,4,5].map(s => <svg key={s} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>)}
                   </div>
                   <p className="text-slate-700 font-medium leading-relaxed mb-6 text-lg">
                     {i % 2 === 0 
                       ? "“The multilayer boards from RF Electrotech surpassed all impedance matching requirements for our telecom project. Absolute perfection.”" 
                       : "“Never had a vendor turn around DFM feedback so quickly. Quality yield on 10k boards was literally 100%.”"}
                   </p>
                   <div className="flex items-center mt-auto">
                     <div className="w-12 h-12 bg-sky-200 rounded-full overflow-hidden mr-4 border-2 border-white shadow-sm">
                       <img src={`https://i.pravatar.cc/150?img=${i+10}`} alt="avatar" />
                     </div>
                     <div>
                       <p className="font-extrabold text-slate-900">{i%2===0 ? "Rajiv Dubey" : "Sarah Jenkins"}</p>
                       <p className="text-sm font-bold text-slate-500 uppercase">Hardware Lead</p>
                     </div>
                   </div>
                 </div>
               ))}
            </div>

            {/* Duplicate for infinite loop */}
            <div className="animate-marquee flex whitespace-nowrap space-x-6 shrink-0 group hover:[animation-play-state:paused] ml-6">
               {[1, 2, 3, 4, 5, 6].map((i) => (
                 <div key={i + 'dup'} className="inline-flex flex-col w-[400px] whitespace-normal bg-[#f4f7f9] p-8 rounded-3xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-1">
                   <div className="flex space-x-1 mb-4 text-amber-400">
                     {[1,2,3,4,5].map(s => <svg key={s} className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>)}
                   </div>
                   <p className="text-slate-700 font-medium leading-relaxed mb-6 text-lg">
                     {i % 2 === 0 
                       ? "“The multilayer boards from RF Electrotech surpassed all impedance matching requirements for our telecom project. Absolute perfection.”" 
                       : "“Never had a vendor turn around DFM feedback so quickly. Quality yield on 10k boards was literally 100%.”"}
                   </p>
                   <div className="flex items-center mt-auto">
                     <div className="w-12 h-12 bg-sky-200 rounded-full overflow-hidden mr-4 border-2 border-white shadow-sm">
                       <img src={`https://i.pravatar.cc/150?img=${i+20}`} alt="avatar" />
                     </div>
                     <div>
                       <p className="font-extrabold text-slate-900">{i%2===0 ? "Alex Chen" : "Vinay Raj"}</p>
                       <p className="text-sm font-bold text-slate-500 uppercase">Senior Engineer</p>
                     </div>
                   </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

    </div>
  );
};

export default Home;
