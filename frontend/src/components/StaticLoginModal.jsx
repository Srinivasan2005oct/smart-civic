import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const StaticLoginModal = ({ isOpen, onClose, role }) => {
  const [email, setEmail] = useState(role === 'admin' ? 'admin@example.com' : 'citizen@example.com');
  const [password, setPassword] = useState(role === 'admin' ? 'admin' : '123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const expectedEmail = role === 'admin' ? 'admin@example.com' : 'citizen@example.com';
    const expectedPass = role === 'admin' ? 'admin' : '123';

    if (email === expectedEmail && password === expectedPass) {
      login(`static-${role}-token`, role);
      onClose();
      navigate(`/${role === 'admin' ? 'admin' : 'user'}`);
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
        <h3>{role.charAt(0).toUpperCase() + role.slice(1)} Login</h3>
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
            {loading ? 'Logging in...' : `${role.charAt(0).toUpperCase() + role.slice(1)} Login`}
          </button>
          {error && <p className="error">{error}</p>}
        </form>
        <p><strong>Default:</strong> {email} / {expectedPass}</p>
      </div>
    </div>
  );
};

export default StaticLoginModal;

