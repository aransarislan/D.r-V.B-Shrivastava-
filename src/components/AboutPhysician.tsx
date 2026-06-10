import React from 'react';
import { Award, Briefcase, GraduationCap, ShieldCheck, Heart, User, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data';

export default function AboutPhysician() {
  const achievements = [
    {
      icon: <GraduationCap className="h-5 w-5 text-teal-600 dark:text-teal-400" />,
      title: "M.D. (Internal Medicine)",
      subtitle: "G.S.V.M. Medical College, Kanpur",
      desc: "Completed advanced post-graduate residency focusing on systemic pharmacotherapy, advanced metabolic disorders, cardiorenal protection, and diabetes diagnostics."
    },
    {
      icon: <Briefcase className="h-5 w-5 text-teal-600 dark:text-teal-400" />,
      title: "35+ Years Elite Practice",
      subtitle: "Senior Consultant Clinician",
      desc: "Managed critical health outbreaks and complex metabolic conditions as Chief Physician across major public and state-recognized clinical institutes in Kanpur."
    },
    {
      icon: <Award className="h-5 w-5 text-teal-600 dark:text-teal-400" />,
      title: "Kanpur Health Excellence Honor",
      subtitle: "Diabetes Surveillance & Care Award",
      desc: "Awarded Lifetime Clinical Milestone accolade by the medical assembly of Kanpur for pioneering local diabetes prevention protocols."
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-teal-600 dark:text-teal-400" />,
      title: "Active RSSDI Member",
      subtitle: "Research Society Study of Diabetes",
      desc: "Consistently contributes to research study methodologies on Type 2 Diabetes reversal, maintaining high synergy with national standards."
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    }
  };

  return (
    <div id="about-doctor" className="py-20 bg-gradient-to-b from-white via-teal-50/10 to-slate-50 dark:from-slate-950 dark:via-slate-900/40 dark:to-slate-950 duration-200 overflow-hidden relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-500/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="px-4 py-1.5 text-xs font-bold tracking-widest text-teal-700 dark:text-teal-300 bg-teal-100/50 dark:bg-teal-950/45 rounded-full uppercase inline-block">
            Distinguished Physician Profile
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display max-w-2xl mx-auto">
            Decades of Clinical Authority Built on Precision and Medical Ethics
          </h2>
          <div className="mt-3 h-1 w-16 bg-teal-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Luxury Portrait & Quick Credentials Card */}
          <motion.div 
            className="lg:col-span-5 md:max-w-md mx-auto w-full"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 85, damping: 15 }}
          >
            <div className="relative group">
              {/* Premium Glow effect background */}
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-500/10 to-teal-400/20 dark:from-teal-500/5 dark:to-teal-500/10 rounded-3xl -rotate-2 scale-[1.02] blur-xl leading-none"></div>
              
              <div className="relative bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
                
                {/* Real Portrait Container */}
                <div className="relative rounded-2xl overflow-hidden aspect-square w-full shadow-md bg-slate-100">
                  <img
                    src="/src/assets/images/dr_srivastava_portrait_1781088216662.png"
                    alt="Dr. Vijay Bahadur Srivastava"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Badge Overlay */}
                  <div className="absolute top-4 left-4 bg-teal-600 text-white text-[10px] font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" /> MD Medicine Spec
                  </div>

                  {/* Trust Rating Overlay */}
                  <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md text-white text-[10px] font-bold py-1.5 px-3 rounded-xl shadow border border-white/10 flex items-center gap-1">
                    <Heart className="h-3.5 w-3.5 text-rose-500 fill-current" />
                    <span>35+ Years Trusted Care</span>
                  </div>
                </div>

                {/* Professional Status */}
                <div className="space-y-2 text-center">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                    Dr. Vijay Bahadur Srivastava
                  </h3>
                  <div className="flex items-center justify-center space-x-1.5">
                    <span className="text-xs font-semibold px-2.5 py-0.5 bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-400 rounded-full font-mono">
                      M.D. (Medicine)
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Senior Consultant General Physician
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold mt-1">
                    Reg. No: {CLINIC_INFO.regNo} (MCI Registered)
                  </p>
                </div>

                {/* Structured Trust Accolades */}
                <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Super Specialization</span>
                    <strong className="text-slate-800 dark:text-white font-medium">Diabetes & Hypertension</strong>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Primary Alma Mater</span>
                    <strong className="text-slate-800 dark:text-white font-medium">G.S.V.M. Medical College, Kanpur</strong>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500">Practice Area</span>
                    <strong className="text-slate-800 dark:text-white font-medium">Kidwai Nagar, Kanpur K Block</strong>
                  </div>
                </div>

                {/* Direct Patient Message Callout */}
                <div className="p-4 bg-teal-50/50 dark:bg-teal-950/20 border border-teal-100/50 dark:border-teal-900/30 rounded-2xl">
                  <p className="text-xs text-slate-600 dark:text-slate-350 italic leading-relaxed text-center">
                    "Managing diabetes and high blood pressure efficiently demands scientific clinical diagnostic insight coupled with precise tailored habit alignment."
                  </p>
                  <p className="text-right mt-2 text-[10px] font-bold text-teal-700 dark:text-teal-400 uppercase tracking-wider">
                    — {CLINIC_INFO.doctorName}
                  </p>
                </div>

              </div>
            </div>
          </motion.div>
          
          {/* RIGHT COLUMN: Accolades & Professional Milestones Grid */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-display flex items-center gap-2">
                <User className="h-5 w-5 text-teal-600" />
                <span>Expert Qualifications & Accomplishments</span>
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-md">
                Dr. V.B. Srivastava (M.D. Medicine) is one of Kanpur's most highly regarded non-interventional metabolic consultants. For over 35 years, he has prioritized precise, minimal pharmaceutical prescriptions supplemented by custom clinical diet plans to reverse early-stage diabetes and stabilize blood circulation numbers.
              </p>
            </motion.div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {achievements.map((item, index) => (
                <motion.div 
                  key={index} 
                  variants={itemVariants}
                  whileHover={{ y: -4, scale: 1.01, boxShadow: "0 10px 25px -5px rgba(13,148,136,0.05)" }}
                  className="flex space-x-4 items-start p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:border-teal-500/35 dark:hover:border-teal-500/40 transition-all duration-200"
                >
                  <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 shrink-0 shadow-inner">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white font-display">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-teal-650 dark:text-teal-400 font-semibold mb-1 uppercase tracking-wider font-mono">
                      {item.subtitle}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-4 p-5 bg-gradient-to-r from-teal-50 to-emerald-50/50 dark:from-slate-900 dark:to-slate-900/50 rounded-2xl border border-teal-100/30 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-550 shrink-0" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-350">Approved Reg. Authority: Medical Council of India (MCI)</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-550 shrink-0" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-350">100% Patient Privacy Guaranteed</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
