import React, { useState, useEffect } from 'react';
import { Stethoscope, Menu, X, Moon, Sun, Phone, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  isAdminLoggedIn: boolean;
  onLogout: () => void;
}

export default function Navbar({ currentView, setCurrentView, isAdminLoggedIn, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Sync theme with document class list robustly on first load
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');
    localStorage.setItem('theme', initialTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  };

  const pages = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'diagnostics', label: 'Self-Assess' },
    { id: 'blog', label: 'Health Blog' },
    { id: 'faqs', label: 'FAQs' }
  ];

  const handleNavigate = (id: string) => {
    setCurrentView(id);
    setIsOpen(false);
    
    // Smooth scroll back to top except when selecting diagnostics or target id
    if (id === 'home' || id === 'blog' || id === 'faqs') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 sm:h-20">
          
          {/* Logo / Brand Info */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavigate('home')}>
            <div className="p-2.5 rounded-xl bg-teal-600 dark:bg-teal-700 text-white shadow-sm flex items-center justify-center">
              <Stethoscope className="h-6 w-6" id="nav-stethoscope-icon" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white font-display leading-tight">
                Dr. V.B. Srivastava Clinic
              </h1>
              <p className="text-[10px] sm:text-xs text-teal-600 dark:text-teal-400 font-medium tracking-wide flex items-center">
                M.D. (Medicine) • Kidwai Nagar Kanpur
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {pages.map((page) => (
              <button
                key={page.id}
                id={`nav-${page.id}`}
                onClick={() => handleNavigate(page.id)}
                className={`relative px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-250 ${
                  currentView === page.id
                    ? 'text-teal-600 dark:text-teal-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="relative z-10">{page.label}</span>
                {currentView === page.id && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 bg-teal-50/70 dark:bg-teal-950/30 rounded-lg -z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {currentView === page.id && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-teal-500 dark:bg-teal-400 rounded-full z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}

            {/* Admin Command Indicator */}
            {isAdminLoggedIn ? (
              <button
                id="nav-admin"
                onClick={() => handleNavigate('admin')}
                className={`flex items-center space-x-1 px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono tracking-wider uppercase border text-amber-600 border-amber-500/30 bg-amber-50 dark:bg-amber-950/20`}
              >
                <UserCheck className="h-3.5 w-3.5" />
                <span>Admin Active</span>
              </button>
            ) : (
              <button
                id="nav-admin-login"
                onClick={() => handleNavigate('admin')}
                className={`px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 hover:text-teal-600 dark:hover:text-teal-400`}
              >
                Clinic Admin
              </button>
            )}
          </div>

          {/* Nav Right Utility Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Theme Toggle */}
            <button
              id="theme-toggler"
              onClick={toggleTheme}
              aria-label="Toggle theme mode"
              className="p-2.5 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-850 transition-colors"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-slate-600" />}
            </button>

            {/* Fast WhatsApp Call Action */}
            <a
              id="nav-top-emergency"
              href={`tel:${CLINIC_INFO.phones[0]}`}
              className="flex items-center space-x-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" />
              <span>{CLINIC_INFO.phones[0].split(' ')[1]}</span>
            </a>
          </div>

          {/* Mobile hamburger menu & Theme Toggle */}
          <div className="flex items-center space-x-2 md:hidden">
            {/* Quick Mobile Theme Toggle */}
            <button
              id="mobile-theme-toggler"
              onClick={toggleTheme}
              className="p-2.5 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-slate-600" />}
            </button>

            {/* Hamburger Button */}
            <button
              id="hamburger-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-2 animate-fadeIn duration-150">
          {pages.map((page) => (
            <button
              key={page.id}
              onClick={() => handleNavigate(page.id)}
              className={`block w-full text-left px-4 py-3 rounded-xl text-md font-bold transition-colors ${
                currentView === page.id
                  ? 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/30'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50'
              }`}
            >
              {page.label}
            </button>
          ))}
          
          <button
            onClick={() => handleNavigate('admin')}
            className={`block w-full text-left px-4 py-3 rounded-xl text-md font-bold transition-colors ${
              currentView === 'admin'
                ? 'text-amber-600 bg-amber-50 dark:bg-amber-950/25'
                : 'text-slate-400 dark:text-slate-500 hover:bg-slate-100'
            }`}
          >
            Clinic Admin Panel
          </button>

          {isAdminLoggedIn && (
            <button
              onClick={onLogout}
              className="block w-full text-left px-4 py-3 text-red-600 text-md font-bold hover:bg-red-50 dark:hover:bg-red-950/20 rounded-xl"
            >
              Sign Out Admin Session
            </button>
          )}

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-col space-y-3">
            <a
              href={`tel:${CLINIC_INFO.phones[0]}`}
              className="flex items-center justify-center space-x-2 bg-teal-600 text-white py-3 px-4 rounded-xl text-sm font-bold shadow-sm"
            >
              <Phone className="h-4 w-4" />
              <span>Call Clinic ({CLINIC_INFO.phones[0]})</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
