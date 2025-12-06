import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Menu, X } from 'lucide-react';

export const Navigation = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav 
        data-testid="main-navigation"
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 hidden md:flex transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/90 backdrop-blur-md shadow-lg' 
            : 'bg-white/80 backdrop-blur-md'
        } border border-white/20 rounded-full px-8 py-3 gap-6 items-center`}
      >
        <button 
          onClick={() => scrollToSection('hero')}
          className="text-slate hover:text-terracotta transition-colors font-medium"
          data-testid="nav-home"
        >
          {t('home')}
        </button>
        <button 
          onClick={() => scrollToSection('about')}
          className="text-slate hover:text-terracotta transition-colors font-medium"
          data-testid="nav-about"
        >
          {t('about')}
        </button>
        <button 
          onClick={() => scrollToSection('menu')}
          className="text-slate hover:text-terracotta transition-colors font-medium"
          data-testid="nav-menu"
        >
          {t('menu')}
        </button>
        <button 
          onClick={() => scrollToSection('location')}
          className="text-slate hover:text-terracotta transition-colors font-medium"
          data-testid="nav-location"
        >
          {t('location')}
        </button>
        <button 
          onClick={() => scrollToSection('reviews')}
          className="text-slate hover:text-terracotta transition-colors font-medium"
          data-testid="nav-reviews"
        >
          {t('reviews')}
        </button>
        
        <div className="w-px h-6 bg-earth/30" />
        
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 bg-sand px-3 py-1.5 rounded-full text-sm font-medium text-slate hover:bg-golden/30 transition-colors"
          data-testid="language-toggle"
        >
          <span className={language === 'fr' ? 'text-terracotta font-bold' : ''}>FR</span>
          <span>/</span>
          <span className={language === 'en' ? 'text-terracotta font-bold' : ''}>EN</span>
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="bg-white/90 backdrop-blur-md p-3 rounded-full shadow-lg border border-white/20"
          data-testid="mobile-menu-toggle"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6 text-slate" /> : <Menu className="w-6 h-6 text-slate" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 z-40 bg-sand/95 backdrop-blur-md flex flex-col items-center justify-center gap-8"
          data-testid="mobile-menu"
        >
          <button 
            onClick={() => scrollToSection('hero')}
            className="text-2xl font-heading text-slate hover:text-terracotta transition-colors"
          >
            {t('home')}
          </button>
          <button 
            onClick={() => scrollToSection('about')}
            className="text-2xl font-heading text-slate hover:text-terracotta transition-colors"
          >
            {t('about')}
          </button>
          <button 
            onClick={() => scrollToSection('menu')}
            className="text-2xl font-heading text-slate hover:text-terracotta transition-colors"
          >
            {t('menu')}
          </button>
          <button 
            onClick={() => scrollToSection('location')}
            className="text-2xl font-heading text-slate hover:text-terracotta transition-colors"
          >
            {t('location')}
          </button>
          <button 
            onClick={() => scrollToSection('reviews')}
            className="text-2xl font-heading text-slate hover:text-terracotta transition-colors"
          >
            {t('reviews')}
          </button>
          
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 bg-white px-4 py-2 rounded-full text-lg font-medium text-slate"
          >
            <span className={language === 'fr' ? 'text-terracotta font-bold' : ''}>FR</span>
            <span>/</span>
            <span className={language === 'en' ? 'text-terracotta font-bold' : ''}>EN</span>
          </button>
        </div>
      )}
    </>
  );
};
