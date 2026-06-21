import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getFromStorage, STORAGE_KEYS, initializeStorage } from '../utils/storage';
import { programs as defaultPrograms } from '../data/programs';
import { news as defaultNews } from '../data/news';
import { teachers as defaultTeachers } from '../data/teachers';
import { formatDate, truncate} from '../utils/helpers';

const Home = () => {
  const [stats, setStats] = useState({ students: 0, programs: 0, teachers: 0, employment: 0 });
  const [programs, setPrograms] = useState([]);
  const [news, setNews] = useState([]);
  const statsRef = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    // Инициализация localStorage при первом запуске
    initializeStorage(defaultNews, defaultPrograms, defaultTeachers, {});
    
    // Загрузка данных из localStorage
    setPrograms(getFromStorage(STORAGE_KEYS.PROGRAMS, defaultPrograms));
    setNews(getFromStorage(STORAGE_KEYS.NEWS, defaultNews));
  }, []);

  const featuredPrograms = programs.filter(p => p.featured).slice(0, 4);
  const featuredNews = news.filter(n => n.featured).sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated) {
          setAnimated(true);
          const storedTeachers = getFromStorage(STORAGE_KEYS.TEACHERS, defaultTeachers);
          const storedPrograms = getFromStorage(STORAGE_KEYS.PROGRAMS, defaultPrograms);
          const totalStudents = storedPrograms.reduce((sum, p) => sum + (p.studentsCount || 0), 0);
          setStats({ 
            students: totalStudents, 
            programs: storedPrograms.length, 
            teachers: storedTeachers.length, 
            employment: 92 
          });
        }
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [animated]);

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-shapes">
            <div className="hero-shape hero-shape-1"></div>
            <div className="hero-shape hero-shape-2"></div>
            <div className="hero-shape hero-shape-3"></div>
            <div className="hero-shape hero-shape-4"></div>
          </div>
          <div className="hero-building">
            <div className="hero-building-column" style={{ height: '60%' }}></div>
            <div className="hero-building-column" style={{ height: '100%' }}></div>
            <div className="hero-building-column" style={{ height: '80%' }}></div>
            <div className="hero-building-column" style={{ height: '120%' }}></div>
            <div className="hero-building-column" style={{ height: '140%' }}></div>
            <div className="hero-building-column" style={{ height: '100%' }}></div>
            <div className="hero-building-column" style={{ height: '80%' }}></div>
            <div className="hero-building-column" style={{ height: '120%' }}></div>
            <div className="hero-building-column" style={{ height: '60%' }}></div>
          </div>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
              Жалал-Абадский колледж ЖАГУ им. Б. Осмонова
            </div>
            <h1 className="hero-title">
              Добро пожаловать в<br />
              <span>ЖАК</span>
            </h1>
            <p className="hero-description">
              Современный колледж с международными стандартами образования в городе Жалал-Абад.
              Мы готовим профессионалов будущего с использованием инновационных технологий обучения.
            </p>
            <div className="hero-actions">
              <Link to="/programs" className="btn btn-primary btn-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                </svg>
                Программы обучения
              </Link>
              <Link to="/admission" className="btn btn-outline btn-lg">
                Подать заявку
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-value">{stats.students}+</div>
                <div className="hero-stat-label">Студентов</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">{stats.programs}</div>
                <div className="hero-stat-label">Программ</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">{stats.employment}%</div>
                <div className="hero-stat-label">Трудоустройство</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section" ref={statsRef}>
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">{stats.students}+</div>
              <div className="stat-label">Студентов обучаются</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.teachers}+</div>
              <div className="stat-label">Преподавателей</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.programs}</div>
              <div className="stat-label">Образовательных программ</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.employment}%</div>
              <div className="stat-label">Трудоустройство выпускников</div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Образование</span>
            <h2 className="section-title">Наши программы</h2>
            <p className="section-subtitle">
              Выберите направление, которое соответствует вашим целям и интересам
            </p>
          </div>
          <div className="programs-grid">
            {featuredPrograms.map((program) => (
              <Link to={`/programs/${program.id}`} key={program.id} className="card program-card">
                <div className="card-image">
                  <img src={program.image} alt={program.title} loading="lazy" />
                  <span className="card-badge">{program.category}</span>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{program.title}</h3>
                  <p className="card-text">{truncate(program.description, 120)}</p>
                  <div className="card-meta">
                    <span className="card-meta-item">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <polyline points="12 6 12 12 16 14"/>
                      </svg>
                      {program.duration}
                    </span>
                    <span className="card-meta-item">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                      </svg>
                      {program.studentsCount} студентов
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/programs" className="btn btn-secondary btn-lg">Все программы</Link>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Новости</span>
            <h2 className="section-title">Последние события</h2>
            <p className="section-subtitle">Будьте в курсе всех новостей колледжа</p>
          </div>
          <div className="news-grid">
            {featuredNews.map((newsItem) => (
              <Link to={`/news/${newsItem.id}`} key={newsItem.id} className="card news-card">
                <div className="card-image">
                  <img src={newsItem.image} alt={newsItem.title} loading="lazy" />
                  <span className="card-badge">{newsItem.category}</span>
                </div>
                <div className="card-content">
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    {formatDate(newsItem.date)}
                  </div>
                  <h3 className="card-title">{newsItem.title}</h3>
                  <p className="card-text">{truncate(newsItem.excerpt, 100)}</p>
                  <span className="btn btn-ghost btn-sm">Читать далее →</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/news" className="btn btn-outline btn-lg">Все новости</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{
        background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: '-30%',
          right: '-5%',
          width: '600px',
          height: '600px',
          background: 'var(--accent)',
          borderRadius: '50%',
          opacity: 0.08,
          filter: 'blur(120px)'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-10%',
          width: '400px',
          height: '400px',
          background: 'var(--accent)',
          borderRadius: '50%',
          opacity: 0.05,
          filter: 'blur(80px)'
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="text-center" style={{ maxWidth: '700px', margin: '0 auto' }}>
            <h2 style={{ 
              color: 'var(--text-on-primary)',
              fontFamily: 'var(--font-display)',
              fontSize: '2.5rem',
              fontWeight: 800,
              marginBottom: '1rem'
            }}>
              Начните свой путь к успеху
            </h2>
            <p style={{ 
              color: 'rgba(255,255,255,0.75)', 
              marginBottom: '2.5rem',
              fontSize: '1.25rem',
              lineHeight: 1.7
            }}>
              Станьте частью команды ЖАК — получите качественное образование, 
              практические навыки и уверенное будущее
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/admission" className="btn btn-primary btn-lg">Подать заявку</Link>
              <Link to="/contact" className="btn btn-outline btn-lg" style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'var(--text-on-primary)' }}>
                Связаться с нами
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
