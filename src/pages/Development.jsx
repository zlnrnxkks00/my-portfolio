import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import '../styles/Development.css';

const projects = [
  {
    id: 1,
    title: 'Mesto',
    description: 'Интерактивная страница для фотографий. Можно добавлять фото, ставить лайки и удалять. Полностью адаптивный интерфейс с авторизацией.',
    tech: ['React', 'CSS', 'JavaScript', 'API'],
    githubLink: 'https://github.com/tvoi-github/mesto',
    image: '/projects/mesto.jpg',
    meta: 'FRONTEND // 2024'
  },
  {
    id: 2,
    title: 'Stellar Burgers',
    description: 'Космическое приложение-конструктор бургеров с перетаскиванием ингредиентов. Redux-логика, роутинг, Drag-and-Drop.',
    tech: ['React', 'Redux', 'CSS', 'DnD'],
    githubLink: 'https://github.com/tvoi-github/stellar-burgers',
    image: '/projects/stellar.jpg',
    meta: 'REACT // REDUX // 2024'
  },
  {
    id: 3,
    title: 'Mandato',
    description: 'Корпоративный сайт для компании с адаптивным дизайном. Анимации, оптимизация изображений, кастомные хуки.',
    tech: ['React', 'JavaScript', 'CSS', 'Framer'],
    githubLink: 'https://github.com/tvoi-github/mandato',
    image: '/projects/mandato.jpg',
    meta: 'FRONTEND // 2024'
  },
  {
    id: 4,
    title: 'Photo Gallery',
    description: 'Приложение для просмотра и организации фотографий. Бесконечная лента, фильтрация, лайки, сохранение в localStorage.',
    tech: ['React', 'CSS', 'API', 'Hooks'],
    githubLink: 'https://github.com/tvoi-github/photo-gallery',
    image: '/projects/gallery.jpg',
    meta: 'REACT // HOOKS // 2024'
  }
];

function Development() {
  return (
    <div className="development-page">
      <div className="container">
        
        {/* Hero секция */}
        <section className="hero dev-hero">
          <div className="hero-content">
            <div className="meta-text">SYS.REQ // 002.DEV</div>
            <div className="hero-label">WHAT I BUILD</div>
            <h1 className="title-masakr">CODE</h1>
            <p className="hero-desc">
              Фронтенд-разработчик с любовью к чистому коду и эстетике. 
              Создаю интерфейсы, которые не только работают, но и вдохновляют. 
              React, JavaScript, адаптивная верстка — мои основные инструменты.
            </p>
          </div>

          <div className="hero-image-wrapper">
            <img 
              src="/photos/CODE_HERO.jpg" 
              alt="Code"
              className="hero-image"
            />
          </div>
        </section>

        {/* Секция со стеком технологий */}
        <section className="tech-section">
          <div className="section-header">
            <h2 className="section-title">Tech Stack</h2>
            <div className="meta-text section-meta">
              Tools & Technologies
            </div>
          </div>

          <div className="tech-stack-container">
            <div className="tech-grid">
              <div className="tech-item">
                <span className="tech-icon">⚛️</span>
                <span className="tech-name">React</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">🟨</span>
                <span className="tech-name">JavaScript</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">🔷</span>
                <span className="tech-name">TypeScript</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">🎨</span>
                <span className="tech-name">CSS3</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">📦</span>
                <span className="tech-name">Redux</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">⚡</span>
                <span className="tech-name">Vite</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">🔄</span>
                <span className="tech-name">REST API</span>
              </div>
              <div className="tech-item">
                <span className="tech-icon">📱</span>
                <span className="tech-name">Responsive</span>
              </div>
            </div>
          </div>
        </section>

        {/* Секция проектов */}
        <section className="projects-section">
          <div className="section-header">
            <h2 className="section-title">Constructs</h2>
            <div className="meta-text section-meta">
              Deployed Systems // Active
            </div>
          </div>

          <div className="projects-grid">
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}

export default Development;