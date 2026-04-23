import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const LoginModal = ({ isOpen, onClose, isAdminMode = false }) => {
  const [email, setEmail] = useState(isAdminMode ? 'admin@example.com' : '');
  const [password, setPassword] = useState(isAdminMode ? 'admin' : '');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const role = isAdminMode ? 'admin' : 'citizen';

    try {
      const url = isRegister ? '/register' : '/login';
      const res = await fetch(`http://localhost:5000${url}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      login(data.token, data.role);
      onClose();
      if (isAdminMode) {
        navigate('/admin/track');
      } else {
        navigate('/track');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h3>{isAdminMode ? 'Admin' : ''} {isRegister ? 'Register' : 'Login'}</h3>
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
            {loading ? 'Loading...' : (isRegister ? 'Register' : 'Login')}
          </button>
          {error && <p className="error">{error}</p>}
        </form>
        <p>
          {isRegister ? 'Already have account?' : "Don't have account?"}
          <button type="button" onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? 'Login' : 'Register'}
          </button>
        </p>
        {isAdminMode && (
          <p><strong>Default Admin:</strong> admin@example.com / admin</p>
        )}
      </div>
    </div>
  );
};

export default LoginModal;

