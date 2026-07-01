import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { searchVideos } from '../api/videoApi';
import './Search.css';
import BottomNav from '../components/BottomNav';

function Search() {
  const [searchParams]          = useSearchParams();
  const query                   = searchParams.get('q') || '';
  const navigate                = useNavigate();

  const [videos,  setVideos]    = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error,   setError]     = useState('');

  useEffect(() => {
    if (!query) return;
    loadResults();
  }, [query]);

  const loadResults = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await searchVideos(query);
      if (data.success) {
        setVideos(data.videos);
      }
    } catch (err) {
      setError('Search failed. Please try again.');
    }
    setLoading(false);
  };

  // Format time ago
  const timeAgo = (dateStr) => {
    if (!dateStr) return '';
    const diff = Date.now() - new Date(dateStr).getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days < 1)   return 'Today';
    if (days < 7)   return `${days} days ago`;
    if (days < 30)  return `${Math.floor(days / 7)} weeks ago`;
    if (days < 365) return `${Math.floor(days / 30)} months ago`;
    return `${Math.floor(days / 365)} years ago`;
  };

  return (
    <div className="search-page">
      <Navbar />

      <div className="search-body">

        {/* Heading */}
        <p className="search-heading">
          {loading ? 'Searching...' : `Results for "${query}"`}
        </p>

        {/* Loading skeletons */}
        {loading && (
          <div className="search-skeletons">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="search-skeleton">
                <div className="sk-thumb" />
                <div className="sk-info">
                  <div className="sk-line long"  />
                  <div className="sk-line medium" />
                  <div className="sk-line short" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="search-error">
            <p>{error}</p>
            <button onClick={loadResults}>Try Again</button>
          </div>
        )}

        {/* No results */}
        {!loading && !error && videos.length === 0 && (
          <div className="search-empty">
            <p>No results found for <strong>"{query}"</strong></p>
            <p>Try different keywords</p>
          </div>
        )}

        {/* Results list */}
        {!loading && !error && videos.length > 0 && (
          <div className="search-results">
            {videos.map((video) => (
              <div
                key={video.id}
                className="search-card"
                onClick={() => navigate(`/watch?v=${video.id}`)}
              >
                {/* Thumbnail */}
                <div className="search-thumb-wrap">
                  <img src={video.thumbnail} alt={video.title} />
                  <span className="search-duration">{video.duration}</span>
                </div>

                {/* Info */}
                <div className="search-info">
                  <h3 className="search-title">{video.title}</h3>
                  <p className="search-meta">
                    {video.views} · {timeAgo(video.publishedAt)}
                  </p>

                  <div className="search-channel">
                    <div className="search-avatar">
                      {video.channel?.charAt(0).toUpperCase()}
                    </div>
                    <span>{video.channel}</span>
                  </div>

                  <p className="search-desc">
                    {video.description?.slice(0, 120)}...
                  </p>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
            <BottomNav />
    </div>
  );
}

export default Search;