import { useState, useRef } from 'react';
import '../styles/VideoCard.css';

function VideoCard({ video, onVideoClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef(null);

  const handleClick = () => {
    // Вызываем функцию из родителя с данными видео
    onVideoClick(video);
  };

  return (
    <div 
      className={`video-card ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <div className="video-player">
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          preload="metadata"
          muted
          playsInline
        />
        
        {/* Затемнение при наведении */}
        {isHovered && (
          <div className="video-overlay">
            <span className="meta-text">CLICK TO WATCH</span>
          </div>
        )}

        {/* Кнопка Play */}
        <div className="play-btn">
          <span className="play-icon"></span>
        </div>
      </div>

      <div className="video-info">
        <h3 className="calligraphic">{video.title}</h3>
        <p className="video-description">{video.description}</p>
        {video.meta && (
          <div className="video-meta meta-text">
            {video.meta}
          </div>
        )}
      </div>
    </div>
  );
}

export default VideoCard;