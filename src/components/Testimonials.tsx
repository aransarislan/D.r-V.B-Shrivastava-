import React, { useState } from 'react';
import { Star, ShieldCheck, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PATIENT_TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  const prevReview = () => {
    setDirection('left');
    setActiveIndex((prev) => (prev === 0 ? PATIENT_TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setDirection('right');
    setActiveIndex((prev) => (prev === PATIENT_TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  // Directional anim states
  const slideVariants = {
    enter: (dir: 'left' | 'right') => ({
      x: dir === 'right' ? 40 : -40,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.3, ease: 'easeOut' }
    },
    exit: (dir: 'left' | 'right') => ({
      x: dir === 'right' ? -40 : 40,
      opacity: 0,
      transition: { duration: 0.25, ease: 'easeIn' }
    })
  };

  return (
    <div id="testimonials" className="py-16 bg-slate-50 dark:bg-slate-950 duration-200 scroll-mt-12 border-t border-slate-100 dark:border-slate-800 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Title Block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 rounded-full uppercase">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-955 dark:text-white font-display">
            Words of Gratitude from Patients
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Real stories and verified clinical reviews from patients who regained their metabolic health and wellness metrics.
          </p>
        </motion.div>

        {/* Carousel Visual Frame */}
        <div className="relative bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm overflow-hidden min-h-[320px] flex flex-col justify-between">
          
          <div className="absolute top-6 right-8 text-teal-500/20 dark:text-teal-900/30">
            <Quote className="h-10 w-10 rotate-180" />
          </div>

          <div className="flex-grow">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="space-y-4"
              >
                {/* Treatment Tag */}
                <div>
                  <span className="inline-block px-3 py-1 bg-teal-55/60 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-[10px] font-black uppercase rounded tracking-wide font-mono">
                    Assisted for: {PATIENT_TESTIMONIALS[activeIndex].treatment}
                  </span>
                </div>

                {/* Stars */}
                <div className="flex space-x-1">
                  {[...Array(PATIENT_TESTIMONIALS[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 text-amber-450 fill-current" />
                  ))}
                </div>

                {/* Quote content */}
                <p className="text-sm sm:text-base leading-relaxed text-slate-650 dark:text-slate-300 italic font-semibold">
                  "{PATIENT_TESTIMONIALS[activeIndex].comment}"
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Profile details */}
          <div className="flex items-center justify-between pt-5 border-t border-slate-100 dark:border-slate-800/80 gap-3 flex-wrap mt-6">
            <div className="flex items-center space-x-2">
              <div className="h-9 w-9 rounded-full bg-teal-605 text-white font-bold flex items-center justify-center font-display text-sm">
                {PATIENT_TESTIMONIALS[activeIndex].name.charAt(0)}
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-950 dark:text-white font-display">
                  {PATIENT_TESTIMONIALS[activeIndex].name}
                </h4>
                <div className="flex items-center space-x-1.5 text-[10px] text-slate-400 font-semibold">
                  <span>{PATIENT_TESTIMONIALS[activeIndex].date}</span>
                  {PATIENT_TESTIMONIALS[activeIndex].verified && (
                    <span className="flex items-center text-teal-600 dark:text-teal-400 font-bold uppercase tracking-wide">
                      <ShieldCheck className="h-3 ml-1 w-3" /> <span>Verified Patient</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Slide Arrows */}
            <div className="flex space-x-1.5">
              <motion.button
                id="btn-prev-review"
                onClick={prevReview}
                whileTap={{ scale: 0.9 }}
                className="p-2 border.5 border-slate-205 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </motion.button>
              <motion.button
                id="btn-next-review"
                onClick={nextReview}
                whileTap={{ scale: 0.9 }}
                className="p-2 border.5 border-slate-205 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
