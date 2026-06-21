import { useState, useEffect, useRef } from 'react';
import { useToast } from '../components/Toast';
import { getFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/storage';

const compressImage = (file, maxSize = 300) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let w = img.width;
      let h = img.height;
      if (w > maxSize || h > maxSize) {
        const ratio = Math.min(maxSize / w, maxSize / h);
        w = Math.round(w * ratio);
        h = Math.round(h * ratio);
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
};

const skills = [
  {
    category: 'Frontend-разработка',
    icon: 'code',
    items: [
      { name: 'React', level: 90 },
      { name: 'JavaScript (ES6+)', level: 85 },
      { name: 'HTML5 / CSS3', level: 90 },
      { name: 'Vite', level: 80 },
      { name: 'React Router', level: 85 },
    ],
  },
  {
    category: 'UI / UX Дизайн',
    icon: 'palette',
    items: [
      { name: 'Figma', level: 80 },
      { name: 'Адаптивная вёрстка', level: 90 },
      { name: 'Дизайн-системы', level: 75 },
      { name: 'Анимации (CSS/JS)', level: 70 },
    ],
  },
  {
    category: 'Backend & Инструменты',
    icon: 'settings',
    items: [
      { name: 'REST API / Интеграции', level: 75 },
      { name: 'Git / GitHub', level: 85 },
      { name: 'Node.js', level: 70 },
      { name: 'VSCode / WebStorm', level: 90 },
    ],
  },
  {
    category: 'Языки',
    icon: 'globe',
    items: [
      { name: 'Русский — носитель', level: 100 },
      { name: 'Кыргызский — носитель', level: 100 },
      { name: 'Английский — Intermediate', level: 65 },
    ],
  },
];

const services = [
  {
    title: 'Веб-разработка',
    desc: 'Создание современных SPA-приложений на React, адаптивная вёрстка, интеграция с API.',
  },
  {
    title: 'UI/UX Прототипирование',
    desc: 'Дизайн интерфейсов в Figma, построение пользовательских сценариев, создание дизайн-систем.',
  },
  {
    title: 'Администрирование',
    desc: 'Настройка и поддержка веб-проектов, работа с Git, деплой на хостинг.',
  },
  {
    title: 'Консультирование',
    desc: 'Помощь в выборе технологий, ревью кода, обучение основам веб-разработки.',
  },
];

const projects = [
  {
    title: 'Digital College Platform v3.0',
    desc: 'Комплексная платформа для колледжа: управление программами, преподавателями, новостями, галереей и админ-панелью.',
    tech: 'React, Vite, React Router, Leaflet',
  },
  {
    title: 'JAGU College — Предыдущие версии',
    desc: 'Рефакторинг и расширение функционала существующего портала колледжа.',
    tech: 'React, JavaScript, CSS Modules',
  },
];

const Author = () => {
  const { showToast } = useToast();
  const [photo, setPhoto] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const saved = getFromStorage(STORAGE_KEYS.AUTHOR_PHOTO, null);
    if (saved) setPhoto(saved);
  }, []);

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Выберите файл изображения', 'error');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast('Файл не должен превышать 2MB', 'error');
      return;
    }

    try {
      const dataUrl = await compressImage(file);
      setPhoto(dataUrl);
      saveToStorage(STORAGE_KEYS.AUTHOR_PHOTO, dataUrl);
      showToast('Фото успешно загружено', 'success');
    } catch {
      showToast('Ошибка при загрузке фото', 'error');
    }

    e.target.value = '';
  };

  const handleRemovePhoto = (e) => {
    e.stopPropagation();
    setPhoto(null);
    saveToStorage(STORAGE_KEYS.AUTHOR_PHOTO, null);
    showToast('Фото удалено', 'info');
  };

  return (
    <>
      <section className="hero" style={{ minHeight: '50vh' }}>
        <div className="hero-bg">
          <div className="hero-particles">
            {[...Array(3)].map((_, i) => <div key={i} className="particle" />)}
          </div>
        </div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title" style={{ opacity: 1 }}>
              Об <span>авторе</span>
            </h1>
            <p className="hero-description" style={{ opacity: 1 }}>
              Разработчик Digital College Platform — портфолио для комиссии ЖАГУ им. Б. Осмонова
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 'var(--space-12)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Портфолио</span>
            <h2 className="section-title">Кто я?</h2>
          </div>

          <div style={{
            display: 'flex',
            gap: 'var(--space-12)',
            alignItems: 'center',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}>
            <div
              className="author-avatar-wrapper"
              onClick={() => fileInputRef.current?.click()}
            >
              {photo ? (
                <img src={photo} alt="Фото автора" className="author-avatar-img" />
              ) : (
                <span className="author-avatar-initials">РА</span>
              )}
              <div className="author-avatar-overlay">
                <svg className="author-avatar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
              {photo && (
                <button className="author-avatar-remove" onClick={handleRemovePhoto} title="Удалить фото">×</button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={handleFileSelect}
              />
            </div>
            <div style={{ maxWidth: 600 }}>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                fontWeight: 800,
                color: 'var(--text-heading)',
                marginBottom: 'var(--space-4)',
              }}>
                Ратбеков Алихан
              </h3>
              <p style={{
                fontSize: '1.125rem',
                color: 'var(--text-body)',
                lineHeight: 1.8,
                marginBottom: 'var(--space-4)',
              }}>
                Студент 3 курса Жалал-Абадского колледжа им. Б. Осмонова, специализация — веб-разработка.
                Интересуюсь созданием современных веб-приложений, UI/UX дизайном и цифровыми продуктами для образования.
                так-же активно изучаю новые технологии и практики в области фронтенд-разработки.
              </p>
              <p style={{
                fontSize: '1.125rem',
                color: 'var(--text-body)',
                lineHeight: 1.8,
                marginBottom: 'var(--space-4)',
              }}>
                В рамках данного портфолио я представил свои навыки и проекты, которые демонстрируют мой опыт в разработке
                веб-приложений и создании цифровых решений для образовательной среды.
              </p>
              <p style={{
                fontSize: '1.125rem',
                color: 'var(--text-body)',
                lineHeight: 1.8,
              }}>
                Цель — создавать качественные, удобные и современные цифровые продукты,
                которые решают реальные задачи образования и управления учебным процессом.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Компетенции</span>
            <h2 className="section-title">Навыки</h2>
          </div>
          <div className="skills-grid">
            {skills.map((group) => (
              <div className="skill-card" key={group.category}>
                <div className="skill-card-header">
                  <span className="skill-icon">
                    {group.icon === 'code' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                      </svg>
                    )}
                    {group.icon === 'palette' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="13.5" cy="6.5" r="0.5" fill="currentColor" />
                        <circle cx="17.5" cy="10.5" r="0.5" fill="currentColor" />
                        <circle cx="8.5" cy="7.5" r="0.5" fill="currentColor" />
                        <circle cx="6.5" cy="12.5" r="0.5" fill="currentColor" />
                        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-1 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-5.5-4.5-10-10-10z" />
                      </svg>
                    )}
                    {group.icon === 'settings' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                      </svg>
                    )}
                    {group.icon === 'globe' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    )}
                  </span>
                  <h3 className="skill-category-title">{group.category}</h3>
                </div>
                <div className="skill-items">
                  {group.items.map((skill) => (
                    <div className="skill-item" key={skill.name}>
                      <div className="skill-item-header">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}%</span>
                      </div>
                      <div className="skill-bar-track">
                        <div
                          className="skill-bar-fill"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Услуги</span>
            <h2 className="section-title">Что я предлагаю</h2>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <div className="service-card" key={service.title}>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Работы</span>
            <h2 className="section-title">Проекты</h2>
          </div>
          <div className="services-grid">
            {projects.map((project) => (
              <div className="service-card" key={project.title}>
                <div style={{
                  width: 48,
                  height: 48,
                  background: 'linear-gradient(135deg, var(--accent), var(--accent-light))',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-on-accent)',
                  marginBottom: 'var(--space-4)',
                }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <h3 className="service-card-title">{project.title}</h3>
                <p className="service-card-desc">{project.desc}</p>
                <div style={{
                  marginTop: 'var(--space-4)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'var(--space-2)',
                }}>
                  {project.tech.split(', ').map((t) => (
                    <span key={t} className="tech-badge">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Контакты</span>
            <h2 className="section-title">Для связи с автором</h2>
          </div>
          <div style={{
            maxWidth: 700,
            margin: '0 auto',
            textAlign: 'center',
          }}>
            <p style={{
              fontSize: '1.125rem',
              color: 'var(--text-body)',
              marginBottom: 'var(--space-8)',
              lineHeight: 1.8,
            }}>
              По всем вопросам оценки и обсуждения данной платформы обращайтесь по указанным контактам.
            </p>
            <div className="contact-channels">
              <div className="contact-channel">
                <div className="contact-channel-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <span>+996 (999) 15-04-08</span>
              </div>
              <div className="contact-channel">
                <div className="contact-channel-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <span>splintakk@gmail.com</span>
              </div>
              <div className="contact-channel">
                <div className="contact-channel-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </div>
                <span>github.com/alihan</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Author;
