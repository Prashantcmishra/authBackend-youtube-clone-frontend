import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../api/axios';
import './LoginPopup.css';

function LoginPopup({ onClose }) {
  const { login } = useContext(AuthContext);
  const navigate  = useNavigate();

  const [mode, setMode]       = useState('login');
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  // Form fields
  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [mobile,   setMobile]   = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    setError('');
    if (!email || !password) {
      setError('Please enter email and password');
      return;
    }
    setLoading(true);
    try {
      const { data } = await API.post('/auth/login', { email, password });
      if (data.success) {
        login(data.user, data.accessToken, data.refreshToken);
        onClose();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Try again.');
    }
    setLoading(false);
  };

  const handleRegister = async () => {
    setError('');
    if (!name || !email || !mobile || !password) {
      setError('Please fill all fields');
      return;
    }
    setLoading(true);
    try {
      const { data } = await API.post('/auth/register', {
        name,
        email,
        mobile,
        password,
      });
      if (data.success) {
        // After register → go to login mode
        setMode('login');
        setError('Registered successfully! Please login.');
        setName(''); setMobile(''); setPassword('');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    }
    setLoading(false);
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup-box" onClick={(e) => e.stopPropagation()}>

        <button className="popup-close" onClick={onClose}>✕</button>

        {mode === 'login' ? (
          <>
            <h2>Sign In</h2>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="popup-error">{error}</p>}

            <button
              className="popup-btn"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Login'}
            </button>

            <p className="popup-switch">
              No account?{' '}
              <span onClick={() => { setError(''); setMode('register'); }}>
                Register here
              </span>
            </p>
          </>
        ) : (
          <>
            <h2>Create Account</h2>

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="text"
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="popup-error">{error}</p>}

            <button
              className="popup-btn"
              onClick={handleRegister}
              disabled={loading}
            >
              {loading ? 'Registering...' : 'Register'}
            </button>

            <p className="popup-switch">
              Have account?{' '}
              <span onClick={() => { setError(''); setMode('login'); }}>
                Login here
              </span>
            </p>
          </>
        )}

      </div>
    </div>
  );
}

export default LoginPopup;