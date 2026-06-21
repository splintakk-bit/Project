import { useState } from 'react';
import { useToast } from '../components/Toast';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const customIcon = L.icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const AnimatedMarker = () => {
  return null;
};

const Contact = () => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Пожалуйста, введите имя';
    if (!formData.email.trim()) newErrors.email = 'Пожалуйста, введите email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Введите корректный email';
    if (!formData.message.trim()) newErrors.message = 'Пожалуйста, введите сообщение';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      showToast('Сообщение отправлено!', 'Мы ответим вам в ближайшее время', 'success');
    }, 2000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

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
              Свяжитесь <span>с нами</span>
            </h1>
            <p className="hero-description" style={{ opacity: 1 }}>
              Мы всегда рады ответить на ваши вопросы
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
            {/* Contact Info */}
            <div>
              <h3 className="section-title" style={{ fontSize: 'var(--text-3xl)', marginBottom: '2rem' }}>
                Контактная информация
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '50px', height: '50px', background: 'var(--accent)',
                    borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', flexShrink: 0
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Адрес</h4>
                    <p style={{ color: 'var(--text-body)' }}>г. Жалал-Абад, ул. Розы Азимова, 49</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '50px', height: '50px', background: 'var(--accent)',
                    borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', flexShrink: 0
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Телефон</h4>
                    <p style={{ color: 'var(--text-body)' }}>+996 (3722) 2-XX-XX</p>
                    <p style={{ color: 'var(--text-body)' }}>+(996) 773 18 79 18</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '50px', height: '50px', background: 'var(--accent)',
                    borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', flexShrink: 0
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Email</h4>
                    <p style={{ color: 'var(--text-body)' }}>jaku@jagu.edu.kg</p>
                    <p style={{ color: 'var(--text-body)' }}>rector@jagu.edu.kg</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '50px', height: '50px', background: 'var(--accent)',
                    borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', flexShrink: 0
                  }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Часы работы</h4>
                    <p style={{ color: 'var(--text-body)' }}>Пн-Пт: 8:00 - 18:00</p>
                    <p style={{ color: 'var(--text-body)' }}>Сб: 9:00 - 14:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="card">
                <div className="card-content">
                  <h3 className="card-title">Напишите нам</h3>
                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label className="form-label">Ваше имя *</label>
                      <input
                        type="text"
                        className={`form-input ${errors.name ? 'error' : ''}`}
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Введите ваше имя"
                      />
                      {errors.name && <div className="form-error visible">{errors.name}</div>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email *</label>
                      <input
                        type="email"
                        className={`form-input ${errors.email ? 'error' : ''}`}
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@mail.com"
                      />
                      {errors.email && <div className="form-error visible">{errors.email}</div>}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Тема</label>
                      <input
                        type="text"
                        className="form-input"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Тема сообщения"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Сообщение *</label>
                      <textarea
                        className={`form-textarea ${errors.message ? 'error' : ''}`}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Ваше сообщение..."
                      />
                      {errors.message && <div className="form-error visible">{errors.message}</div>}
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={submitting}>
                      {submitting ? 'Отправка...' : 'Отправить сообщение'}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section - Interactive Leaflet Map */}
          <div style={{ marginTop: '4rem' }}>
            <div style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 25px 80px -20px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255,255,255,0.1)',
              height: '550px',
              background: '#1a1a2e'
            }}>
              {/* Map Container */}
              <MapContainer
                center={[40.9325, 75.9925]}
                zoom={16}
                style={{ height: '100%', width: '100%' }}
                zoomControl={false}
              >
                <TileLayer
                  attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />
                <Marker position={[40.9325, 75.9925]} icon={customIcon}>
                  <Popup>
                    <div style={{ textAlign: 'center', padding: '0.5rem' }}>
                      <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-heading)', fontWeight: 700 }}>
                        ЖАГУ им. Б. Осмонова
                      </h4>
                      <p style={{ margin: 0, color: 'var(--text-body)', fontSize: '0.9rem' }}>
                        ул. Розы Азимова, 49<br/>
                        г. Жалал-Абад
                      </p>
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>

              {/* Map Overlay - Gradient Vignette */}
              <div style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background: 'radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.4) 100%)',
                zIndex: 1
              }} />

              {/* Floating Info Card */}
              <div style={{
                position: 'absolute',
                bottom: '28px',
                left: '28px',
                background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98))',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '1.5rem 2rem',
                boxShadow: '0 25px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
                zIndex: 2,
                maxWidth: '320px',
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.75rem',
                  marginBottom: '0.75rem'
                }}>
                  <div style={{
                    width: '12px',
                    height: '12px',
                    background: '#22c55e',
                    borderRadius: '50%',
                    boxShadow: '0 0 0 4px rgba(34, 197, 94, 0.25), 0 0 20px rgba(34, 197, 94, 0.5)',
                    animation: 'pulse 2s ease-in-out infinite'
                  }} />
                  <span style={{ 
                    fontSize: '0.7rem', 
                    fontWeight: 700, 
                    color: 'var(--text-muted)', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.1em' 
                  }}>
                    Жалал-Абадский гуманитарный университет
                  </span>
                </div>
                <h4 style={{ 
                  fontSize: '1.25rem', 
                  fontWeight: 800, 
                  color: 'var(--text-on-primary)', 
                  marginBottom: '0.4rem',
                  fontFamily: 'system-ui, sans-serif',
                  letterSpacing: '-0.02em'
                }}>
                  ул. Розы Азимова, 49
                </h4>
                <p style={{ 
                  fontSize: '0.9rem', 
                  color: 'var(--text-muted)', 
                  margin: 0, 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem' 
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  Жалал-Абад, Кыргызстан
                </p>
                <div style={{ 
                  marginTop: '1rem', 
                  paddingTop: '1rem', 
                  borderTop: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  gap: '0.75rem'
                }}>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=40.9325,75.9925"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                      borderRadius: '10px',
                      padding: '0.6rem 1rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: 'var(--text-on-primary)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                      boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)'
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                      <polyline points="15 3 21 3 21 9"/>
                      <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    Google Maps
                  </a>
                  <a 
                    href="https://www.openstreetmap.org/?mlat=40.9325&mlon=75.9925#map=17/40.9325/75.9925"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: 'rgba(255,255,255,0.1)',
                      borderRadius: '10px',
                      padding: '0.6rem 1rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: 'var(--text-on-primary)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                      border: '1px solid rgba(255,255,255,0.1)'
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="3 11 22 2 13 21 11 13 3 11"/>
                    </svg>
                    OpenStreetMap
                  </a>
                </div>
              </div>

              {/* Coordinates Badge */}
              <div style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                background: 'rgba(15, 23, 42, 0.8)',
                backdropFilter: 'blur(12px)',
                borderRadius: '12px',
                padding: '0.75rem 1.25rem',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  background: '#3b82f6',
                  borderRadius: '50%',
                  boxShadow: '0 0 10px rgba(59, 130, 246, 0.6)'
                }} />
                <span style={{ 
                  color: 'var(--text-muted)', 
                  fontSize: '0.85rem', 
                  fontWeight: 500, 
                  fontFamily: "'SF Mono', 'Monaco', monospace",
                  letterSpacing: '0.05em'
                }}>
                  40.9325°N &nbsp; 75.9925°E
                </span>
              </div>

              {/* Map Controls Hint */}
              <div style={{
                position: 'absolute',
                top: '24px',
                left: '24px',
                background: 'rgba(15, 23, 42, 0.7)',
                backdropFilter: 'blur(10px)',
                borderRadius: '10px',
                padding: '0.6rem 1rem',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--text-muted)',
                fontSize: '0.75rem'
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 8v8M8 12h8"/>
                </svg>
                <span>Прокрутка для масштабирования</span>
              </div>
            </div>

            {/* Map Footer */}
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              marginTop: '1.5rem',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-body)' }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 20px rgba(59, 130, 246, 0.3)'
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <p style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0, color: 'var(--text-heading)' }}>Жалал-Абадский колледж ЖАГУ</p>
                  <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-body)' }}>им. Б. Осмонова</p>
                </div>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--text-body)',
                fontSize: '0.85rem'
              }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'rgba(34, 197, 94, 0.1)',
                  color: 'var(--success)',
                  padding: '0.4rem 0.8rem',
                  borderRadius: '8px',
                  fontWeight: 600
                }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  Карта загружена
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
