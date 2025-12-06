import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export const AboutSection = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 px-6 md:px-12 bg-white" data-testid="about-section">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-heading text-4xl sm:text-5xl font-bold text-slate mb-12 text-center">
          {t('aboutTitle')}
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://images.unsplash.com/photo-1592498542930-4254dc73cbb5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwyfHxjaGVmJTIwY29va2luZyUyMGFmcmljYW4lMjBmb29kJTIwa2l0Y2hlbnxlbnwwfHx8fDE3NjUwNDY2NDR8MA&ixlib=rb-4.1.0&q=85"
                alt="Chef cooking"
                className="w-full h-48 object-cover rounded-2xl shadow-soft"
              />
              <img
                src="https://images.unsplash.com/photo-1612426357506-8b66a851fbe6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHwxfHxjb25nb2xlc2UlMjBmb29kJTIwZnVmdSUyMHBsYW50YWlucyUyMGdyaWxsZWQlMjBmaXNofGVufDB8fHx8MTc2NTA0NjY0MHww&ixlib=rb-4.1.0&q=85"
                alt="Congolese food"
                className="w-full h-64 object-cover rounded-2xl shadow-soft"
              />
            </div>
            <div className="pt-8">
              <img
                src="https://images.unsplash.com/photo-1720799359126-2cda1a741c52?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHx3YXJtJTIwYWZyaWNhbiUyMHJlc3RhdXJhbnQlMjBpbnRlcmlvciUyMGRpbmluZyUyMGF1dGhlbnRpY3xlbnwwfHx8fDE3NjUwNDY2NDJ8MA&ixlib=rb-4.1.0&q=85"
                alt="Restaurant interior"
                className="w-full h-80 object-cover rounded-2xl shadow-soft"
              />
              <img
                src="https://images.unsplash.com/photo-1642741580389-87dd75d913f4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzh8MHwxfHNlYXJjaHw0fHxjb25nb2xlc2UlMjBmb29kJTIwZnVmdSUyMHBsYW50YWlucyUyMGdyaWxsZWQlMjBmaXNofGVufDB8fHx8MTc2NTA0NjY0MHww&ixlib=rb-4.1.0&q=85"
                alt="Traditional dish"
                className="w-full h-32 object-cover rounded-2xl shadow-soft mt-4"
              />
            </div>
          </div>
          
          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h3 className="font-heading text-2xl font-semibold text-terracotta mb-4">{t('ourStory')}</h3>
              <p className="text-slate leading-relaxed mb-4">
                {t('aboutText1')}
              </p>
              <p className="text-olive leading-relaxed">
                {t('aboutText2')}
              </p>
            </div>
            
            <div className="bg-sand/50 rounded-2xl p-6">
              <h3 className="font-heading text-2xl font-semibold text-terracotta mb-4">{t('ourCuisine')}</h3>
              <p className="text-slate leading-relaxed">
                {t('cuisineText')}
              </p>
            </div>
            
            {/* Decorative accent */}
            <div className="font-accent text-3xl text-terracotta">
              "Bienvenue chez nous!"
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
