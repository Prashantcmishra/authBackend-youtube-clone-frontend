import { useNavigate, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import './BottomNav.css';

const navItems = [
  { icon: '🏠', label: 'Home',    path: '/'        },
  { icon: '🔥', label: 'Trending', path: '/?cat=trending' },
  { icon: '🔍', label: 'Search',  path: '/search'  },
  { icon: '👤', label: 'Profile', path: '/profile' },
];

function BottomNav({ onLoginClick }) {
  const navigate     = useNavigate();
  const location     = useLocation();
  const { user }     = useContext(AuthContext);

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/' && !location.search;
    }
    return (location.pathname + location.search).startsWith(path);
  };

  const handleClick = (item) => {
    // Profile needs login
    if (item.path === '/profile' && !user) {
      onLoginClick();
      return;
    }
    navigate(item.path);
  };

  return (
    <div className="bottom-nav">
      {navItems.map((item) => (
        <div
          key={item.label}
          className={`bottom-nav-item ${isActive(item.path) ? 'active' : ''}`}
          onClick={() => handleClick(item)}
        >
          <span className="bottom-nav-icon">{item.icon}</span>
          <span className="bottom-nav-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export default BottomNav;