import React, { createContext, useContext, useState } from 'react';

const translations = {
  fr: {
    // Navigation
    home: 'Accueil',
    about: 'À propos',
    menu: 'Notre carte',
    location: 'Nous trouver',
    reviews: 'Avis',
    
    // Hero
    welcomeTo: 'Bienvenue à',
    restaurantName: 'La Congolaise',
    tagline: 'Saveurs authentiques du Congo au cœur de Blois',
    directions: 'Itinéraire',
    callUs: 'Appelez-nous',
    
    // Info
    avgPrice: 'Prix moyen',
    perPerson: 'par personne',
    services: 'Services',
    dineIn: 'Sur place',
    takeaway: 'À emporter',
    delivery: 'Livraison',
    openingHours: 'Horaires',
    closed: 'Fermé',
    
    // Days
    monday: 'Lundi',
    tuesday: 'Mardi',
    wednesday: 'Mercredi',
    thursday: 'Jeudi',
    friday: 'Vendredi',
    saturday: 'Samedi',
    sunday: 'Dimanche',
    
    // About
    aboutTitle: 'À propos de nous',
    menuTitle: 'Notre carte',
    aboutText1: 'Bienvenue dans notre restaurant familial où les saveurs authentiques du Congo rencontrent la chaleur de l\'hospitalité française.',
    aboutText2: 'Depuis notre ouverture, nous nous efforçons de vous faire découvrir les richesses culinaires congolaises à travers des plats préparés avec passion et des ingrédients soigneusement sélectionnés.',
    ourStory: 'Notre Histoire',
    ourCuisine: 'Notre Cuisine',
    cuisineText: 'Du poulet moambé au poisson braisé, en passant par le saka-saka et le fufu, chaque plat raconte une histoire de traditions et de saveurs uniques.',
    
    // Location
    locationTitle: 'Où nous trouver',
    address: 'Adresse',
    phone: 'Téléphone',
    getDirections: 'Ouvrir dans Google Maps',
    
    // Reviews
    reviewsTitle: 'Avis de nos clients',
    noReviews: 'Aucun avis pour le moment',
    beFirst: 'Soyez le premier à laisser un avis !',
    review: 'avis',
    reviewsPlural: 'avis',
    stars: 'étoiles',
    leaveReview: 'Laisser un avis',
    yourName: 'Votre nom',
    yourRating: 'Votre note',
    yourComment: 'Votre commentaire (facultatif)',
    submit: 'Publier mon avis',
    sortBy: 'Trier par',
    mostRecent: 'Plus récents',
    oldest: 'Plus anciens',
    highestRated: 'Mieux notés',
    lowestRated: 'Moins bien notés',
    
    // Footer
    allRights: 'Tous droits réservés',
    madeWith: 'Fait avec',
    inBlois: 'à Blois',
  },
  en: {
    // Navigation
    home: 'Home',
    about: 'About',
    menu: 'Our Menu',
    location: 'Find Us',
    reviews: 'Reviews',
    
    // Hero
    welcomeTo: 'Welcome to',
    restaurantName: 'La Congolaise',
    tagline: 'Authentic Congolese flavors in the heart of Blois',
    directions: 'Directions',
    callUs: 'Call Us',
    
    // Info
    avgPrice: 'Average price',
    perPerson: 'per person',
    services: 'Services',
    dineIn: 'Dine-in',
    takeaway: 'Takeaway',
    delivery: 'Delivery',
    openingHours: 'Opening Hours',
    closed: 'Closed',
    
    // Days
    monday: 'Monday',
    tuesday: 'Tuesday',
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    friday: 'Friday',
    saturday: 'Saturday',
    sunday: 'Sunday',
    
    // About
    aboutTitle: 'About Us',
    menuTitle: 'Our Menu',
    aboutText1: 'Welcome to our family restaurant where authentic Congolese flavors meet the warmth of French hospitality.',
    aboutText2: 'Since our opening, we strive to introduce you to Congolese culinary treasures through dishes prepared with passion and carefully selected ingredients.',
    ourStory: 'Our Story',
    ourCuisine: 'Our Cuisine',
    cuisineText: 'From chicken moambé to grilled fish, including saka-saka and fufu, each dish tells a story of traditions and unique flavors.',
    
    // Location
    locationTitle: 'Find Us',
    address: 'Address',
    phone: 'Phone',
    getDirections: 'Open in Google Maps',
    
    // Reviews
    reviewsTitle: 'Customer Reviews',
    noReviews: 'No reviews yet',
    beFirst: 'Be the first to leave a review!',
    review: 'review',
    reviewsPlural: 'reviews',
    stars: 'stars',
    leaveReview: 'Leave a Review',
    yourName: 'Your name',
    yourRating: 'Your rating',
    yourComment: 'Your comment (optional)',
    submit: 'Submit Review',
    sortBy: 'Sort by',
    mostRecent: 'Most recent',
    oldest: 'Oldest',
    highestRated: 'Highest rated',
    lowestRated: 'Lowest rated',
    
    // Footer
    allRights: 'All rights reserved',
    madeWith: 'Made with',
    inBlois: 'in Blois',
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('fr');
  
  const t = (key) => translations[language][key] || key;
  
  const toggleLanguage = () => {
    setLanguage(prev => prev === 'fr' ? 'en' : 'fr');
  };
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
