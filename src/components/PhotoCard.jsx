import { useState } from 'react';
import '../styles/PhotoCard.css';

function PhotoCard({ photo, onPhotoClick }) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Форматируем описание для отображения в оверлее
  const formatOverlayText = (description) => {
    // Если описание уже содержит "//", оставляем как есть
    if (description.includes('//')) return description;
    
    // Иначе добавляем номер и описание
    const id = photo.id.toString().padStart(2, '0');
    return `${id} // ${description}`;
  };

  const handleImageError = () => {
    setImageError(true);
    console.log('Ошибка загрузки фото:', photo.url);
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <div 
      className="photo-item" 
      onClick={() => onPhotoClick(photo)}
    >
      {!imageError ? (
        <img 
          src={photo.url} 
          alt={photo.description || 'Фото'}
          onError={handleImageError}
          onLoad={handleImageLoad}
          className={`photo-image ${imageLoaded ? 'loaded' : ''}`}
        />
      ) : (
        <div className="photo-placeholder">
          <span className="placeholder-text">⚠️</span>
          <span className="placeholder-id">{photo.id}</span>
        </div>
      )}
      
      {/* Оверлей с подписью (всегда есть в разметке, появляется при наведении) */}
      <div className="photo-overlay">
        <span className="meta-text">
          {formatOverlayText(photo.description)}
        </span>
      </div>
    </div>
  );
}

export default PhotoCard;