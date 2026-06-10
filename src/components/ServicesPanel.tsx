import React, { useState } from 'react';
import { Activity, Heart, Stethoscope, Thermometer, ClipboardCheck, Sparkles, AlertCircle, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CLINIC_SERVICES } from '../data';

export default function ServicesPanel() {
  const [selectedService, setSelectedService] = useState<string>('diabetes');

  const getServiceIcon = (name: string) => {
    switch (name) {
      case 'Activity':
        return <Activity className="h-6 w-6 text-teal-600 dark:text-teal-400" />;
      case 'Heart':
        return <Heart className="h-6 w-6 text-rose-500" />;
      case 'Stethoscope':
        return <Stethoscope className="h-6 w-6 text-teal-600 dark:text-teal-400" />;
      case 'Thermometer':
        return <Thermometer className="h-6 w-6 text-sky-500" />;
      case 'ClipboardCheck':
        return <ClipboardCheck className="h-6 w-6 text-teal-600 dark:text-teal-400" />;
      default:
        return <Sparkles className="h-6 w-6 text-amber-500" />;
    }
  };

  const activeServiceData = CLINIC_SERVICES.find(s => s.id === selectedService) || CLINIC_SERVICES[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120, damping: 15 } }
  };

  return (
    <div id="services" className="py-16 bg-white dark:bg-slate-900 duration-200 border-t border-slate-100 dark:border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title block */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 rounded-full uppercase">
            Specialized Care
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-955 dark:text-white font-display">
            Clinical Services & Treatments Offered
          </h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Professional internal medicine diagnostics targeting chronic cardiovascular and endocrine conditions, supported by over 35 years of medical expertise.
          </p>
        </motion.div>

        {/* Dynamic Grid selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Options side panel */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3"
          >
            {CLINIC_SERVICES.map((service) => (
              <motion.button
                key={service.id}
                id={`btn-service-${service.id}`}
                variants={itemVariants}
                whileHover={{ x: 4, scale: 1.005 }}
                onClick={() => setSelectedService(service.id)}
                className={`flex items-center space-x-4 p-4 rounded-2xl text-left border transition-all duration-200 ${
                  selectedService === service.id
                    ? 'border-teal-500/40 bg-teal-50/50 dark:bg-teal-950/20 shadow-sm'
                    : 'border-slate-200 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-850 bg-white dark:bg-slate-900'
                }`}
              >
                <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                  {getServiceIcon(service.iconName)}
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-slate-955 dark:text-white font-display">
                    {service.title}
                  </h4>
                  <p className="text-xs text-slate-450 dark:text-slate-400 truncate max-w-[200px]">
                    {service.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* Detailed Info Card */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 85, damping: 15 }}
            className="lg:col-span-7 bg-slate-50 dark:bg-slate-850 border border-slate-205 dark:border-slate-850 rounded-3xl p-6 sm:p-8 min-h-[380px] flex flex-col justify-between"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedService}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6 flex-grow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-3 pb-4 border-b border-slate-200/60 dark:border-slate-800">
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-850">
                      {getServiceIcon(activeServiceData.iconName)}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-xl text-slate-955 dark:text-white font-display">
                        {activeServiceData.title}
                      </h3>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-teal-605 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 px-2 py-0.5 rounded-full">
                        Primary Specialization
                      </span>
                    </div>
                  </div>

                  <div className="space-y-5 mt-5">
                    <div>
                      <p className="text-sm text-slate-650 dark:text-slate-300 leading-relaxed">
                        {activeServiceData.description}
                      </p>
                    </div>

                    <div className="bg-white dark:bg-slate-950 rounded-2xl p-5 border border-slate-205/60 dark:border-slate-850 space-y-3">
                      <h4 className="text-xs uppercase font-extrabold text-slate-400 flex items-center space-x-2">
                        <AlertCircle className="h-4 w-4 text-amber-500 shrink-0" />
                        <span>Key Symptoms to Map & Discuss</span>
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-slate-700 dark:text-slate-350">
                        {activeServiceData.symptoms.map((symptom, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0"></span>
                            <span>{symptom}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-teal-500/5 dark:bg-teal-400/5 rounded-2xl p-5 border border-teal-500/20 space-y-2 mt-5">
                  <h4 className="text-xs uppercase font-extrabold text-teal-700 dark:text-teal-400 flex items-center space-x-2">
                    <Bookmark className="h-4 w-4" />
                    <span>Clinical Advice by Dr. V.B. Srivastava</span>
                  </h4>
                  <p className="text-xs text-slate-650 dark:text-slate-300 leading-relaxed font-semibold">
                    {activeServiceData.tips}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
