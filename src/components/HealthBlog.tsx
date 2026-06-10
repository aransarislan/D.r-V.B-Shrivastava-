import React, { useState } from 'react';
import { Search, Calendar, User, Clock, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HEALTH_BLOGS } from '../data';
import { BlogArticle } from '../types';

export default function HealthBlog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const categories = ['all', 'Diabetes', 'Blood Pressure', 'Seasonal Illness', 'Lifestyle'];

  const filteredArticles = HEALTH_BLOGS.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
  };

  return (
    <div id="blog" className="py-16 bg-slate-50 dark:bg-slate-950 duration-200 scroll-mt-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="px-4 py-1.5 text-xs font-semibold tracking-wider text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 rounded-full uppercase">
            Clinical Publications
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-955 dark:text-white font-display">
            Health & Medicine Blog
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
            Read evidence-based metabolic protocols, dietary tips, and seasonal disease prevention alerts compiled by Dr. V.B. Srivastava.
          </p>
        </motion.div>

        {/* Search & Category filter */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-850 p-4 rounded-3xl mb-8 flex flex-col sm:flex-row gap-3 shadow-sm"
        >
          <div className="flex-1 relative">
            <Search className="absolute left-3.5 top-3.5 text-slate-400 h-4.5 w-4.5" />
            <input
              id="blog-search"
              type="text"
              placeholder="Search health topics, dietary guidelines, DASH diet..."
              className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 py-3 pl-11 pr-4 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-505"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap gap-1.5 items-center">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-50 dark:bg-slate-850'
                }`}
              >
                {cat === 'all' ? 'All Categories' : cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ARTICLES LIST GRID */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={selectedCategory + searchQuery}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article) => (
                <motion.div
                  key={article.id}
                  id={`blog-card-${article.id}`}
                  variants={itemVariants}
                  whileHover={{ y: -6, scale: 1.015, boxShadow: "0 15px 30px -10px rgba(0,0,0,0.06)" }}
                  className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-850/60 rounded-3xl overflow-hidden flex flex-col justify-between shadow-xs cursor-pointer group transition-all"
                  onClick={() => setActiveArticle(article)}
                >
                  {/* Header post thumbnail */}
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover group-hover:scale-105 transition-all duration-300"
                    />
                    <span className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-md text-white text-[9px] font-extrabold uppercase font-mono tracking-wider px-2.5 py-1 rounded-md">
                      {article.category}
                    </span>
                  </div>

                  {/* Article Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-bold font-mono">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>

                      <h3 className="font-extrabold text-sm text-slate-955 dark:text-white font-display leading-snug line-clamp-2">
                        {article.title}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-450 line-clamp-3 leading-relaxed font-semibold">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-xs text-teal-605 dark:text-teal-400 font-bold font-display">
                      <span>Read Article</span>
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>

                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center text-slate-400 italic">
                No medical articles matching your keywords. Search for Diabetes, BP, etc.
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* DETAILED ARTICLE MODAL DIALOG */}
        <AnimatePresence>
          {activeArticle && (
            <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-xl scrollbar-thin"
              >
                
                {/* Modal Banner Hero */}
                <div className="relative h-56 w-full">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
                  <button
                    id="btn-close-article"
                    onClick={() => setActiveArticle(null)}
                    className="absolute top-4 right-4 p-2 bg-slate-900/80 backdrop-blur-md rounded-full text-white hover:bg-slate-950 transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  
                  <div className="space-y-2 pb-4 border-b border-slate-200 dark:border-slate-850">
                    <span className="bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 px-2.5 py-1 text-[10px] font-black uppercase rounded tracking-wider">
                      {activeArticle.category}
                    </span>
                    
                    <h3 className="text-xl sm:text-2xl font-black text-slate-955 dark:text-white font-display leading-snug">
                      {activeArticle.title}
                    </h3>

                    <div className="flex items-center space-x-4 text-xs text-slate-400 font-semibold mt-2">
                      <span className="flex items-center space-x-1">
                        <User className="h-3.5 w-3.5" /> <span>By {activeArticle.author}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1 font-mono">
                        <Calendar className="h-3.5 w-3.5" /> <span>{activeArticle.date}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1 font-mono">
                        <Clock className="h-3.5 w-3.5" /> <span>{activeArticle.readTime}</span>
                      </span>
                    </div>
                  </div>

                  {/* Article Core Content rendering */}
                  <div className="markdown-body pr-1 text-sm text-slate-655 dark:text-slate-300 leading-relaxed font-semibold whitespace-pre-line space-y-4">
                    {activeArticle.content}
                  </div>

                  {/* Footer close */}
                  <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800 mt-6">
                    <motion.button
                      id="btn-modal-close"
                      onClick={() => setActiveArticle(null)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-slate-900 hover:bg-slate-850 dark:bg-slate-800 text-white font-bold py-2.5 px-5 rounded-2xl text-xs uppercase cursor-pointer"
                    >
                      Close Article
                    </motion.button>
                  </div>

                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
