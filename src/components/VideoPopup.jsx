import { useEffect, useRef } from 'react';
import '../styles/VideoPopup.css';

function VideoPopup({ isOpen, video, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Принудительно загружаем видео
      if (videoRef.current) {
        videoRef.current.load();
      }
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen || !video) return null;

  return (
    <div className="video-popup active" onClick={onClose}>
      <div className="video-popup-content" onClick={(e) => e.stopPropagation()}>
        <button className="video-popup-close" onClick={onClose}>×</button>
        
        <div className="video-container">
          <video
            ref={videoRef}
            controls
            autoPlay
            playsInline
            preload="auto"
          >
            <source src={video.src} type="video/mp4" />
            Ваш браузер не поддерживает видео.
          </video>
        </div>

        <div className="video-popup-info">
          <h3>{video.title}</h3>
          <p>{video.description}</p>
        </div>
      </div>
    </div>
  );
}

export default VideoPopup;