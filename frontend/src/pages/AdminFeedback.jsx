import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './AdminFeedback.css';

function AdminFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLoading, setShowLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoading(false);
      fetchFeedbacks();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const fetchFeedbacks = async () => {
    console.log('Fetching feedbacks for user:', user?.username);
    try {
      const res = await fetch('http://localhost:5000/feedback', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (res.ok) {
        const data = await res.json();
        console.log('Feedback API response:', data);
        setFeedbacks(Array.isArray(data) ? data : []);
      } else {
        const errorData = await res.json().catch(() => ({}));
        console.error('Fetch failed:', res.status, errorData);
        alert(`Failed to load feedback: ${res.status} ${errorData.error || 'Unknown error'}`);
        setFeedbacks([]);
      }
    } catch (err) {
      console.error('Fetch error:', err);
      alert('Network error loading feedback');
      setFeedbacks([]);
    }
    setLoading(false);
  };

  const deleteFeedback = async (id) => {
    if (!confirm('Delete this feedback?')) return;
    try {
      await fetch(`http://localhost:5000/feedback/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user.token}` }
      });
      fetchFeedbacks();
    } catch (err) {
      alert('Delete failed');
    }
  };

  if (showLoading || loading) {
    return (
      <div className="admin-feedback-container">
        <div className="feedback-dashboard-card">
          <h2>📋 Feedback Management</h2>
          <p>Loading feedback...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-feedback-container">
      <div className="feedback-dashboard-card">
        <h2>📋 Feedback Management</h2>
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search feedback by name or category..."
          />
        </div>
        {loading ? (
          <div className="loading-state">
            <div className="spinner-large"></div>
            <p>Loading feedback...</p>
          </div>
        ) : feedbacks.length === 0 ? (
          <div className="no-data">
            <div className="no-data-icon">📭</div>
            <h3>No Feedback Yet</h3>
            <p>Feedback submissions from citizens will appear here.</p>
            <button className="refresh-btn" onClick={fetchFeedbacks}>
              🔄 Refresh
            </button>
          </div>
        ) : (
          <>
            <div className="feedback-table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Category</th>
                    <th>Message</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                {feedbacks.map((fb) => (
                    <tr key={fb._id}>
                      <td>{fb.username}</td>
                      <td>-</td>
                      <td>-</td>
                      <td className="message-preview" title={fb.message}>
                        {fb.message.substring(0, 50)}...
                      </td>
                      <td>{new Date(fb.date).toLocaleDateString()}</td>
                      <td>
                        <button className="delete-btn" onClick={() => deleteFeedback(fb._id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="pagination">
              <button className="page-btn">Previous</button>
              <button className="page-btn active">1</button>
              <button className="page-btn">Next</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AdminFeedback;
