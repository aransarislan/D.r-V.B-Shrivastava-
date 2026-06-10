import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ClinicGallery() {
  const slides = [
    {
      url: "/src/assets/images/clinic_gallery_reception_1781088234428.png",
      title: "State-of-the-Art Lounge",
      desc: "Warm clinical outpatient reception desk designed to ensure immediate physical comfort and luxury welcoming aesthetics."
    },
    {
      url: "/src/assets/images/clinic_gallery_office_1781088251118.png",
      title: "Consulting Suite",
      desc: "Dr. V.B. Srivastava's private clinical diagnosis room equipped with modern diagnostic tools and metrics dashboards."
    },
    {
      url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop",
      title: "Clean Clinical Sanctuary",
      desc: "Pristine testing corridors following absolute hygiene and infection control rules aligned with national healthcare guidelines."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setDirection('left');
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection('right');
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir: 'left' | 'right') => ({
      x: dir === 'right' ? '100%' : '-100%',
      opacity: 0
    }),
    center: {
      x: '0%',
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    },
    exit: (dir: 'left' | 'right') => ({
      x: dir === 'right' ? '-100%' : '100%',
      opacity: 0,
      transition: { duration: 0.5, ease: 'easeIn' }
    })
  };

  return (
    <div className="py-20 bg-slate-50 dark:bg-slate-950 duration-200 border-t border-slate-150 dark:border-slate-850 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <span className="px-4 py-1.5 text-xs font-bold tracking-widest text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 rounded-full uppercase inline-block">
            <span className="flex items-center gap-1.5">
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Clinic Environment</span>
            </span>
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display">
            A Glimpse Into Our Premium Healing Space
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Pristine, fully sterilized consultation rooms designed for patient wellness and clinical focus.
          </p>
          <div className="mt-3 h-1 w-12 bg-teal-500 mx-auto rounded-full"></div>
        </div>

        {/* Outer Slider Frame */}
        <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 shadow-lg overflow-hidden max-w-4xl mx-auto">
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-950">
            
            {/* Animating Images */}
            <AnimatePresence mode="popLayout" custom={direction}>
              <motion.img
                key={currentIndex}
                src={slides[currentIndex].url}
                alt={slides[currentIndex].title}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>

            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent p-6 sm:p-10 flex flex-col justify-end">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-1.5 text-white max-w-xl"
              >
                <h3 className="text-lg sm:text-xl font-bold font-display tracking-tight text-teal-300">
                  {slides[currentIndex].title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-205 leading-relaxed font-semibold">
                  {slides[currentIndex].desc}
                </p>
              </motion.div>
            </div>

            {/* Control Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-905/70 hover:bg-slate-900/90 text-white backdrop-blur-md cursor-pointer transition-colors shadow"
              title="Previous Slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-905/70 hover:bg-slate-900/90 text-white backdrop-blur-md cursor-pointer transition-colors shadow"
              title="Next Slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-4 pb-1">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > currentIndex ? 'right' : 'left');
                  setCurrentIndex(i);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === currentIndex ? 'w-6 bg-teal-500' : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                }`}
                title={`Go to slide ${i + 1}`}
              ></button>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
