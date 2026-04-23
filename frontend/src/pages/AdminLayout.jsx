import React from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import AdminDashboard from './AdminDashboard';
import AdminFeedback from './AdminFeedback';
import './AdminDashboard.css'; // Shared styles

const AdminLayout = () => {
  const { user, logout } = useAuth();

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <h3>👨‍💼 Admin Panel</h3>
          <p>Welcome, {user?.username}</p>
        </div>
        <nav className="sidebar-nav">
          <a href="/admin" className="nav-item active">
            📊 Dashboard
          </a>
          <a href="/admin/track" className="nav-item">
            📈 Track Status
          </a>

          <a href="/admin/feedback" className="nav-item">
            💬 Feedback
          </a>
        </nav>
        <button className="logout-btn" onClick={logout}>
          🚪 Logout
        </button>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;

