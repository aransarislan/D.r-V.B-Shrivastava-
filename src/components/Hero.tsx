import React, { useState, useEffect } from 'react';
import { Calendar, Phone, MessageSquare, MapPin, Award, CheckCircle2, ShieldAlert, Stethoscope, Heart, Activity, ClipboardCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data';

interface HeroProps {
  onBookClick: () => void;
  onCallClick: () => void;
}

// Highly performant mounting live ticker for clinical counters
function AnimatedCounter({ value, duration = 1200, suffix = "" }: { value: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    // Linear increase rate based on total runtime duration
    const stepTime = Math.max(Math.floor(duration / end), 20);
    const increment = Math.ceil(end / (duration / stepTime));

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function Hero({ onBookClick, onCallClick }: HeroProps) {
  
  const handleDirectionsClick = () => {
    const mapSection = document.getElementById('contact-details');
    if (mapSection) {
      mapSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent("Hello Dr. V.B. Srivastava Clinic, I would like to enquire about clinical timings and schedule an appointment.");
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp.replace('+', '')}?text=${text}`, '_blank');
  };

  // Motion container variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-teal-50/20 via-white to-teal-50/45 dark:from-slate-950 dark:via-slate-900/90 dark:to-slate-950 duration-200 border-b border-slate-205 dark:border-slate-800/80">
      
      {/* Geometric background grid lines overlay */}
      <div className="absolute inset-0 -z-10 geometric-grid-pattern dark:geometric-grid-pattern-dark opacity-100"></div>
      <div className="absolute inset-x-0 top-0 h-[500px] -z-10 geometric-dot-pattern dark:geometric-dot-pattern-dark opacity-85"></div>
      
      {/* Decorative Geometric Blur Orbs */}
      <div className="absolute top-12 right-12 -z-10 h-[320px] w-[320px] rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-500/5"></div>
      <div className="absolute bottom-16 left-8 -z-10 h-[280px] w-[280px] rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/5"></div>

      {/* Floating Medical Icons */}
      <div className="absolute top-[20%] left-[5%] animate-float -z-10 text-teal-500/20 dark:text-teal-400/10 hidden md:block select-none pointer-events-none">
        <Stethoscope className="h-10 w-10" />
      </div>
      <div className="absolute top-[25%] right-[10%] animate-float-reversed -z-10 text-teal-600/20 dark:text-teal-400/10 hidden md:block select-none pointer-events-none">
        <Heart className="h-12 w-12" />
      </div>
      <div className="absolute bottom-[20%] left-[12%] animate-float-reversed -z-10 text-emerald-500/15 dark:text-emerald-400/10 hidden md:block select-none pointer-events-none">
        <Activity className="h-10 w-10" />
      </div>
      <div className="absolute bottom-[25%] right-[8%] animate-float -z-10 text-teal-500/15 dark:text-teal-400/10 hidden md:block select-none pointer-events-none">
        <ClipboardCheck className="h-11 w-11" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20 relative">
        {/* Subtle structural axis lines to match Geometric Balance */}
        <div className="absolute left-0 top-0 h-full w-px bg-slate-200/40 dark:bg-slate-800/20 hidden lg:block"></div>
        <div className="absolute right-0 top-0 h-full w-px bg-slate-200/40 dark:bg-slate-800/20 hidden lg:block"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy Column */}
          <motion.div 
            className="lg:col-span-7 space-y-6 md:space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            
            {/* Tagline Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-teal-100/70 dark:bg-teal-950/45 border border-teal-200/40 dark:border-teal-800/60 rounded-full px-4 py-1.5 text-teal-850 dark:text-teal-300"
            >
              <Award className="h-4 w-4" />
              <span className="text-xs font-black uppercase tracking-wider">Expert Clinical Care & Diagnosis</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h2 
              variants={itemVariants}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-955 dark:text-white font-display leading-[1.1] sm:leading-[1.15]"
            >
              Regain Vitality. <br />
              <span className="text-teal-600 dark:text-teal-400">Trusted Metabolic</span> Specialist in Kanpur.
            </motion.h2>

            {/* Quick Profile Bio Summary */}
            <motion.p 
              variants={itemVariants}
              className="text-md sm:text-lg text-slate-600 dark:text-slate-350 leading-relaxed max-w-2xl font-semibold"
            >
              Restore fasting sugar control and stabilize chronic blood pressure. <strong>{CLINIC_INFO.doctorName}</strong> combines over 35 years of dedicated medical diagnosis with modern evidence-based therapeutic programs near LIC Office, Kidwai Nagar.
            </motion.p>

            {/* Dynamic Counters Row */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-3 gap-6 py-6 border-y border-slate-200/60 dark:border-slate-800/60"
            >
              <div>
                <p id="stat-experience" className="text-2xl sm:text-3.5xl font-black text-teal-600 dark:text-teal-400 font-display">
                  <AnimatedCounter value={35} suffix="+" />
                </p>
                <p className="text-[10px] sm:text-[11px] font-black text-slate-450 dark:text-slate-400 uppercase tracking-widest mt-1">Years Practice</p>
              </div>

              <div>
                <p id="stat-patients" className="text-2xl sm:text-3.5xl font-black text-teal-600 dark:text-teal-400 font-display font-mono">
                  <AnimatedCounter value={25} suffix="K+" />
                </p>
                <p className="text-[10px] sm:text-[11px] font-black text-slate-450 dark:text-slate-400 uppercase tracking-widest mt-1">Satisfied patients</p>
              </div>

              <div>
                <p id="stat-recovery" className="text-2xl sm:text-3.5xl font-black text-teal-600 dark:text-teal-400 font-display">
                  <AnimatedCounter value={99} suffix="%" />
                </p>
                <p className="text-[10px] sm:text-[11px] font-black text-slate-450 dark:text-slate-400 tracking-widest uppercase mt-1">Vascular Accuracy</p>
              </div>
            </motion.div>

            {/* Visual Value Props */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pb-2"
            >
              <div className="flex items-center space-x-2.5 text-slate-700 dark:text-slate-300 font-semibold">
                <CheckCircle2 className="h-5 w-5 text-teal-600 dark:text-teal-500 shrink-0" />
                <span className="text-sm">Specialist M.D. (Medicine)</span>
              </div>
              <div className="flex items-center space-x-2.5 text-slate-700 dark:text-slate-300 font-semibold">
                <CheckCircle2 className="h-5 w-5 text-teal-600 dark:text-teal-500 shrink-0" />
                <span className="text-sm">Clinical Diabetes Management</span>
              </div>
              <div className="flex items-center space-x-2.5 text-slate-700 dark:text-slate-300 font-semibold">
                <CheckCircle2 className="h-5 w-5 text-teal-600 dark:text-teal-500 shrink-0" />
                <span className="text-sm">DASH Blood Pressure Protocols</span>
              </div>
              <div className="flex items-center space-x-2.5 text-slate-700 dark:text-slate-300 font-semibold">
                <CheckCircle2 className="h-5 w-5 text-teal-600 dark:text-teal-500 shrink-0" />
                <span className="text-sm">Safe In-Clinic & Video consult</span>
              </div>
            </motion.div>

            {/* CTA GRID BUTTONS */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row flex-wrap gap-4 items-stretch sm:items-center"
            >
              <div className="relative group">
                {/* Pulsative Ring Background */}
                <div className="absolute -inset-0.5 rounded-xl bg-teal-500/30 dark:bg-teal-400/20 blur-sm animate-pulse-ring pointer-events-none"></div>
                <motion.button
                  id="btn-hero-book"
                  onClick={onBookClick}
                  whileHover={{ scale: 1.04, boxShadow: "0 10.5px 20px -3px rgba(13,148,136,0.25)" }}
                  whileTap={{ scale: 0.96 }}
                  className="relative w-full flex items-center justify-center space-x-2.5 bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-500 hover:from-teal-700 hover:to-emerald-600 active:from-teal-800 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all sm:w-auto cursor-pointer border border-teal-400/20"
                >
                  <Calendar className="h-5 w-5 animate-pulse" />
                  <span>Book Appointment</span>
                </motion.button>
              </div>

              <motion.button
                id="btn-hero-call"
                onClick={onCallClick}
                whileHover={{ scale: 1.02, backgroundColor: "var(--color-teal-50)" }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center space-x-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-750 text-slate-800 dark:text-slate-100 font-bold py-4 px-6 rounded-xl transition-colors shadow-sm cursor-pointer"
              >
                <Phone className="h-4 w-4 text-teal-600 shrink-0" />
                <span>Call Main Shift</span>
              </motion.button>

              <motion.button
                id="btn-hero-whatsapp"
                onClick={openWhatsApp}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-4 px-6 rounded-xl transition-colors shadow-md cursor-pointer"
              >
                <MessageSquare className="h-4 w-4 text-white shrink-0" />
                <span>WhatsApp Desk</span>
              </motion.button>

              <motion.button
                id="btn-hero-directions"
                onClick={handleDirectionsClick}
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.975 }}
                className="flex items-center justify-center space-x-2 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-720 dark:text-slate-300 font-bold py-4 px-5 rounded-xl transition-colors cursor-pointer"
              >
                <MapPin className="h-4 w-4 text-rose-500 shrink-0" />
                <span>Get Directions</span>
              </motion.button>

            </motion.div>

          </motion.div>

          {/* Graphical Trust Image Column */}
          <motion.div 
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, x: 40, rotate: 1 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 15, delay: 0.2 }}
          >
            <div className="relative">
              
              {/* Trust Card Background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-600 to-emerald-500 rounded-3xl rotate-3 scale-95 opacity-20 blur-sm"></div>
              
              {/* Main doctor card container */}
              <motion.div 
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-3xl p-6 sm:p-8 max-w-sm shadow-xl space-y-6 transition-all duration-200"
              >
                
                {/* Doctor Header Profile */}
                <div className="flex items-center space-x-4">
                  <div className="relative flex-shrink-0">
                    <img
                      src="/src/assets/images/dr_srivastava_portrait_1781088216662.png"
                      alt="Dr. Vijay Bahadur Srivastava MD"
                      referrerPolicy="no-referrer"
                      className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl object-cover border-2 border-teal-500"
                    />
                    <span className="absolute bottom-0 right-0 block h-4 w-4 rounded-full bg-emerald-550 border-2 border-white dark:border-slate-850"></span>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900 dark:text-white font-display">
                      {CLINIC_INFO.doctorName}
                    </h3>
                    <p className="text-xs font-extrabold text-teal-600 dark:text-teal-400 font-mono tracking-wide uppercase">
                      {CLINIC_INFO.degree}
                    </p>
                    <p className="text-[11px] text-slate-400 font-semibold mt-0.5">
                      Consultant General Physician
                    </p>
                  </div>
                </div>

                {/* Live Timings Status widget */}
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-4 space-y-2 border border-slate-200/50 dark:border-slate-800">
                  <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-450 dark:text-slate-400">Clinic Timings (K Block K.N.)</span>
                  <div className="text-xs space-y-1.5 font-semibold text-slate-700 dark:text-slate-350 font-sans">
                    <p className="flex justify-between">
                      <span className="text-slate-500">Morning:</span>
                      <strong className="text-slate-900 dark:text-white font-semibold">{CLINIC_INFO.timings.morning}</strong>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-slate-500">Evening:</span>
                      <strong className="text-slate-900 dark:text-white font-semibold">{CLINIC_INFO.timings.evening}</strong>
                    </p>
                    <p className="flex justify-between text-teal-605 dark:text-teal-400">
                      <span>Shift Days:</span>
                      <strong className="font-extrabold">{CLINIC_INFO.timings.days.split(' ')[0]}</strong>
                    </p>
                  </div>
                </div>

                {/* Emergency Hot Call Line */}
                <div className="flex items-center space-x-3 p-3.5 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/35 rounded-2xl">
                  <span className="p-2 rounded-xl bg-rose-500 text-white shrink-0"><ShieldAlert className="h-5 w-5" /></span>
                  <div>
                    <p className="text-[10px] text-rose-600 dark:text-rose-450 font-extrabold uppercase tracking-wide">Emergency Support</p>
                    <a href={`tel:${CLINIC_INFO.emergency.phone}`} className="text-sm font-black font-mono text-rose-700 dark:text-rose-300 hover:underline">
                      {CLINIC_INFO.emergency.phone}
                    </a>
                  </div>
                </div>

              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
