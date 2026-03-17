import '../styles/Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-year">
          © {currentYear} все права защищены
        </div>
        <div className="footer-social">
          <a href="https://github.com/zlnrnxkks00/" target="_blank" rel="noopener noreferrer" className="social-link">
            GitHub
          </a>
          <a href="https://t.me/imsureinyou0/" target="_blank" rel="noopener noreferrer" className="social-link">
            Telegram
          </a>
          <a href="https://www.instagram.com/imsureinyou?igsh=Z3dnOTh0MzU1Z3po&utm_source=qr/" target="_blank" rel="noopener noreferrer" className="social-link">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;