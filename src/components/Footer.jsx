import { Link } from 'react-router-dom';
import universityLogo from '../assets/images/University.png';
/*import logo from '../assets/images/logo.png';*/

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon">
                <img src={universityLogo} alt="logo" />
                 {/*<img src={logo} alt="logo" />*/}
              </div>
              <span>Jagu College</span>
            </div>
            <p className="footer-description">
              Жалал-Абадский колледж ЖАГУ им. Б. Осмонова — современное учебное заведение 
              с международными стандартами образования. Готовим профессионалов будущего с 2000 года.
            </p>
            <div className="footer-social">
              <a href="#" className="footer-social-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z"/>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                </svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="Telegram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Навигация</h4>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Главная</Link></li>
              <li><Link to="/about" className="footer-link">О нас</Link></li>
              <li><Link to="/programs" className="footer-link">Программы</Link></li>
              <li><Link to="/teachers" className="footer-link">Преподаватели</Link></li>
              <li><Link to="/news" className="footer-link">Новости</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Программы</h4>
            <ul className="footer-links">
              <li><Link to="/programs" className="footer-link">IT технологии</Link></li>
              <li><Link to="/programs" className="footer-link">Бухгалтерский учет</Link></li>
              <li><Link to="/programs" className="footer-link">Право</Link></li>
              <li><Link to="/programs" className="footer-link">Дизайн</Link></li>
              <li><Link to="/programs" className="footer-link">Переводческое дело</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Контакты</h4>
            <ul className="footer-links">
              <li className="footer-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{display: 'inline', verticalAlign: 'middle', marginRight: '8px'}}>
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                г. Жалал-Абад, ул. Розы Азимова, 49
              </li>
              <li><a href="tel:+996372221234" className="footer-link">+996 (3722) 2-XX-XX</a></li>
              <li><a href="mailto:jaku@jagu.edu.kg" className="footer-link">jaku@jagu.edu.kg</a></li>
              <li className="footer-link">Пн-Пт: 8:00 - 18:00</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Жалал-Абадский колледж ЖАГУ им. Б. Осмонова. Все права защищены. Автор: Р. Алихан</p>
          <Link to="/admin" className="footer-admin-link">Digital College Platform v3.0</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
