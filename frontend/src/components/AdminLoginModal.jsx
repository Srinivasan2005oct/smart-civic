import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../pages/LoginModal.css';

const AdminLoginModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Static admin check
    if (email === 'admin@example.com' && password === 'admin') {
      login('static-admin-token', 'Admin', 'admin');
      onClose();

      navigate('/admin');
      alert('Admin login successful!');
      setLoading(false);
      return;
    }

    setError('Invalid admin credentials');
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h3>Admin Login</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={loading}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Admin Login'}
          </button>
          {error && <p className="error">{error}</p>}
        </form>
        <p><strong>Default:</strong> admin@example.com / admin</p>
      </div>
    </div>
  );
};

export default AdminLoginModal;

