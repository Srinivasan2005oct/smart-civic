import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './LoginModal.css'; // Reuse styling

function AdminLoginPage() {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (username === 'admin' && password === 'admin123') {
      login('admin-token', 'Admin', 'admin');
      navigate('/admin/track');
    } else {
      setError('Invalid credentials');
    }
    setLoading(false);
  };

  return (
    <div className="login-page">
    <div className="login-container admin-theme">
        <h1>Admin Login</h1>
        <p>Enter credentials to access Track Status & Dashboard</p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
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
            {loading ? (
              <>
                <span className="loading-spinner"></span>
                Logging in...
              </>
            ) : (
              'Login as Admin'
            )}
          </button>
          {error && <p className="error">{error}</p>}
        </form>
        <p><strong>Default:</strong> admin / admin123</p>
        <button onClick={() => navigate('/')}>← Back to Home</button>
      </div>
    </div>
  );
}

export default AdminLoginPage;

