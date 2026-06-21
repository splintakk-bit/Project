import { useState } from 'react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // PLACEHOLDER IMAGE - замените на свои изображения
  const PLACEHOLDER = '/images/placeholder.svg';

  const galleryImages = [
    { src: 'https://jagu.edu.kg/storage/images/9-084687000-1697103703.jpg?w=800', title: 'Кампус колледжа' },
    { src: PLACEHOLDER, title: 'Компьютерный класс' },
    { src: PLACEHOLDER, title: 'Учебный процесс' },
    { src: PLACEHOLDER, title: 'Студенческая жизнь' },
    { src: PLACEHOLDER, title: 'Библиотека' },
    { src: PLACEHOLDER, title: 'Мероприятия' },
    { src: PLACEHOLDER, title: 'Спортивный зал' },
    { src: PLACEHOLDER, title: 'Лаборатория' },
    { src: PLACEHOLDER, title: 'Учебные материалы' },
    { src: PLACEHOLDER, title: 'Выпускной' },
    { src: PLACEHOLDER, title: 'Конференция' },
    { src: PLACEHOLDER, title: 'Командная работа' },
  ];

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
              Фото <span>галерея</span>
            </h1>
            <p className="hero-description" style={{ opacity: 1 }}>
              Моменты из жизни Жалал-Абадского колледжа
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="gallery-masonry">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className="gallery-item"
                onClick={() => setSelectedImage(img)}
              >
                <img src={img.src} alt={img.title} loading="lazy" />
                <div className="gallery-item-overlay">
                  <div className="gallery-item-title">{img.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="modal-overlay active"
          style={{ background: 'rgba(0,0,0,0.95)' }}
          onClick={(e) => e.target === e.currentTarget && setSelectedImage(null)}
        >
          <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              style={{ maxWidth: '100%', maxHeight: '85vh', objectFit: 'contain', borderRadius: 'var(--radius-md)' }}
            />
            <p style={{ textAlign: 'center', color: 'var(--text-on-primary)', marginTop: '1rem', fontSize: 'var(--text-lg)' }}>
              {selectedImage.title}
            </p>
            <button
              className="modal-close"
              style={{ position: 'absolute', top: '-50px', right: 0, color: 'var(--text-on-primary)' }}
              onClick={() => setSelectedImage(null)}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
