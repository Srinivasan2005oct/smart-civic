import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🇮🇳 Smart Civic Portal
        </Link>

        <button className="hamburger" onClick={toggleMenu} aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {!user ? (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-link" onClick={() => setIsOpen(false)}>
                  👤 User Login
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/signup" className="nav-link" onClick={() => setIsOpen(false)}>
                  📝 Sign Up
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/admin-login" className="nav-link" onClick={() => setIsOpen(false)}>
                  👨‍💼 Admin Login
                </Link>
              </li>
            </>
          ) : (
            <>
              {user.role === 'admin' ? (
                <>
                  <li className="nav-item">
                    <Link to="/admin" className="nav-link" onClick={() => setIsOpen(false)}>
                      👨‍💼 Dashboard
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/admin/track" className="nav-link" onClick={() => setIsOpen(false)}>
                      📊 Track Complaints
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/admin/feedback" className="nav-link" onClick={() => setIsOpen(false)}>
                      📋 Feedback Manager
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item">
                    <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>
                      🏠 Home
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/complaint" className="nav-link" onClick={() => setIsOpen(false)}>
                      🚨 Register Complaint
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/track" className="nav-link" onClick={() => setIsOpen(false)}>
                      🔍 Track Status
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link to="/feedback" className="nav-link" onClick={() => setIsOpen(false)}>
                      💬 Feedback
                    </Link>
                  </li>
                </>
              )}
              <li className="nav-item">
                <button className="nav-link logout-btn" onClick={handleLogout}>
                  🚪 Logout
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

