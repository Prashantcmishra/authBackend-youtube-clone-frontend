import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getVideoById, getVideos } from '../api/videoApi';
import './Watch.css';
import BottomNav from '../components/BottomNav'; 

function Watch() {
  const [searchParams]                  = useSearchParams();
  const videoId                         = searchParams.get('v');

  const [video,        setVideo]        = useState(null);
  const [related,      setRelated]      = useState([]);
  const [loading,      setLoading]      = useState(true);

  const [showControls, setShowControls] = useState(true);
  const [isPlaying,    setIsPlaying]    = useState(false);
  const [isMuted,      setIsMuted]      = useState(false);
  const [volume,       setVolume]       = useState(1);
  const [currentTime,  setCurrentTime]  = useState(0);
  const [duration,     setDuration]     = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const videoRef   = useRef(null);
  const wrapperRef = useRef(null);
  const timerRef   = useRef(null);

  // Fetch video detail + related
  useEffect(() => {
    if (!videoId) return;
    loadVideo();
    loadRelated();
  }, [videoId]);

  const loadVideo = async () => {
    setLoading(true);
    try {
      const { data } = await getVideoById(videoId);
      if (data.success) setVideo(data.video);
    } catch (err) {
      console.error('Failed to load video', err);
    }
    setLoading(false);
  };

  const loadRelated = async () => {
    try {
      const { data } = await getVideos('trending');
      if (data.success) setRelated(data.videos.slice(0, 8));
    } catch (err) {
      console.error('Failed to load related', err);
    }
  };

  // Mouse move - show/hide controls
  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      if (isPlaying) setShowControls(false);
    }, 3000);
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolume = (e) => {
    const val = e.target.value;
    videoRef.current.volume = val;
    setVolume(val);
    setIsMuted(val == 0);
  };

  const handleSeek = (e) => {
    const val = e.target.value;
    videoRef.current.currentTime = val;
    setCurrentTime(val);
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      wrapperRef.current.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
    setIsFullscreen(!isFullscreen);
  };

  const formatTime = (sec) => {
    if (isNaN(sec)) return '0:00';
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    return `${m}:${String(s).padStart(2,'0')}`;
  };

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  // YouTube embed URL
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

  return (
    <div className="watch-page">
      <Navbar />

      <div className="watch-layout">

        {/* Left */}
        <div className="watch-left">

          {/* YouTube iframe player */}
          <div className="player-wrapper" ref={wrapperRef}>
            {loading ? (
              <div className="player-skeleton" />
            ) : (
              <iframe
                className="player-iframe"
                src={embedUrl}
                title={video?.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>

          {/* Video Info */}
          {!loading && video && (
            <div className="video-info-box">
              <h2 className="video-info-title">{video.title}</h2>

              <div className="video-info-meta">
                <span>{video.views}</span>
                <span>·</span>
                <span>{video.publishedAt?.slice(0, 10)}</span>
              </div>

              <div className="video-channel-row">
                <div className="channel-avatar">
                  {video.channel?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="channel-name">{video.channel}</p>
                  <p className="channel-subs">YouTube Channel</p>
                </div>
                <button className="subscribe-btn">Subscribe</button>
              </div>

              {/* Description */}
              <div className="video-description">
                <p>{video.description}</p>
              </div>
            </div>
          )}

        </div>

        {/* Right - Related */}
        <div className="watch-right">
          <p className="related-title">Related Videos</p>
          {related.map((v) => (
            <div
              key={v.id}
              className="related-card"
              onClick={() => window.location.href = `/watch?v=${v.id}`}
            >
              <img src={v.thumbnail} alt={v.title} />
              <div className="related-info">
                <p className="related-card-title">{v.title}</p>
                <p className="related-channel">{v.channel}</p>
                <p className="related-meta">{v.views}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
         <BottomNav />
    </div>
  );
}

export default Watch;