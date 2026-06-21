import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getFromStorage, STORAGE_KEYS, initializeStorage } from '../utils/storage';
import { programs as defaultPrograms, categories } from '../data/programs';
import { news as defaultNews } from '../data/news';
import { teachers as defaultTeachers } from '../data/teachers';
import { truncate } from '../utils/helpers';
import Modal from '../components/Modal';

const Programs = () => {
  const [activeCategory, setActiveCategory] = useState('Все');
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    // Инициализация localStorage при первом запуске
    initializeStorage(defaultNews, defaultPrograms, defaultTeachers, {});
    
    // Загрузка данных из localStorage
    setPrograms(getFromStorage(STORAGE_KEYS.PROGRAMS, defaultPrograms));
  }, []);

  const filteredPrograms = activeCategory === 'Все' 
    ? programs 
    : programs.filter(p => p.category === activeCategory);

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
              Образовательные <span>программы</span>
            </h1>
            <p className="hero-description" style={{ opacity: 1 }}>
              Выберите направление для вашего успешного будущего
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="filter-tabs">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="programs-grid">
            {filteredPrograms.map(program => (
              <div
                key={program.id}
                className="card program-card"
                onClick={() => setSelectedProgram(program)}
                style={{ cursor: 'pointer' }}
              >
                <div className="card-image">
                  <img src={program.image} alt={program.title} loading="lazy" />
                  <span className="card-badge">{program.category}</span>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{program.title}</h3>
                  <p className="card-text">{truncate(program.description, 100)}</p>
                  <div className="card-meta">
                    <span className="card-meta-item">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                      </svg>
                      {program.duration}
                    </span>
                    <span className="card-meta-item">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
                      </svg>
                      {program.studentsCount}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredPrograms.length === 0 && (
            <div className="text-center" style={{ padding: '3rem', color: 'var(--text-secondary)' }}>
              <p>Программы не найдены</p>
            </div>
          )}
        </div>
      </section>

      <Modal
        isOpen={!!selectedProgram}
        onClose={() => setSelectedProgram(null)}
        title={selectedProgram?.title || ''}
        footer={
          <Link to="/admission" className="btn btn-primary" onClick={() => setSelectedProgram(null)}>
            Подать заявку
          </Link>
        }
      >
        {selectedProgram && (
          <>
            <img
              src={selectedProgram.image}
              alt={selectedProgram.title}
              style={{ width: '100%', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}
            />
            <span className="card-badge" style={{ position: 'static', display: 'inline-block', marginBottom: '1rem' }}>
              {selectedProgram.category}
            </span>
            <p style={{ color: 'var(--text-body)', marginBottom: '1.5rem' }}>{selectedProgram.description}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Длительность</div>
                <div style={{ fontWeight: 700 }}>{selectedProgram.duration}</div>
              </div>
              <div style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Студентов</div>
                <div style={{ fontWeight: 700 }}>{selectedProgram.studentsCount}</div>
              </div>
            </div>
            <h4 style={{ fontWeight: 700, marginBottom: '0.75rem' }}>Основные предметы:</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
              {selectedProgram.subjects.map(s => (
                <span key={s} style={{ padding: '0.5rem 1rem', background: 'var(--gray-100)', borderRadius: 'var(--radius-full)', fontSize: '0.875rem' }}>
                  {s}
                </span>
              ))}
            </div>
            <h4 style={{ fontWeight: 700, marginBottom: '0.75rem' }}>Карьерные возможности:</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {selectedProgram.career.map(c => (
                <span key={c} style={{ padding: '0.5rem 1rem', background: 'var(--gray-100)', color: 'var(--accent)', borderRadius: 'var(--radius-full)', fontSize: '0.875rem' }}>
                  {c}
                </span>
              ))}
            </div>
          </>
        )}
      </Modal>
    </>
  );
};

export default Programs;
