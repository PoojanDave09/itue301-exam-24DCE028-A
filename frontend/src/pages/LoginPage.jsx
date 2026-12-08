import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.');
      return;
    }

    // Placeholder local login for Task 1 (wired to Express API in Task 2)
    login({
      customer: { name: email.split('@')[0], email },
      token: 'demo-token',
      role: email.includes('agent') ? 'agent' : 'customer',
    });
    navigate('/my-parcels');
  };

  return (
    <section className="page-card">
      <h1>SwiftParcel Login</h1>
      <p className="subtitle">Sign in to book and track your parcels.</p>

      {error && <p className="error-text">{error}</p>}

      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            required
          />
        </label>

        <button type="submit" className="btn-primary">
          Login
        </button>
      </form>
    </section>
  );
}
