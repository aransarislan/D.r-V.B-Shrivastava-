import React from 'react';
import { Award, HeartHandshake, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const points = [
    {
      icon: <Award className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
      title: "35+ Years Clinical Expertise",
      desc: "Dr. V.B. Srivastava's extensive background in Internal Medicine provides unparalleled diagnostic precision for chronic and acute illnesses in Kanpur."
    },
    {
      icon: <HeartHandshake className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
      title: "Patient-First Minimally Prescriptive Care",
      desc: "We focus on real root-cause analysis. Our treatment protocols emphasize dietary re-engineering, limiting high drug doses wherever safe."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
      title: "Pristine Digital-First Reception",
      desc: "Instant booking IDs, secure offline-compliant SSL storage, digital prescriptions on WhatsApp, and active automated teleconsultation links."
    },
    {
      icon: <Zap className="h-6 w-6 text-teal-600 dark:text-teal-400" />,
      title: "Active Metabolic Surveillance",
      desc: "Comprehensive diagnostic suite for blood sugar tracking and continuous circulatory blood pressure charting to pre-empt cardiorenal damage."
    }
  ];

  return (
    <div className="py-20 bg-white dark:bg-slate-900 duration-200 border-t border-slate-100 dark:border-slate-850 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center mb-16">
          <span className="px-4 py-1.5 text-xs font-bold tracking-widest text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 rounded-full uppercase inline-block">
            Our Standard of Care
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display">
            Why Patients Trust Dr. V.B. Srivastava Clinic
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Combining classic diagnostic clinical accuracy with modern digital health records, we deliver peak safety metrics.
          </p>
          <div className="mt-3 h-1 w-12 bg-teal-500 mx-auto rounded-full"></div>
        </div>

        {/* Dynamic Grid Layout */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {points.map((pt, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1, type: "spring", stiffness: 80 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="p-6 bg-slate-50 dark:bg-slate-850 border border-slate-205 dark:border-slate-800 rounded-3xl transition-all duration-300 relative group shadow-sm hover:shadow-md hover:border-teal-500/30"
            >
              {/* Top Accent Icon */}
              <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl w-fit shadow-xs group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                <span className="group-hover:text-white transition-colors duration-300">
                  {pt.icon}
                </span>
              </div>

              <h3 className="mt-5 text-md font-extrabold text-slate-900 dark:text-white font-display leading-snug">
                {pt.title}
              </h3>
              
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                {pt.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
