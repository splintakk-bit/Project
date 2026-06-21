import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFromStorage, STORAGE_KEYS, initializeStorage } from '../utils/storage';
import { news as defaultNews, newsCategories } from '../data/news';
import { programs as defaultPrograms } from '../data/programs';
import { teachers as defaultTeachers } from '../data/teachers';
import { formatDate, truncate } from '../utils/helpers';
import Modal from '../components/Modal';

const News = () => {
  const [activeCategory, setActiveCategory] = useState('Все');
  const [selectedNews, setSelectedNews] = useState(null);
  const [news, setNews] = useState([]);

  useEffect(() => {
    // Инициализация localStorage при первом запуске
    initializeStorage(defaultNews, defaultPrograms, defaultTeachers, {});
    
    // Загрузка данных из localStorage
    setNews(getFromStorage(STORAGE_KEYS.NEWS, defaultNews));
  }, []);

  const filteredNews = activeCategory === 'Все' 
    ? news.sort((a, b) => new Date(b.date) - new Date(a.date))
    : news.filter(n => n.category === activeCategory).sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <>
      <section className="hero" style={{ minHeight: '40vh', paddingBottom: '2rem' }}>
        <div className="hero-bg">
          <div className="hero-particles">
            {[...Array(2)].map((_, i) => <div key={i} className="particle" />)}
          </div>
        </div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title" style={{ opacity: 1 }}>
              Новости и <span>события</span>
            </h1>
            <p className="hero-description" style={{ opacity: 1 }}>
              Все новости Жалал-Абадского колледжа в одном месте
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="filter-tabs">
            {newsCategories.map(cat => (
              <button
                key={cat}
                className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="news-grid">
            {filteredNews.map(item => (
              <div key={item.id} className="card news-card">
                <div className="card-image">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="card-badge">{item.category}</span>
                </div>
                <div className="card-content">
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    {formatDate(item.date)}
                  </div>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-text">{truncate(item.excerpt, 120)}</p>
                  <button className="btn btn-ghost btn-sm" onClick={() => setSelectedNews(item)}>
                    Читать далее →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredNews.length === 0 && (
            <div className="text-center" style={{ padding: '3rem', color: 'var(--text-secondary)' }}>
              <p>Новости не найдены</p>
            </div>
          )}
        </div>
      </section>

      <Modal
        isOpen={!!selectedNews}
        onClose={() => setSelectedNews(null)}
        title={selectedNews?.title || ''}
      >
        {selectedNews && (
          <>
            <img
              src={selectedNews.image}
              alt={selectedNews.title}
              style={{ width: '100%', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}
            />
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              <span>{formatDate(selectedNews.date)}</span>
              <span>•</span>
              <span>{selectedNews.category}</span>
            </div>
            <div style={{ color: 'var(--text-body)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
              {selectedNews.content}
            </div>
          </>
        )}
      </Modal>
    </>
  );
};

export default News;
