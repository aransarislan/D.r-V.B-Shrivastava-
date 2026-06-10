import React, { useState } from 'react';
import { ChevronDown, HelpCircle, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CLINIC_FAQS, CLINIC_INFO } from '../data';

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div id="faqs" className="py-16 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 duration-200 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Header Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-700 dark:text-teal-300 bg-teal-55 dark:bg-teal-950/40 rounded-full uppercase">
            Support Center
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-955 dark:text-white font-display">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Find answers to common questions about appointment bookings, shift timings, teleconsultations, and first-time guidelines.
          </p>
        </motion.div>

        {/* FAQs Accordion Block */}
        <div className="space-y-4">
          {CLINIC_FAQS.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <motion.div
                key={index}
                id={`faq-item-${index}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-slate-50 dark:bg-slate-850 border border-slate-205 dark:border-slate-850/80 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  id={`btn-faq-toggle-${index}`}
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex justify-between items-center p-5 text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <HelpCircle className="h-5 w-5 text-teal-605 shrink-0" />
                    <span className="text-sm font-bold text-slate-900 dark:text-white font-display">
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  >
                    <ChevronDown className="h-4.5 w-4.5 text-slate-400 dark:text-slate-500" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-slate-655 dark:text-slate-300 text-xs sm:text-sm leading-relaxed border-t border-slate-200 dark:border-slate-800">
                        <p className="font-medium">{faq.answer}</p>
                        {faq.category && (
                          <span className="inline-block mt-3 text-[9px] uppercase font-bold tracking-wider text-teal-700 bg-teal-50 dark:bg-teal-950/40 px-2 py-0.5 rounded font-mono">
                            Topic: {faq.category}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Floating Call Assistance Box */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-10 p-5 rounded-2xl bg-teal-500/5 dark:bg-teal-400/5 border border-teal-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <div className="flex items-center space-x-3.5 flex-col sm:flex-row gap-2">
            <div className="p-3 bg-teal-606 bg-teal-600 text-white rounded-xl"><PhoneCall className="h-5 w-5" /></div>
            <div>
              <h4 className="font-extrabold text-sm text-slate-900 dark:text-white font-display">Still have unanswered medical queries?</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Call Dr. V.B. Srivastava clinic direct desk helpline support.</p>
            </div>
          </div>
          <motion.a
            id="faq-call-helpline"
            href={`tel:${CLINIC_INFO.phones[0]}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="bg-slate-900 hover:bg-slate-850 dark:bg-slate-800 text-white font-bold py-3 px-5 rounded-xl text-xs transition-colors tracking-wider uppercase inline-block cursor-pointer"
          >
            Call {CLINIC_INFO.phones[0].split(' ')[1]}
          </motion.a>
        </motion.div>

      </div>
    </div>
  );
}
