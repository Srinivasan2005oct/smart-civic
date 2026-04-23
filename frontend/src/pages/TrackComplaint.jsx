import React, { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "./TrackComplaint-improved.css";

function TrackComplaint() {
const { user } = useAuth();

  const [complaints, setComplaints] = useState([]);
  const [filteredComplaints, setFilteredComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [placeNames, setPlaceNames] = useState({});
  const [showWelcome, setShowWelcome] = useState(true);
  const [pollInterval, setPollInterval] = useState(null);

  const fetchComplaints = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/complaints");
      if (!res.ok) throw new Error(`Server Error: ${res.status}`);
      const data = await res.json();
      setComplaints(data);
      setFilteredComplaints(data);
    } catch (err) {
      console.error(err);
      setError("Backend not responding - Start with 'cd backend && node server.js'");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchComplaints();

    // Real-time polling every 30 seconds
    const interval = setInterval(fetchComplaints, 30000);
    setPollInterval(interval);

    return () => clearInterval(interval);
  }, [fetchComplaints]);

  // Auto-hide welcome after 5s
  useEffect(() => {
    if (showWelcome) {
      const timer = setTimeout(() => setShowWelcome(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showWelcome]);

  useEffect(() => {
    let filtered = complaints;

    // Role-based filtering
    if (user && user.role === 'user') {
      filtered = complaints.filter(item => 
        item.phone === user.userPhone
      );
    } // Admin sees all

    // Search filter
    filtered = filtered.filter(item =>
      item._id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.placeName || placeNames[item._id] || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      searchTerm === ''
    );
    setFilteredComplaints(filtered);
  }, [searchTerm, complaints, placeNames, user]);

  useEffect(() => {
    const loadPlaceNames = async () => {
      for (const item of complaints) {
        if (item.placeName || placeNames[item._id] || !item.latitude || !item.longitude) continue;
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${item.latitude}&lon=${item.longitude}&zoom=18&addressdetails=1`
          );
          const placeData = await response.json();
          const newPlaceName = placeData.display_name || 
            placeData.address.road || 
            `${placeData.address.city || ''}, ${placeData.address.country || ''}`.trim();
          setPlaceNames(prev => ({ ...prev, [item._id]: newPlaceName }));
        } catch (error) {
          console.error('Geocoding failed for', item._id, error);
        }
      }
    };
    loadPlaceNames();
  }, [complaints]);

  const pageTitle = user?.role === 'admin' ? 'Track All Complaints' : 'Track Your Complaints';

  const dismissWelcome = () => setShowWelcome(false);

  if (loading) {
    return (
      <div className="track-page">
        <div className="track-container">
          <h2>{pageTitle}</h2>
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading {user?.role === 'admin' ? 'all ' : 'your '}complaints...</p>
            <p>Fetching latest status updates</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="track-page">
        <div className="track-container">
          <h2>{pageTitle}</h2>
          <div className="error-state">
            <p>⚠️ Connection Error</p>
            <p>{error}</p>
            <button className="retry-btn" onClick={() => window.location.reload()}>
              🔄 Retry Connection
            </button>
          </div>
        </div>
      </div>
    );
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      // Visual feedback could be toast here
    });
  };

  return (
    <div className="track-page">
      <div className="track-container">
        {showWelcome && (
          <div className="welcome-banner">
            <p>🎉 Welcome back, {user?.username || user?.role}! Your complaint statuses are live with <strong>real-time updates</strong> every 30 seconds.</p>
            <button onClick={dismissWelcome} className="welcome-dismiss">×</button>
          </div>
        )}
        <div className="track-header">
          <h2>{pageTitle}</h2>
          <div className="header-actions">
            <input 
              type="text" 
              placeholder={`🔍 Search ${user?.role === 'admin' ? 'all' : 'your'} complaints...`}
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="refresh-btn" onClick={fetchComplaints}>
              🔄 Refresh
            </button>
          </div>
        </div>
        
        {filteredComplaints.length === 0 ? (
          <div className="empty-state">
            <div style={{fontSize: '4rem', marginBottom: '1rem'}}>📭</div>
            <h3>No complaints found</h3>
            <p>{user?.role === 'admin' ? 'No complaints match your search.' : 'Your registered complaints will appear here with real-time status updates.'}</p>
            <Link to="/complaint" className="empty-action">
              🚨 Register New Complaint
            </Link>
          </div>
        ) : (
          <div className="complaints-grid">
            {filteredComplaints.map((item, index) => (
              <div 
                key={item._id} 
                className="complaint-card fade-in" 
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <img 
                  src={item.image || '/placeholder-complaint.jpg'} 
                  alt="Complaint" 
                  className="complaint-image"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI5NSUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+RW5hYmxlIENhbWVyYSB0byBjYXB0dXJlPC90ZXh0Pjwvc3ZnPg==';
                  }}
                />
                <div className="complaint-details">
                  <p className="category-badge">{item.category}</p>
                  <p><b>📍 Location:</b> {item.placeName || placeNames[item._id] || `${item.latitude?.toFixed(4)}, ${item.longitude?.toFixed(4)}`}</p>
                  <p className="complaint-id">
                    <b>🆔 ID:</b> 
                    <span className="id-text">{item._id.slice(-8)}</span>
                    <button className="copy-btn" onClick={() => copyToClipboard(item._id)} title="Copy ID">
                      📋
                    </button>
                  </p>
                  <p className="time-stamp">
                    <b>🕐</b> {new Date(item.time).toLocaleString()}
                  </p>
                  <div className="status-row">
                    <div className={`status-dot status-${item.status?.toLowerCase().replace(/\s+/g, '-') || 'pending'}`}></div>
                    <p className={`status-badge status-${item.status?.toLowerCase().replace(/\s+/g, '-') || 'pending'}`}>
                      {item.status || 'Pending'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default TrackComplaint;

