import React, { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Star, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL;

export const ReviewsSection = ({ stats, onStatsUpdate }) => {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState([]);
  const [sortBy, setSortBy] = useState('date_desc');
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    rating: 0,
    comment: ''
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchReviews = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`${API_URL}/api/reviews?sort=${sortBy}`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setIsLoading(false);
    }
  }, [sortBy]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || formData.rating === 0) return;

    setIsSubmitting(true);
    try {
      await axios.post(`${API_URL}/api/reviews`, {
        name: formData.name.trim(),
        rating: formData.rating,
        comment: formData.comment.trim() || null
      });
      
      setFormData({ name: '', rating: 0, comment: '' });
      fetchReviews();
      onStatsUpdate();
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating, interactive = false, size = 'w-5 h-5') => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`${size} cursor-${interactive ? 'pointer' : 'default'} transition-transform ${
          i < (interactive ? (hoverRating || formData.rating) : rating)
            ? 'fill-golden text-golden'
            : 'text-earth/30'
        } ${interactive ? 'hover:scale-110' : ''}`}
        onClick={interactive ? () => setFormData(prev => ({ ...prev, rating: i + 1 })) : undefined}
        onMouseEnter={interactive ? () => setHoverRating(i + 1) : undefined}
        onMouseLeave={interactive ? () => setHoverRating(0) : undefined}
      />
    ));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section id="reviews" className="py-20 px-6 md:px-12 bg-sand" data-testid="reviews-section">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-slate mb-4">
            {t('reviewsTitle')}
          </h2>
          
          {/* Stats */}
          <div className="flex items-center justify-center gap-4" data-testid="review-stats">
            <div className="flex">
              {renderStars(Math.round(stats.average_rating))}
            </div>
            <span className="text-2xl font-bold text-slate">
              {stats.average_rating > 0 ? stats.average_rating.toFixed(1) : '0'}
            </span>
            <span className="text-olive">
              ({stats.total_reviews} {stats.total_reviews === 1 ? t('review') : t('reviewsPlural')})
            </span>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Review Form */}
          <Card className="bg-white rounded-2xl shadow-soft border border-earth/20 p-6 md:p-8 h-fit" data-testid="review-form-card">
            <h3 className="font-heading text-2xl font-semibold text-slate mb-6">{t('leaveReview')}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate mb-2">{t('yourName')}</label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder={t('yourName')}
                  className="bg-white/50 border-b-2 border-terracotta/30 focus:border-terracotta focus:bg-white transition-colors rounded-t-md px-4 py-3"
                  required
                  data-testid="review-name-input"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate mb-2">{t('yourRating')}</label>
                <div className="flex gap-1" data-testid="rating-stars-input">
                  {renderStars(formData.rating, true, 'w-8 h-8')}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate mb-2">{t('yourComment')}</label>
                <Textarea
                  value={formData.comment}
                  onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
                  placeholder={t('yourComment')}
                  rows={4}
                  className="bg-white/50 border-b-2 border-terracotta/30 focus:border-terracotta focus:bg-white transition-colors rounded-t-md px-4 py-3 resize-none"
                  data-testid="review-comment-input"
                />
              </div>
              
              <Button
                type="submit"
                disabled={!formData.name.trim() || formData.rating === 0 || isSubmitting}
                className="w-full bg-terracotta text-sand px-6 py-4 rounded-full font-bold shadow-warm hover:scale-105 transition-transform duration-200 disabled:opacity-50 disabled:hover:scale-100"
                data-testid="submit-review-button"
              >
                {isSubmitting ? '...' : t('submit')}
              </Button>
            </form>
          </Card>
          
          {/* Reviews List */}
          <div className="lg:col-span-2">
            {/* Sort */}
            <div className="flex justify-end mb-6">
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48 bg-white" data-testid="sort-select">
                  <SelectValue placeholder={t('sortBy')} />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="date_desc">{t('mostRecent')}</SelectItem>
                  <SelectItem value="date_asc">{t('oldest')}</SelectItem>
                  <SelectItem value="rating_desc">{t('highestRated')}</SelectItem>
                  <SelectItem value="rating_asc">{t('lowestRated')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Reviews */}
            <div className="space-y-4" data-testid="reviews-list">
              {isLoading ? (
                <div className="text-center py-12 text-olive">Loading...</div>
              ) : reviews.length === 0 ? (
                <Card className="bg-white rounded-2xl shadow-soft border border-earth/20 p-8 text-center">
                  <p className="text-slate text-lg mb-2">{t('noReviews')}</p>
                  <p className="text-olive">{t('beFirst')}</p>
                </Card>
              ) : (
                reviews.map((review) => (
                  <Card 
                    key={review.id} 
                    className="bg-white rounded-2xl shadow-soft border border-earth/20 p-6 hover:shadow-xl transition-shadow duration-300"
                    data-testid="review-item"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-terracotta/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-6 h-6 text-terracotta" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <h4 className="font-semibold text-slate">{review.name}</h4>
                          <span className="text-sm text-olive">{formatDate(review.created_at)}</span>
                        </div>
                        <div className="flex mt-1 mb-2">
                          {renderStars(review.rating)}
                        </div>
                        {review.comment && (
                          <p className="text-slate mt-2">{review.comment}</p>
                        )}
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
