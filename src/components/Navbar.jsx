import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

function Navbar({ onLoginClick }) {
  const { user, logout } = useContext(AuthContext);
  const navigate         = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch(e);
  };

  return (
    <div className="navbar">

      {/* Logo */}
      <div className="navbar-logo" onClick={() => navigate('/')}>
        <span className="logo-icon">▶</span>
        <span className="logo-text">YouTube</span>
      </div>

      {/* Search */}
      <div className="navbar-search">
        <input
          type="text"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSearch}>🔍</button>
      </div>

      {/* Right */}
      <div className="navbar-right">
        {user ? (
          <div className="user-info">
            <div
              className="user-avatar"
              onClick={() => navigate('/profile')}
              title="My Profile"
            >
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <span
              className="user-name"
              onClick={() => navigate('/profile')}
            >
              {user.name}
            </span>
            <button className="signout-btn" onClick={logout}>
              Sign Out
            </button>
          </div>
        ) : (
          <button className="signin-btn" onClick={onLoginClick}>
            Sign In
          </button>
        )}
      </div>

    </div>
  );
}

export default Navbar;