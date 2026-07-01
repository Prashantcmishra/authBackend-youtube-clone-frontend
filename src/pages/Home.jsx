import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import VideoCard from '../components/VideoCard';
import LoginPopup from '../components/LoginPopup';
import { getVideos } from '../api/videoApi';
import './Home.css';
import BottomNav from '../components/BottomNav';

const CATEGORIES = ['trending', 'music', 'gaming', 'news', 'coding'];

function Home() {
  const [searchParams]              = useSearchParams();
  const catFromUrl                  = searchParams.get('cat') || 'trending';

  const [showPopup,  setShowPopup]  = useState(false);
  const [videos,     setVideos]     = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState('');
  const [category,   setCategory]   = useState(catFromUrl);

  // When URL category changes → update
  useEffect(() => {
    setCategory(catFromUrl);
  }, [catFromUrl]);

  // When category changes → fetch videos
  useEffect(() => {
    fetchVideos(category);
  }, [category]);

  const fetchVideos = async (cat) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await getVideos(cat);
      if (data.success) setVideos(data.videos);
    } catch (err) {
      setError('Failed to load videos. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="home-wrapper">

      {/* Navbar */}
      <Navbar onLoginClick={() => setShowPopup(true)} />

      <div className="home-body">

        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <div className="home-main">

          {/* Category tabs */}
          <div className="category-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          {/* Page body — blurs when popup open */}
          <div
            className={`home-content ${showPopup ? 'blurred' : ''}`}
            onClick={!showPopup ? () => setShowPopup(true) : undefined}
          >

            {/* Loading skeletons */}
            {loading && (
              <div className="video-grid">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="skeleton-card">
                    <div className="skeleton-thumb" />
                    <div className="skeleton-line long"  />
                    <div className="skeleton-line short" />
                  </div>
                ))}
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="home-error">
                <p>{error}</p>
                <button onClick={() => fetchVideos(category)}>
                  Try Again
                </button>
              </div>
            )}

            {/* Videos */}
            {!loading && !error && videos.length > 0 && (
              <div className="video-grid">
                {videos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            )}

            {/* Empty */}
            {!loading && !error && videos.length === 0 && (
              <div className="home-empty">
                <p>No videos found.</p>
              </div>
            )}

          </div>

        </div>
      </div>

      {/* Login Popup */}
      {showPopup && (
        <LoginPopup onClose={() => setShowPopup(false)} />
      )}


  <BottomNav onLoginClick={() => setShowPopup(true)} />
    </div>
  );
}

export default Home;