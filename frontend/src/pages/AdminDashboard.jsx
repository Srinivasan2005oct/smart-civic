import React, { useEffect, useState, useCallback } from "react";
import { useAuth } from "../contexts/AuthContext";
import "./AdminDashboard.css";
import ComplaintMap from "../components/ComplaintMap";

function AdminDashboard(){
  const [complaints, setComplaints] = useState([
    {
      _id: 'mock1',
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI5NSUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+UG90aG9sZTwvdGV4dD48L3N2Zz4=',
      category: 'Pothole',
      placeName: 'Main Road, Chennai',
      latitude: 13.0827,
      longitude: 80.2707,
      status: 'Pending',
      phone: 'citizen-phone'
    },
    {
      _id: 'mock2',
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjBmMGYwIi8+PHRleHQgeD0iNTAlIiB5PSI5NSUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzk5OTk5OSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+R2FyYmFnZTwvdGV4dD48L3N2Zz4=',
      category: 'Garbage',
      placeName: 'Market Street',
      latitude: 13.0820,
      longitude: 80.2700,
      status: 'In Progress',
      phone: 'citizen-phone2'
    }
  ]);
  const [stats, setStats] = useState({ total: 2, resolved: 0, pending: 2 });
  const [loading, setLoading] = useState(false);

  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [placeNames, setPlaceNames] = useState({});
  const [updatingIds, setUpdatingIds] = useState(new Set());
  const [statusFilter, setStatusFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const { user } = useAuth();

  // Fetch complaints with filters
  const fetchComplaints = useCallback(async () => {
    try {
      let url = 'http://localhost:5000/complaints?';
      if (statusFilter) url += `status=${encodeURIComponent(statusFilter)}&`;
      if (categoryFilter) url += `category=${encodeURIComponent(categoryFilter)}&`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Server not responding');
      const data = await res.json();
      setComplaints(data);
    } catch (err) {
      setError(err.message);
    }
  }, [statusFilter, categoryFilter]);

  // Fetch stats
  const fetchStats = useCallback(async () => {
    if (!user?.token) return;
    try {
      const res = await fetch('http://localhost:5000/admin/stats', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Stats fetch failed:', err);
    } finally {
      setStatsLoading(false);
    }
  }, [user?.token]);

  useEffect(() => {
    fetchComplaints();
  }, [fetchComplaints]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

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

  const updateStatus = async (id, status) => {
    if (!user?.token) {
      alert('Please login as admin first');
      return;
    }

    setUpdatingIds(prev => new Set([...prev, id]));

    try {
      const res = await fetch(`http://localhost:5000/updateComplaint/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${user.token}`
        },
        body: JSON.stringify({status})
      });

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          alert('Admin authorization failed. Please login again.');
        } else {
          const errorText = await res.text();
          throw new Error(`Server error ${res.status}: ${errorText.slice(0,100)}`);
        }
        return;
      }

      // Refresh full list on success
      const refreshRes = await fetch("http://localhost:5000/complaints");
      if (!refreshRes.ok) throw new Error('Failed to refresh data');
      const data = await refreshRes.json();
      setComplaints(data);

    } catch (err) {
      console.error('Status update failed:', err);
      alert('Update failed: ' + err.message);
    } finally {
      setUpdatingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(id);
        return newSet;
      });
    }
  };

  const openModal = (imageSrc) => {
    setSelectedImage(imageSrc);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const deleteComplaint = async (id) => {
    if (!confirm('Are you sure you want to delete this complaint? This action cannot be undone.')) return;
    try {
      console.log('Deleting ID:', id);
      const res = await fetch(`http://localhost:5000/complaints/${id}`, { 
        method: 'DELETE' 
      });
      console.log('Response status:', res.status, res.statusText);
      if (!res.ok) {
        const errorText = await res.text();
        console.error('Delete error response:', errorText);
        throw new Error(`HTTP ${res.status}: ${errorText.slice(0,100)}`);
      }
      setComplaints(prev => prev.filter(c => c._id !== id));
      alert('Complaint deleted successfully!');
    } catch (err) {
      console.error('Delete error:', err);
      alert('Delete failed: ' + err.message);
    }
  };

  if (loading) {
    return (
      <div className="admin-container">
        <div className="dashboard-card">
          <h2>Loading Dashboard...</h2>
          <div style={{textAlign: 'center', padding: '4rem'}}>
            <div className="spinner-large"></div>
            <p>Loading complaints...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-container">
        <div className="dashboard-card">
          <h2>Dashboard Error</h2>
          <div className="error-state" style={{maxWidth: '500px', margin: '2rem auto'}}>
            <p>⚠️ {error}</p>
            <button className="refresh-btn" onClick={() => window.location.reload()}>
              🔄 Reload Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="admin-container">
        <div className="dashboard-card">
          <h2>Municipality Dashboard</h2>

          {complaints.length === 0 ? (
            <div className="no-data">
              <div className="no-data-icon">📊</div>
              <h3>No Complaints</h3>
              <p>Complaints will appear here when citizens register them.</p>
            </div>
          ) : (
            <>
              <div className="admin-table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Category</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {complaints.map((item) => (
                      <tr key={item._id}>

                        <td className="img-cell">
                          <img 
                            src={item.image} 
                            alt="Complaint"
                            onClick={() => openModal(item.image)}
                          />
                        </td>

                        <td className="category-cell">
                          {item.category}
                        </td>

                        <td className="location-cell">
                          {item.placeName || placeNames[item._id] || `${item.latitude?.toFixed(4)}, ${item.longitude?.toFixed(4)}`}
                        </td>

                        <td className={`status-display status-${item.status?.toLowerCase() || 'pending'}`}>
                          {item.status || 'Pending'}
                        </td>

                        <td>
                          <select
                            className="status-select"
                            value={item.status || "Pending"}
                            onChange={(e) => updateStatus(item._id, e.target.value)}
                            disabled={updatingIds.has(item._id)}
                          >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                          </select>
                          {updatingIds.has(item._id) && (
                            <span className="spinner-small" style={{marginLeft: '0.5rem'}}>⏳</span>
                          )}
                          <button 
                            className="delete-btn"
                            onClick={() => deleteComplaint(item._id)}
                            title="Delete complaint"
                          >
                            🗑️
                          </button>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Complaint Map */}
              <div style={{marginTop:"40px"}}>
                <h3>📍 Complaint Locations</h3>
                <ComplaintMap complaints={complaints} />
              </div>

            </>
          )}
        </div>

        {/* Footer */}
        <footer className="page-footer">
          <div className="container">
            <p>&copy; 2024 Smart Civic. Made with ❤️ for India 🇮🇳</p>
          </div>
        </footer>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="modal-overlay active" onClick={closeModal}>
          <img src={selectedImage} alt="Full size" className="modal-image" />
          <button className="modal-close" onClick={closeModal}>×</button>
        </div>
      )}
    </>
  );
}

export default AdminDashboard;
