import React, { useState, useEffect, useCallback } from 'react';
import "@/App.css";
import { LanguageProvider } from './contexts/LanguageContext';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { InfoSection } from './components/InfoSection';
import { AboutSection } from './components/AboutSection';
import { LocationSection } from './components/LocationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL;

function App() {
  const [stats, setStats] = useState({ average_rating: 0, total_reviews: 0 });

  const fetchStats = useCallback(async () => {
    try {
      const response = await axios.get(`${API_URL}/api/reviews/stats`);
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return (
    <LanguageProvider>
      <div className="App min-h-screen bg-sand">
        {/* Noise Overlay */}
        <div className="noise-overlay" />
        
        {/* Navigation */}
        <Navigation />
        
        {/* Main Content */}
        <main>
          <HeroSection stats={stats} />
          <InfoSection />
          <AboutSection />
          <LocationSection />
          <ReviewsSection stats={stats} onStatsUpdate={fetchStats} />
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
