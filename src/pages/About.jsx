import { useState, useEffect } from 'react';
import { getFromStorage, STORAGE_KEYS } from '../utils/storage';

const defaultAboutInfo = {
  title: 'Жалал-Абадский колледж ЖАГУ',
  subtitle: 'им. Б. Осмонова',
  address: 'г. Жалал-Абад, ул. Розы Азимова, 49',
  phone: '+996 (3722) 2-XX-XX',
  email: 'jaku@jagu.edu.kg'
};

const defaultTimeline = [
  { year: '2000', title: 'Основание колледжа', text: 'Открытие Жалал-Абадского колледжа в структуре ЖАГУ им. Б. Осмонова с первыми образовательными программами.' },
  { year: '2008', title: 'Расширение программ', text: 'Запуск новых направлений: IT, дизайн, туризм. Обновление материально-технической базы.' },
  { year: '2015', title: 'Международное сотрудничество', text: 'Подписание партнерских соглашений с университетами Кыргызстана и зарубежными организациями.' },
  { year: '2020', title: 'Цифровая трансформация', text: 'Внедрение электронных систем обучения, обновление компьютерных классов.' },
  { year: '2026', title: 'Новая эра', text: 'Запуск современной Digital College Platform, продолжение модернизации учебного процесса.' }
];

const About = () => {
  const [aboutInfo, setAboutInfo] = useState(defaultAboutInfo);
  const [programsCount, setProgramsCount] = useState(6);

  useEffect(() => {
    const storedAbout = getFromStorage(STORAGE_KEYS.ABOUT_INFO, defaultAboutInfo);
    setAboutInfo(storedAbout);
    const programs = getFromStorage(STORAGE_KEYS.PROGRAMS, []);
    if (programs.length > 0) {
      setProgramsCount(programs.length);
    }
  }, []);

  return (
    <>
      <section className="hero" style={{ minHeight: '50vh' }}>
        <div className="hero-bg">
          <div className="float-items">
            <div className="float-item float-book" />
            <div className="float-item float-pen" />
            <div className="float-item float-notebook" />
            <div className="float-item float-diploma" />
            <div className="float-item float-pencil" />
          </div>
        </div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title" style={{ opacity: 1 }}>
              О колледже <span>ЖАК</span>
            </h1>
            <p className="hero-description" style={{ opacity: 1 }}>
              {aboutInfo.title} {aboutInfo.subtitle} — качественное образование в Жалал-Абаде
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="certificate-frame">
            <div className="certificate-corner certificate-corner-tl" />
            <div className="certificate-corner certificate-corner-tr" />
            <div className="certificate-corner certificate-corner-bl" />
            <div className="certificate-corner certificate-corner-br" />

            <div className="certificate-ribbon">
              <span>Информационный лист</span>
            </div>

            <div className="certificate-body">
              <div className="certificate-org-name">
                {aboutInfo.title}
                <small>{aboutInfo.subtitle}</small>
              </div>

              <div className="certificate-section-block">
                <div className="certificate-number">01</div>
                <h3 className="certificate-heading">Наша миссия</h3>
                <div className="certificate-divider" />
                <p className="certificate-slogan">
                  "Качественное образование для каждого студента"
                </p>
                <p className="certificate-text">
                  Обеспечение качественного образования, подготовка высококвалифицированных специалистов, 
                  способных применять полученные знания на практике и вносить вклад в развитие региона.
                </p>
                <ul className="certificate-bullets">
                  <li>Практическая подготовка с первого курса</li>
                  <li>Развитие критического мышления и личностного роста</li>
                  <li>Создание благоприятной образовательной среды</li>
                </ul>
              </div>

              <div className="certificate-section-block">
                <div className="certificate-number">02</div>
                <h3 className="certificate-heading">Наше видение</h3>
                <div className="certificate-divider" />
                <p className="certificate-slogan">
                  "Современное образование для будущего региона"
                </p>
                <p className="certificate-text">
                  Стать ведущим учебным заведением в Жалал-Абадской области, 
                  обеспечивающим доступное и качественное среднее профессиональное образование.
                </p>
                <ul className="certificate-bullets">
                  <li>Инновационные технологии обучения</li>
                  <li>Международные стандарты образования</li>
                  <li>Формирование конкурентоспособных специалистов</li>
                </ul>
              </div>

              <div className="certificate-seal">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2z"/>
                </svg>
              </div>

              <div className="certificate-footer">
                <div className="certificate-sign-line" />
                <span className="certificate-sign-text">г. Жалал-Абад, 2026 г.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-stats-section">
        <div className="container">
          <div className="about-stats-grid">
            <div className="about-stat-item">
              <div className="about-stat-value">{programsCount}</div>
              <div className="about-stat-label">образовательных программ</div>
            </div>
            <div className="about-stat-item">
              <div className="about-stat-value">200+</div>
              <div className="about-stat-label">студентов ежегодно</div>
            </div>
            <div className="about-stat-item">
              <div className="about-stat-value">24</div>
              <div className="about-stat-label">преподавателя</div>
            </div>
            <div className="about-stat-item">
              <div className="about-stat-value">2000</div>
              <div className="about-stat-label">год основания</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section timeline-section-primary">
        <div className="container">
          <div className="section-header">
            <span className="section-label">История</span>
            <h2 className="section-title">Наш путь</h2>
          </div>
          <div className="timeline">
            {defaultTimeline.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-content">
                  <div className="timeline-year">{item.year}</div>
                  <h3 className="timeline-title">{item.title}</h3>
                  <p className="timeline-text">{item.text}</p>
                </div>
                <div className="timeline-dot" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Информация</span>
            <h2 className="section-title">О колледже</h2>
          </div>
          <div className="about-info-grid">
            <div className="about-info-card">
              <div className="about-info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h4>Адрес</h4>
              <p>{aboutInfo.address}</p>
            </div>
            <div className="about-info-card">
              <div className="about-info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h4>Email</h4>
              <p>{aboutInfo.email}</p>
              <p>rector@jagu.edu.kg</p>
            </div>
            <div className="about-info-card">
              <div className="about-info-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
              <h4>Часы работы</h4>
              <p>Пн-Пт: 8:00 - 18:00</p>
              <p>Сб: 9:00 - 14:00</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
