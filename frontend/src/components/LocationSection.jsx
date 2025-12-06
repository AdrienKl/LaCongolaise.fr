import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MapPin, Phone, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';

export const LocationSection = () => {
  const { t } = useLanguage();

  return (
    <section id="location" className="py-20 px-6 md:px-12 bg-jungle" data-testid="location-section">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-heading text-4xl sm:text-5xl font-bold text-sand mb-12 text-center">
          {t('locationTitle')}
        </h2>
        
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Map */}
          <div className="lg:col-span-3 rounded-2xl overflow-hidden shadow-warm h-[400px] md:h-[500px]">
            <iframe
              title="La Congolaise Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2713.394252841707!2d1.3293!3d47.5839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e4c1c5a7e0b9c7%3A0x0!2s2%20Rue%20Pierre%20de%20Ronsard%2C%2041000%20Blois%2C%20France!5e0!3m2!1sfr!2sfr!4v1625000000000!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-testid="google-map-iframe"
            />
          </div>
          
          {/* Contact Info */}
          <div className="lg:col-span-2 bg-white/10 backdrop-blur-sm rounded-2xl p-8 flex flex-col justify-center">
            <div className="space-y-6">
              <div>
                <h3 className="font-heading text-xl font-semibold text-golden mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  {t('address')}
                </h3>
                <p className="text-sand text-lg">
                  2 Rue Pierre de Ronsard<br />
                  41000 Blois, France
                </p>
              </div>
              
              <div>
                <h3 className="font-heading text-xl font-semibold text-golden mb-3 flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  {t('phone')}
                </h3>
                <a 
                  href="tel:0988458789" 
                  className="text-sand text-lg hover:text-golden transition-colors"
                >
                  09 88 45 87 89
                </a>
              </div>
              
              <Button
                onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=2+Rue+Pierre+de+Ronsard+41000+Blois+France', '_blank')}
                className="w-full bg-terracotta text-sand px-6 py-4 rounded-full font-bold shadow-warm hover:scale-105 transition-transform duration-200 flex items-center justify-center gap-2 mt-4"
                data-testid="google-maps-button"
              >
                <ExternalLink className="w-5 h-5" />
                {t('getDirections')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
