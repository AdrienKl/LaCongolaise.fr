import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Heart } from 'lucide-react';

export const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-jungle py-8 px-6" data-testid="footer">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="font-heading text-2xl font-bold text-sand mb-4">La Congolaise</h3>
        <p className="text-sand/70 mb-6">2 Rue Pierre de Ronsard, 41000 Blois</p>
        
        <div className="flex items-center justify-center gap-2 text-sand/70 text-sm">
          <span>© {currentYear} La Congolaise. {t('allRights')}.</span>
        </div>
        
        <div className="flex items-center justify-center gap-1 text-sand/50 text-sm mt-2">
          <span>{t('madeWith')}</span>
          <Heart className="w-4 h-4 fill-terracotta text-terracotta" />
          <span>{t('inBlois')}</span>
        </div>
      </div>
    </footer>
  );
};
