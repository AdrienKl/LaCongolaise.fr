import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const ABOUT_IMAGE = "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzPmBxT3DDKQO7ckn4r7kpdqcNL0A3Uiul9XM_EiLB00KtfEOx9iOikCciQxILWjuXT96qPY-wZPUpUuP6U6q16W4rMRMG5jR-MSTvuuAbwqJ4nVMIgZh-TF0_LnoteFkXFzMzYvEFlgzQ=w1200-h1600-k-no";
const MENU_IMAGE = "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwQTO73dSQ7TuE8xnNd2h4jPznaVyIcrlAuQhVZ5tY3wvm5Y0vSoCIhXRjaD9vE3wrnJGcMCnfYaOnN2YdrbDTGxGkvrOagLBAwiVPWOhK7N8Q02ngtehWkg5eHwMrDvMuslbR-ghYIplc=w1200-h1600-k-no";

export const AboutSection = () => {
  const { t } = useLanguage();

  return (
    <>
      {/* About Section */}
      <section id="about" className="py-20 px-6 md:px-12 bg-white" data-testid="about-section">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-slate mb-12 text-center">
            {t('aboutTitle')}
          </h2>
          
          {/* Single image centered */}
          <div className="flex justify-center">
            <img
              src={ABOUT_IMAGE}
              alt="La Congolaise - Restaurant"
              className="w-full max-w-2xl h-auto object-cover rounded-2xl shadow-warm"
            />
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 px-6 md:px-12 bg-sand" data-testid="menu-section">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-slate mb-12 text-center">
            {t('menuTitle')}
          </h2>
          
          {/* Menu image */}
          <div className="flex justify-center">
            <img
              src={MENU_IMAGE}
              alt="Notre carte - La Congolaise"
              className="w-full max-w-3xl h-auto object-cover rounded-2xl shadow-warm"
            />
          </div>
        </div>
      </section>
    </>
  );
};
