import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import GrainCanvas from './components/GrainCanvas';
import Header from './components/Header';
import Footer from './components/Footer';
import Photography from './pages/Photography';
import Development from './pages/Development';
import './styles/global.css';

function App() {
  // Обновляем год в футере при загрузке
  useEffect(() => {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  }, []);

  return (
    <BrowserRouter>
      <div className="app">
        {/* Canvas с эффектом зернистости - поверх всего, но не мешает кликам */}
        <GrainCanvas />
        
        {/* Основной контент */}
        <div className="content">
          <Header />
          
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Photography />} />
              <Route path="/development" element={<Development />} />
            </Routes>
          </main>
          
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;