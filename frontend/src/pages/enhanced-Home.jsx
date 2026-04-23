import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [stats, setStats] = useState({ complaints: 0, resolved: 0, response: 0 });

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
          🚀 Smart Civic: Your voice matters 🇮🇳 | AI-Powered Complaint Resolution | 24/7 Municipality Monitoring | Join
