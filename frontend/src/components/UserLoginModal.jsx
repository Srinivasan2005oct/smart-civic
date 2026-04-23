import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../pages/LoginModal.css';

const UserLoginModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('citizen@example.com');
  const [password, setPassword] = useState('123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Static user check
    if (email === 'citizen@example.com' && password === '123') {
      login('static-user-token', 'citizen');
      onClose();
      navigate('/user');
      alert('Citizen login successful!');
      setLoading(false);
      return;
    }

    setError('Invalid credentials');
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h3>Citizen Login</h3>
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
            {loading ? 'Logging in...' : 'Citizen Login'}
          </button>
          {error && <p className="error">{error}</p>}
        </form>
        <p><strong>Default:</strong> citizen@example.com / 123</p>
      </div>
    </div>
  );
};

export default UserLoginModal;

