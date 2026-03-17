import { useState } from 'react';
import PhotoCard from '../components/PhotoCard';
import VideoCard from '../components/VideoCard';
import ImagePopup from '../components/ImagePopup';
import VideoPopup from '../components/VideoPopup'; // Импортируем новый компонент
import '../styles/Photography.css';

// Твои фото
const photos = [
  { 
    id: 1, 
    url: '/photos/NUDE.JPG', 
    description: 'NUDE' 
  },
  { 
    id: 2, 
    url: '/photos/EMOTIONS.JPG', 
    description: 'EMOTIONS' 
  },
  { 
    id: 3, 
    url: '/photos/MUM.JPG', 
    description: 'MUM' 
  },
  { 
    id: 4, 
    url: '/photos/PORTRET.PNG', 
    description: 'PORTRAIT' 
  },
  { 
  
    id: 5, 
    url: '/photos/SPORT.JPG', 
    description: 'SPORT' 
  },
  
  { 
    id: 6, 
    url: '/photos/DETAILS.PNG', 
    description: 'DETAILS' 
  },
  { 
    id: 7, 
    url: '/photos/Black.jpeg', 
    description: 'GROUP PHOTO' 
  },
  { 
    id: 8, 
    url: '/photos/Sambo.jpg', 
    description: 'EVENT' 
  }
];

const videos = [
  {
    id: 1,
    src: 'video/NOT_AFRAID.mp4',
    poster: '/video-thumbnails/not-afraid.jpg',
    title: 'NOT AFRAID',
    description: 'съемка сниппета, закадровые моменты',
    meta: '4K // 24FPS'
  },
  {
    id: 2,
    src: 'video/FAULD.mp4',
    title: 'YOUR',
    description: 'видео про чувства и что на самом деле происходит у многих в голове',
    meta: 'HD // 30FPS'
  },
  {
    id: 3,
    src: 'video/VIKTORIA.mp4',
    title: 'ВИКТОРИЯ ЕВСЕЕВА',
    description: 'маленькая история о Крымской спортсменке',
    meta: '4K // 25FPS'
  },
  {
    id: 4,
    src: 'video/ANOTHER.mp4',
    title: 'RUN',
    description: 'побег',
    meta: 'HD // 30FPS'
  }
];

function Photography() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isPhotoPopupOpen, setIsPhotoPopupOpen] = useState(false);
  
  // Новые состояния для видео
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isVideoPopupOpen, setIsVideoPopupOpen] = useState(false);

  // Обработчики для фото
  const handlePhotoClick = (photo) => {
    setSelectedPhoto(photo);
    setIsPhotoPopupOpen(true);
  };

  const handleClosePhotoPopup = () => {
    setIsPhotoPopupOpen(false);
    setSelectedPhoto(null);
  };

  // Обработчики для видео
  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setIsVideoPopupOpen(true);
  };

  const handleCloseVideoPopup = () => {
    setIsVideoPopupOpen(false);
    setSelectedVideo(null);
  };

  return (
    <div className="photography-page">
      <div className="container">
        
        {/* Hero секция */}
        <section className="hero">
          <div className="hero-content">
            <div className="meta-text">SYS.REQ // 001.PHOTO</div>
            <div className="hero-label">WHO AM I</div>
            <h1 className="title-masakr">ЗЛАТА</h1>
            <p className="hero-desc">
              Я фотограф и фронтенд-разработчик. Для меня фотография — это способ остановить время 
              и рассказать историю без слов. Специализируюсь на репортажной и уличной 
              съемке, ищу искренние эмоции и красивые световые сцены в повседневности.
              Код для меня такой же инструмент, как и камера.
            </p>
          </div>

          <div className="hero-image-wrapper">
            <img 
              src="/photos/HERO.jpg" 
              alt="Злата"
              className="hero-image"
            />
          </div>
        </section>

        {/* Секция галереи */}
        <section className="gallery-section">
          <div className="section-header">
            <h2 className="section-title">The Archives</h2>
            <div className="meta-text section-meta">
              Visceral Captures // MMXXIV
            </div>
          </div>

          <div className="photo-grid">
            {photos.map(photo => (
              <PhotoCard 
                key={photo.id} 
                photo={photo} 
                onPhotoClick={handlePhotoClick}
              />
            ))}
          </div>
        </section>

        {/* Секция видео */}
        <section className="video-section">
          <div className="section-header">
            <h2 className="section-title">Moving Shadows</h2>
            <div className="meta-text section-meta">
              Cinematic Records // 24FPS
            </div>
          </div>

          <div className="video-grid">
            {videos.map(video => (
              <VideoCard 
                key={video.id} 
                video={video} 
                onVideoClick={handleVideoClick} // Передаём обработчик
              />
            ))}
          </div>
        </section>

      </div>

      {/* Попап для фото */}
      <ImagePopup 
        isOpen={isPhotoPopupOpen}
        photo={selectedPhoto}
        onClose={handleClosePhotoPopup}
      />

      {/* Попап для видео */}
      <VideoPopup 
        isOpen={isVideoPopupOpen}
        video={selectedVideo}
        onClose={handleCloseVideoPopup}
      />
    </div>
  );
}

export default Photography;