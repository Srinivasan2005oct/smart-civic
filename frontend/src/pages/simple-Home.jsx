import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-hero">
      <h1>Smart Civic</h1>
      <p className="subtitle">
        Revolutionizing civic engagement with AI-powered complaint tracking 
        and instant municipality response system
      </p>
      
      <div className="btn-grid">
        <Link to="/complaint" className="home-btn home-btn-complaint">
          🚨 Register Complaint
        </Link>
        <Link to="/track" className="home-btn home-btn-track">
          🔍 Track Status
        </Link>
        <Link to="/login" className="home-btn home-btn-user">
          👤 Login
        </Link>
        <Link to="/signup" className="home-btn home-btn-signup">
          📝 Sign Up
        </Link>
        <Link to="/admin-login" className="home-btn home-btn-admin">
          👨‍💼 Admin Login
        </Link>
      </div>
    </div>
  );
}

export default Home;

