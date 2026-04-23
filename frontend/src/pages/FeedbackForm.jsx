import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './FeedbackForm.css';

function FeedbackForm() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.username || '',
    email: user?.userPhone || '',
    phone: user?.userPhone || '',
    category: 'General',
    rating: 5,
    message: '',
    file: null
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const navigate = useNavigate();

  const categories = ['General', 'UI/UX', 'App Feature', 'Civic Issue', 'Other'];

  const handleChange = (e) => {
    const value = e.target.value;
    if (e.target.name === 'message') {
      if (value.length <= 1000) {
        setFormData({ ...formData, [e.target.name]: value });
      }
    } else {
      setFormData({ ...formData, [e.target.name]: value });
    }
  };

  const handleRating = (rating) => {
    setFormData({ ...formData, rating });
  };

  const handleRatingHover = (rating) => {
    setHoverRating(rating);
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file && file.size < 5 * 1024 * 1024 && ['image/jpeg', 'image/png', 'image/gif'].includes(file.type)) {
      setFormData({ ...formData, file });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const submitData = {
        name: formData.name || user?.username || '',
        email: formData.email,
        category: formData.category,
        rating: formData.rating,
        message: formData.message
      };
      console.log('Submitting feedback:', submitData);
      const res = await fetch('http://localhost:5000/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData)
      });
      if (res.ok) {
        setSuccess(true);
        setTimeout(() => navigate('/'), 2000);
      } else {
        const errorData = await res.json();
        console.error('Submit failed:', errorData);
        alert('Submission failed: ' + (errorData.error || 'Unknown error'));
      }
    } catch (err) {
      console.error('Submit error:', err);
      alert('Error: ' + err.message);
    }
    setLoading(false);
  };

  if (success) {
    return (
      <div className="feedback-container">
        <div className="success-state">
          <h2>✅ Thank you for your feedback!</h2>
          <p>We've received your submission. Redirecting to home...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="feedback-container">
      <div className="feedback-card">
        <div className="feedback-header">
          <h2>💬 Submit Feedback</h2>
          <p>Help us improve Smart Civic Portal</p>
        </div>
        <form className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group full-width">
            <label>Rating</label>
            <div className="stars-container" role="radiogroup">
              {[5,4,3,2,1].map((star) => (
                <span
                  key={star}
                  className={`star ${star <= (hoverRating || formData.rating) ? 'filled' : 'unfilled'}`}
                  role="radio"
                  aria-checked={star === formData.rating}
                  tabIndex={0}
                  onClick={() => handleRating(star)}
                  onMouseEnter={() => handleRatingHover(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onKeyDown={(e) => e.key === 'Enter' && handleRating(star)}
                >
                  ⭐
                </span>
              ))}
            </div>
            <small>Rate your experience (1-5 stars)</small>
          </div>
          <div className="form-group full-width">
            <label>Screenshot (optional)</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFile} 
              id="file-upload"
              style={{ display: 'none' }}
            />
            <label htmlFor="file-upload" className="file-upload">
              📷 {formData.file ? `Selected: ${formData.file.name}` : 'Choose Screenshot (JPG/PNG <5MB)'}
            </label>
          </div>
          <div className="form-group full-width">
            <label>Message *</label>
            <textarea
              name="message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              placeholder="Please describe your feedback in detail..."
              maxLength="1000"
              required
            />
            <div className={`char-count ${formData.message.length > 900 ? 'warning' : ''}`}>
              {formData.message.length}/1000 characters
            </div>
          </div>
          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? (
              <>
                <span className="spinner"></span>
                Submitting...
              </>
            ) : (
              'Send Feedback ⭐'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default FeedbackForm;

