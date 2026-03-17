import { useEffect } from 'react';
import '../styles/ImagePopup.css';

function ImagePopup({ isOpen, photo, onClose }) {
  // Блокируем скролл body когда открыт лайтбокс
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  // Закрытие по клавише Escape
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !photo) return null;

  // Форматируем описание для отображения в оверлее
  const formatOverlayText = (description) => {
    if (!description) return '';
    if (description.includes('//')) return description;
    const id = photo.id.toString().padStart(2, '0');
    return `${id} // ${description}`;
  };

  return (
    <div className="lightbox active" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Закрыть">
          <span className="close-icon">×</span>
        </button>
        <img 
          src={photo.url} 
          alt={photo.description || 'Увеличенное фото'} 
          className="lightbox-image"
        />
        {/* Оверлей с подписью прямо на фото, как в галерее */}
        {photo.description && (
          <div className="lightbox-overlay">
            <span className="meta-text">
              {formatOverlayText(photo.description)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default ImagePopup;