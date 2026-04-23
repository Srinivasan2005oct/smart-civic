import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from '../contexts/AuthContext';
import "./Home.css";

function Home() {
  const [stats, setStats] = useState({ complaints: 0, resolved: 0, response: 0 });
  const { user, logout } = useAuth();

  useEffect(() => {
    const animateStats = () => {
      setStats({ complaints: 10500, resolved: 9800, response: 99 });
    };
    animateStats();
  }, []); 

  return (
    <div className="home-container">
      {/* Ticker Bar */}
      <div className="ticker-bar">
        <div className="ticker-content">
          &#x1F680; Smart Civic: Your voice matters &#x1F1EE;&#x1F1F1; | AI-Powered Complaint Resolution | 24/7 Municipality Monitoring | Join 10K+ Citizens | Instant Updates & Tracking &nbsp; 
          &#x1F680; Smart Civic: Your voice matters &#x1F1EE;&#x1F1F1; | AI-Powered Complaint Resolution | 24/7 Municipality Monitoring | Join 10K+ Citizens | Instant Updates & Tracking 
        </div>
      </div>

      {/* Hero */}
      <div className="home-hero">
        <div className="hero-image-container">
          <img src="\src\images\ChatGPT Image Apr 23, 2026, 08_08_58 PM.png" />
        </div>
        <h1>Smart Civic</h1>
        <p className="subtitle">
          Revolutionizing civic engagement with AI-powered complaint tracking 
          and instant municipality response system
        </p>
        
        <div className="btn-grid">
          {user?.role !== 'admin' ? (
            <Link to="/complaint" className="home-btn home-btn-complaint">
              🚨 Register Complaint
            </Link>
          ) : null}
          <Link to="/track" className="home-btn home-btn-track">
            🔍 Track Status
          </Link>
          {user ? (
            <>
              <Link 
                to={user.role === 'admin' ? '/admin' : '/user'} 
                className="home-btn home-btn-admin"
              >
                {user.role === 'admin' ? '👨‍💼 Admin Dashboard' : '👤 My Dashboard'}
              </Link>
              <button onClick={logout} className="home-btn home-btn-logout">
                🚪 Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="home-btn home-btn-user">
                👤 Login
              </Link>
              <Link to="/admin-login" className="home-btn home-btn-admin">
                👨‍💼 Admin Login
              </Link>
            </>
          )}

        </div>
      </div>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Smart Civic?</h2>
          <p className="section-subtitle">Advanced features powered by cutting-edge AI technology</p>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Analysis</h3>
              <p>Smart AI categorizes and prioritizes complaints for fastest resolution</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Real-time Tracking</h3>
              <p>Live updates on your complaint status from registration to resolution</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Instant Notifications</h3>
              <p>Push notifications for every update - never miss important information</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Analytics Dashboard</h3>
              <p>Admin panel with comprehensive analytics and heatmaps</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">{stats.complaints.toLocaleString()}+</div>
              <div className="stat-label">Complaints Resolved</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.resolved.toLocaleString()}+</div>
              <div className="stat-label">Happy Citizens</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{stats.response}%</div>
              <div className="stat-label">Response Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>Smart Civic</h3>
              <p>Transforming citizen-government interaction</p>
            </div>
            <div className="footer-links">
              <Link to="/complaint">Register Complaint</Link>
              <Link to="/track">Track Status</Link>
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign Up</Link>
              <Link to="/admin-login">Admin Login</Link>
            </div>
            <div className="footer-social">
              <a href="#">📱 App</a>
              <a href="#">📧 Contact</a>
            </div>
          </div>
          <div className="footer-bottom">
            © 2024 Smart Civic. Made with ❤️ for India 🇮🇳
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
