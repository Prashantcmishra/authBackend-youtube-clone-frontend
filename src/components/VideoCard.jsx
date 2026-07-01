import { useNavigate } from 'react-router-dom';
import './VideoCard.css';

function VideoCard({ video }) {
  const navigate = useNavigate();

  // Format time ago
  const timeAgo = (dateStr) => {
    if (!dateStr) return '';
    const diff = Date.now() - new Date(dateStr).getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days < 1)  return 'Today';
    if (days < 7)  return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    if (days < 365) return `${Math.floor(days / 30)} months ago`;
    return `${Math.floor(days / 365)} years ago`;
  };

  return (
    <div
      className="video-card"
      onClick={(e) => {
        e.stopPropagation();
        navigate(`/watch?v=${video.id}`);
      }}
    >
      {/* Thumbnail */}
      <div className="video-thumbnail">
        <img src={video.thumbnail} alt={video.title} />
        <span className="video-duration">{video.duration}</span>
      </div>

      {/* Info */}
      <div className="video-info">
        <div className="video-avatar">
          {video.channel?.charAt(0).toUpperCase()}
        </div>
        <div className="video-details">
          <p className="video-title">{video.title}</p>
          <p className="video-channel">{video.channel}</p>
          <p className="video-meta">
            {video.views} · {timeAgo(video.publishedAt)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default VideoCard;