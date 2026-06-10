import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, Calendar, ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutPhysician from './components/AboutPhysician';
import WhyChooseUs from './components/WhyChooseUs';
import ClinicGallery from './components/ClinicGallery';
import EmergencyContactCard from './components/EmergencyContactCard';
import ServicesPanel from './components/ServicesPanel';
import DiagnosticSuite from './components/DiagnosticSuite';
import BookingWizard from './components/BookingWizard';
import HealthBlog from './components/HealthBlog';
import FAQs from './components/FAQs';
import Testimonials from './components/Testimonials';
import ContactFooter from './components/ContactFooter';
import AdminPanel from './components/AdminPanel';
import { CLINIC_INFO } from './data';
import { auth } from './firebase';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor auth status to sync header badge
  useEffect(() => {
    const unsub = auth.onAuthStateChanged((user) => {
      if (user && user.email === 'ba4066924@gmail.com') {
        setIsAdminLoggedIn(true);
      } else {
        setIsAdminLoggedIn(false);
      }
    });

    // Handle scroll position listeners for accessibility anchors
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      unsub();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleAdminLogout = async () => {
    await auth.signOut();
    setIsAdminLoggedIn(false);
    setCurrentView('home');
  };

  const scrollToSection = (id: string) => {
    // If we're not on home page, route to home first
    if (currentView !== 'home') {
      setCurrentView('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const openWhatsApp = () => {
    const text = encodeURIComponent("Hello Dr. V.B. Srivastava Clinic, I would like to schedule a clinical checkup appointment.");
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp.replace('+', '')}?text=${text}`, '_blank');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen font-sans dark:bg-slate-950 duration-200 selection:bg-teal-500/30 selection:text-teal-900">
      
      {/* 1. Header Navigation Bar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        isAdminLoggedIn={isAdminLoggedIn}
        onLogout={handleAdminLogout}
      />

      {/* 2. Main Workstation Routing with page-turn transitions */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.22 }}
          >
            {currentView === 'home' && (
              <div id="home-view-wrapper">
                
                {/* Hero welcome hook */}
                <Hero
                  onBookClick={() => scrollToSection('booking-wizard')}
                  onCallClick={() => {
                    window.location.href = `tel:${CLINIC_INFO.phones[0]}`;
                  }}
                />

                {/* Doctor biodata profile */}
                <AboutPhysician />

                {/* Why Patients Support Us Section */}
                <WhyChooseUs />

                {/* Clinic slider gallery */}
                <ClinicGallery />

                {/* Medical specialized services & symptoms */}
                <ServicesPanel />

                {/* Interactive assessment center */}
                <DiagnosticSuite />

                {/* Secure appointment scheduler intake */}
                <BookingWizard />

                {/* Critical support hotlines */}
                <EmergencyContactCard />

                {/* Testimonials and Patient gratitude sliders */}
                <Testimonials />

                {/* General Clinic Support FAQ Center */}
                <FAQs />

              </div>
            )}

            {/* Individual focus views for clean navigation */}
            {currentView === 'services' && <ServicesPanel />}
            {currentView === 'diagnostics' && <DiagnosticSuite />}
            {currentView === 'blog' && <HealthBlog />}
            {currentView === 'faqs' && <FAQs />}
            {currentView === 'admin' && <AdminPanel />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. Global Information Footer with Lead Gen Inquiries and Maps Embed */}
      <ContactFooter />

      {/* 4. UNIVERSAL FLOATING ACTIONS ACCESSIBILITY DOCK */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center space-y-3 print:hidden">
        
        {/* Scroll back to top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              onClick={scrollToTop}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 bg-slate-900/80 hover:bg-slate-900 text-white dark:bg-slate-800 dark:hover:bg-slate-700/90 rounded-2xl shadow-lg backdrop-blur-md border border-slate-700/20 cursor-pointer"
              title="Scroll back to top"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating Quick WhatsApp Anchor */}
        <motion.button
          onClick={openWhatsApp}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, transition: { delay: 0.4 } }}
          className="p-4 bg-emerald-500 hover:bg-emerald-650 text-white rounded-3xl shadow-lg border border-emerald-400/20 cursor-pointer flex items-center justify-center"
          title="Direct WhatsApp Helpline"
        >
          <MessageSquare className="h-5.5 w-5.5" />
        </motion.button>

        {/* Floating Helpline Hotline */}
        <motion.a
          href={`tel:${CLINIC_INFO.phones[0]}`}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, transition: { delay: 0.5 } }}
          className="p-4 bg-teal-600 hover:bg-teal-700 text-white rounded-3xl shadow-lg border border-teal-500/20 cursor-pointer flex items-center justify-center"
          title={`Call Clinic Desk: ${CLINIC_INFO.phones[0]}`}
        >
          <Phone className="h-5.5 w-5.5" />
        </motion.a>

        {/* Floating Appointment Quick Trigger */}
        <motion.button
          onClick={() => scrollToSection('booking-wizard')}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1, transition: { delay: 0.6 } }}
          className="p-4 bg-teal-500 hover:bg-teal-550 text-white rounded-3xl shadow-lg border border-teal-400/20 cursor-pointer flex items-center justify-center"
          title="Book Appointment"
        >
          <Calendar className="h-5.5 w-5.5" />
        </motion.button>

      </div>

    </div>
  );
}
