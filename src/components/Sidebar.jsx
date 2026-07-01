import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

const menuItems = [
  { icon: '🏠', label: 'Home',          path: '/'            },
  { icon: '🔥', label: 'Trending',      path: '/?cat=trending' },
  { icon: '🎵', label: 'Music',         path: '/?cat=music'    },
  { icon: '🎮', label: 'Gaming',        path: '/?cat=gaming'   },
  { icon: '📰', label: 'News',          path: '/?cat=news'     },
  { icon: '💻', label: 'Coding',        path: '/?cat=coding'   },
  { icon: '⚙️', label: 'Settings',      path: '/settings'      },
];

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/' && !location.search;
    return location.pathname + location.search === path;
  };

  return (
    <div className="sidebar">
      {menuItems.map((item) => (
        <div
          key={item.label}
          className={`sidebar-item ${isActive(item.path) ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
        >
          <span className="sidebar-icon">{item.icon}</span>
          <span className="sidebar-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export default Sidebar;