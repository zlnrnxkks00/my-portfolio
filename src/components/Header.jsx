import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../styles/Header.css';

function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  // Определяем активную страницу для подсветки ссылки
  const isPhotography = location.pathname === '/';
  const isDevelopment = location.pathname === '/development';

  // Отслеживаем скролл для изменения стиля хедера
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-inner">
        {/* Левая часть - бренд/имя */}
        <div className="brand">
          <span className="brand-name calligraphic">ЗЛАТА</span>
          <span className="meta-text">ФОТОГРАФ // РАЗРАБОТЧИК</span>
        </div>

        {/* Правая часть - навигация */}
        <nav>
          <Link 
            to="/" 
            className={`nav-link ${isPhotography ? 'active' : ''}`}
          >
            Фотография
          </Link>
          <Link 
            to="/development" 
            className={`nav-link ${isDevelopment ? 'active' : ''}`}
          >
            Frontend-разработка
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;