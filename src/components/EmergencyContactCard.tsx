import React from 'react';
import { ShieldAlert, Phone, MapPin, ExternalLink, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data';

export default function EmergencyContactCard() {
  const handleDialClick = () => {
    window.location.href = `tel:${CLINIC_INFO.phones[0]}`;
  };

  return (
    <div className="py-12 bg-white dark:bg-slate-900 duration-200 overflow-hidden relative border-t border-slate-100 dark:border-slate-850">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 90, damping: 15 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-rose-500/10 via-amber-500/5 to-transparent border border-rose-550/20 dark:border-rose-500/30 p-6 sm:p-10 shadow-xl"
        >
          {/* Pulsing visual alert ring */}
          <div className="absolute top-4 right-4 flex items-center space-x-1.5 bg-rose-50 dark:bg-rose-950/60 px-3 py-1 rounded-full border border-rose-100 dark:border-rose-900/40">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-550 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-rose-700 dark:text-rose-300">
              Active Shift Helpline
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Column 1: Info */}
            <div className="md:col-span-8 space-y-4">
              <div className="flex items-center space-x-3 text-rose-605">
                <ShieldAlert className="h-7 w-7 text-rose-600 animate-bounce" />
                <h3 className="text-xl sm:text-2xl font-black font-display text-slate-900 dark:text-white">
                  Emergency Medical Support & Critical Care Guide
                </h3>
              </div>
              
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-medium">
                For sudden unconsciousness, unstable cardiac discomfort (jaw/left arm pain), acute respiratory distress, or severe diabetic shock, call our direct line immediately. 
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start space-x-2.5 text-xs">
                  <Clock className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 dark:text-slate-205 block font-semibold">Shift Hours</strong>
                    <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px] block">{CLINIC_INFO.timings.days}</span>
                    <span className="text-slate-500 dark:text-slate-400 font-mono text-[10px] block mt-0.5">Morn: {CLINIC_INFO.timings.morning} | Eve: {CLINIC_INFO.timings.evening}</span>
                  </div>
                </div>
                <div className="flex items-start space-x-2.5 text-xs">
                  <MapPin className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 dark:text-slate-205 block font-semibold">Immediate Directions</strong>
                    <a 
                      href={CLINIC_INFO.mapCoordinateLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-0.5 mt-0.5"
                    >
                      <span>Kidwai Nagar, K Block</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 2: Direct CTA Buttons */}
            <div className="md:col-span-4 flex flex-col gap-3.5 w-full">
              
              <motion.button
                onClick={handleDialClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg cursor-pointer text-sm"
              >
                <Phone className="h-4 w-4 text-white shrink-0 animate-pulse" />
                <span>Call Emergency Dial</span>
              </motion.button>

              <div className="text-center">
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                  National Ambulance Hotline: dial <strong className="text-slate-600 dark:text-slate-300">102</strong> or <strong className="text-slate-600 dark:text-slate-300">108</strong>
                </p>
              </div>

            </div>

          </div>

        </motion.div>
      </div>
    </div>
  );
}
