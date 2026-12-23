import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: 'aarav@sawari.in',
    password: 'password',
    phone: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setSession } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = isRegister ? await registerUser(form) : await loginUser(form);
      setSession(data);
      navigate('/rides');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: '460px' }}>
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">
          <h1 className="h4 fw-bold mb-1">
            {isRegister ? 'Create your Sawari account' : 'Welcome back'}
          </h1>
          <p className="text-muted small mb-4">
            One login works for both Drivers and Travellers.
          </p>

          {error && <div className="alert alert-danger py-2 small">{error}</div>}

          <form onSubmit={onSubmit} className="d-grid gap-3">
            {isRegister && (
              <>
                <input
                  required
                  placeholder="Full name"
                  className="form-control"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  required
                  placeholder="Phone number"
                  className="form-control"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </>
            )}
            <input
              required
              type="email"
              placeholder="Email"
              className="form-control"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              required
              type="password"
              placeholder="Password"
              className="form-control"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button disabled={loading} className="btn btn-teal fw-semibold py-2">
              {loading ? 'Please wait...' : isRegister ? 'Sign up' : 'Log in'}
            </button>
          </form>

          <button
            type="button"
            onClick={() => setIsRegister((v) => !v)}
            className="btn btn-link w-100 mt-3 small sawari-teal text-decoration-none"
          >
            {isRegister ? 'Already have an account? Log in' : 'New to Sawari? Create an account'}
          </button>
        </div>
      </div>
    </div>
  );
}