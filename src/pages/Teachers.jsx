import { useState, useEffect } from 'react';
import { getFromStorage, STORAGE_KEYS, initializeStorage } from '../utils/storage';
import { teachers as defaultTeachers, departments } from '../data/teachers';
import { news as defaultNews } from '../data/news';
import { programs as defaultPrograms } from '../data/programs';
import Modal from '../components/Modal';

const Teachers = () => {
  const [activeDepartment, setActiveDepartment] = useState('Все');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    // Инициализация localStorage при первом запуске
    initializeStorage(defaultNews, defaultPrograms, defaultTeachers, {});
    
    // Загрузка данных из localStorage
    setTeachers(getFromStorage(STORAGE_KEYS.TEACHERS, defaultTeachers));
  }, []);

  const filteredTeachers = teachers.filter(teacher => {
    const matchDepartment = activeDepartment === 'Все' || teacher.department === activeDepartment;
    const matchSearch = !searchQuery || 
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    return matchDepartment && matchSearch;
  });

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
              Наши <span>преподаватели</span>
            </h1>
            <p className="hero-description" style={{ opacity: 1 }}>
              Опытные профессионалы, преданные своему делу
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ maxWidth: '400px', margin: '0 auto 3rem' }}>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Поиск преподавателя..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '3rem' }}
              />
              <svg
                style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
                width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
          </div>

          <div className="filter-tabs">
            {departments.map(dep => (
              <button
                key={dep}
                className={`filter-tab ${activeDepartment === dep ? 'active' : ''}`}
                onClick={() => setActiveDepartment(dep)}
              >
                {dep}
              </button>
            ))}
          </div>

          <div className="teachers-grid">
            {filteredTeachers.map(teacher => (
              <div
                key={teacher.id}
                className="teacher-card"
                onClick={() => setSelectedTeacher(teacher)}
              >
                <div className="teacher-avatar">
                  <img src={teacher.image} alt={teacher.name} loading="lazy" />
                </div>
                <h3 className="teacher-name">{teacher.name}</h3>
                <p className="teacher-position">{teacher.position}</p>
                <p className="teacher-department">{teacher.department}</p>
              </div>
            ))}
          </div>

          {filteredTeachers.length === 0 && (
            <div className="text-center" style={{ padding: '3rem', color: 'var(--text-secondary)' }}>
              <p>Преподаватели не найдены</p>
            </div>
          )}
        </div>
      </section>

      <Modal
        isOpen={!!selectedTeacher}
        onClose={() => setSelectedTeacher(null)}
        title="Преподаватель"
      >
        {selectedTeacher && (
          <>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <img
                src={selectedTeacher.image || '/images/placeholder.svg'}
                alt={selectedTeacher.name}
                style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', margin: '0 auto 1rem', border: '4px solid var(--accent)' }}
              />
              <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>{selectedTeacher.name}</h3>
              <p style={{ color: 'var(--accent)' }}>{selectedTeacher.position}</p>
            </div>
            {(selectedTeacher.education || selectedTeacher.experience) && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                {selectedTeacher.education && (
                  <div style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Образование</div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{selectedTeacher.education}</div>
                  </div>
                )}
                {selectedTeacher.experience && (
                  <div style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Опыт работы</div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{selectedTeacher.experience} лет</div>
                  </div>
                )}
              </div>
            )}
            {selectedTeacher.specialization && (
              <div style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Специализация</div>
                <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{selectedTeacher.specialization}</div>
              </div>
            )}
            {selectedTeacher.bio && <p style={{ color: 'var(--text-body)', marginBottom: '1.5rem' }}>{selectedTeacher.bio}</p>}
            {(selectedTeacher.email || selectedTeacher.phone) && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {selectedTeacher.email && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    <span style={{ fontSize: '0.875rem' }}>{selectedTeacher.email}</span>
                  </div>
                )}
                {selectedTeacher.phone && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                    <span style={{ fontSize: '0.875rem' }}>{selectedTeacher.phone}</span>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </Modal>
    </>
  );
};

export default Teachers;
