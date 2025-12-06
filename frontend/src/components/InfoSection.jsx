import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Clock, MapPin, Phone, Utensils, ShoppingBag, Truck } from 'lucide-react';
import { Card } from './ui/card';

export const InfoSection = () => {
  const { t } = useLanguage();

  const schedule = [
    { day: t('monday'), hours: t('closed'), isClosed: true },
    { day: t('tuesday'), hours: '17:30–00:00', isClosed: false },
    { day: t('wednesday'), hours: '17:30–00:00', isClosed: false },
    { day: t('thursday'), hours: '12:30–15:30, 17:30–00:00', isClosed: false },
    { day: t('friday'), hours: '12:30–15:30, 17:30–00:00', isClosed: false },
    { day: t('saturday'), hours: '12:30–15:30, 17:30–00:00', isClosed: false },
    { day: t('sunday'), hours: '12:30–15:30, 17:30–00:00', isClosed: false },
  ];

  return (
    <section className="py-20 px-6 md:px-12 bg-sand" data-testid="info-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Contact Card */}
          <Card className="bg-white rounded-2xl shadow-soft border border-earth/20 overflow-hidden hover:shadow-xl transition-shadow duration-300 p-6 md:p-8">
            <h3 className="font-heading text-2xl font-semibold text-slate mb-6">Contact</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-terracotta mt-1 flex-shrink-0" />
                <div>
                  <p className="text-slate font-medium">2 Rue Pierre de Ronsard</p>
                  <p className="text-olive">41000 Blois, France</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-terracotta flex-shrink-0" />
                <a 
                  href="tel:0988458789" 
                  className="text-slate font-medium hover:text-terracotta transition-colors"
                  data-testid="phone-link"
                >
                  09 88 45 87 89
                </a>
              </div>
            </div>
          </Card>

          {/* Services Card */}
          <Card className="bg-white rounded-2xl shadow-soft border border-earth/20 overflow-hidden hover:shadow-xl transition-shadow duration-300 p-6 md:p-8">
            <h3 className="font-heading text-2xl font-semibold text-slate mb-6">{t('services')}</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-terracotta/10 rounded-full flex items-center justify-center">
                  <Utensils className="w-5 h-5 text-terracotta" />
                </div>
                <span className="text-slate font-medium">{t('dineIn')}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-terracotta/10 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-terracotta" />
                </div>
                <span className="text-slate font-medium">{t('takeaway')}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-terracotta/10 rounded-full flex items-center justify-center">
                  <Truck className="w-5 h-5 text-terracotta" />
                </div>
                <span className="text-slate font-medium">{t('delivery')}</span>
              </div>
            </div>
          </Card>

          {/* Opening Hours Card */}
          <Card className="bg-white rounded-2xl shadow-soft border border-earth/20 overflow-hidden hover:shadow-xl transition-shadow duration-300 p-6 md:p-8 md:col-span-2 lg:col-span-1" data-testid="opening-hours">
            <div className="flex items-center gap-2 mb-6">
              <Clock className="w-6 h-6 text-terracotta" />
              <h3 className="font-heading text-2xl font-semibold text-slate">{t('openingHours')}</h3>
            </div>
            
            <div className="space-y-2">
              {schedule.map((item, index) => (
                <div 
                  key={index} 
                  className={`flex justify-between py-2 border-b border-earth/10 last:border-0 ${
                    item.isClosed ? 'opacity-50' : ''
                  }`}
                >
                  <span className="text-slate font-medium">{item.day}</span>
                  <span className={item.isClosed ? 'text-terracotta font-medium' : 'text-olive'}>
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
