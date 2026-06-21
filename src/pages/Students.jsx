const Students = () => {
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
              Студенческая <span>жизнь</span>
            </h1>
            <p className="hero-description" style={{ opacity: 1 }}>
              Яркие моменты, достижения и возможности для развития
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Возможности</span>
            <h2 className="section-title">Жизнь в колледже</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div className="card">
              <div className="card-content" style={{ textAlign: 'center' }}>
                <div style={{
                  width: '80px', height: '80px',
                  background: 'linear-gradient(135deg, var(--accent), var(--accent-light))',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <h3 className="card-title">Студенческое самоуправление</h3>
                <p className="card-text">Активное студенческое сообщество с советом студентов и клубами по интересам.</p>
              </div>
            </div>

            <div className="card">
              <div className="card-content" style={{ textAlign: 'center' }}>
                <div style={{
                  width: '80px', height: '80px',
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polygon points="10 8 16 12 10 16 10 8"/>
                  </svg>
                </div>
                <h3 className="card-title">Спортивные секции</h3>
                <p className="card-text">Футбол, волейбол, баскетбол, настольный теннис и другие виды спорта.</p>
              </div>
            </div>

            <div className="card">
              <div className="card-content" style={{ textAlign: 'center' }}>
                <div style={{
                  width: '80px', height: '80px',
                  background: 'linear-gradient(135deg, var(--success), var(--success))',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                </div>
                <h3 className="card-title">Олимпиады и конкурсы</h3>
                <p className="card-text">Регулярное участие и победы в республиканских и международных конкурсах.</p>
              </div>
            </div>

            <div className="card">
              <div className="card-content" style={{ textAlign: 'center' }}>
                <div style={{
                  width: '80px', height: '80px',
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-light))',
                  borderRadius: 'var(--radius-lg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                  </svg>
                </div>
                <h3 className="card-title">Творческие кружки</h3>
                <p className="card-text">Театральная студия, музыкальная группа, художественная мастерская.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Достижения</span>
            <h2 className="section-title">Наши гордости</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {[
              { value: '50+', label: 'Побед на олимпиадах' },
              { value: '15', label: 'Партнерств с организациями' },
              { value: '92%', label: 'Трудоустройство выпускников' },
              { value: '1000+', label: 'Выпускников за все время' },
            ].map((item, i) => (
              <div key={i} style={{
                background: 'var(--primary)',
                color: 'var(--text-on-primary)',
                textAlign: 'center',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
              }}>
                <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--accent)' }}>{item.value}</div>
                <div style={{ opacity: 0.8 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Students;