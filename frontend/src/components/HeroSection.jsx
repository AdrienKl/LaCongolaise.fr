import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MapPin, Phone } from 'lucide-react';
import { Button } from './ui/button';

export const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section 
      id="hero" 
      className="relative min-h-[75vh] flex items-center"
      data-testid="hero-section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/gps-cs-s/AG0ilSz-NgrqBu5vUGjoZ2Ucn2TiVQouNcG7kuk3YtF-uT7xPbJvKl-dxLz4Z2ZvM7ki0rJAGhwVUGOfBTeUylvh9fChVcqnvcgaQjDvj28cDPkMSaAewTWuzQRdF_aAcLoX5dyXIE_wuOZM6tyq=w1920-h1080-k-no"
          alt="La Congolaise - Restaurant Congolais"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-jungle/90 via-jungle/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-32">
        <div className="max-w-2xl animate-fade-in">
          <p className="font-accent text-2xl text-golden mb-2">{t('welcomeTo')}</p>
          <h1 
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold text-sand mb-6 tracking-tight"
            data-testid="restaurant-name"
          >
            {t('restaurantName')}
          </h1>
          <p className="text-xl text-sand/90 mb-8">{t('tagline')}</p>
          
          {/* Price & Services */}
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sand">
              <span className="font-bold">10-20 €</span> {t('perPerson')}
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sand">
              {t('dineIn')} • {t('takeaway')}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <Button
              onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=2+Rue+Pierre+de+Ronsard+41000+Blois+France', '_blank')}
              className="bg-terracotta text-sand px-8 py-4 rounded-full font-bold shadow-warm hover:scale-105 transition-transform duration-200 flex items-center gap-2"
              data-testid="directions-button"
            >
              <MapPin className="w-5 h-5" />
              {t('directions')}
            </Button>
            <Button
              onClick={() => window.location.href = 'tel:0988458789'}
              className="bg-transparent border-2 border-sand text-sand px-8 py-4 rounded-full font-bold hover:bg-sand hover:text-jungle transition-colors duration-200 flex items-center gap-2"
              data-testid="call-button"
            >
              <Phone className="w-5 h-5" />
              {t('callUs')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
