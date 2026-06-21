import { useState, useEffect } from 'react';
import { useToast } from '../components/Toast';
import { getFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/storage';

const Admission = () => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', program: '', message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const deadline = new Date();
    deadline.setMonth(deadline.getMonth() + 3);

    const updateCountdown = () => {
      const now = new Date();
      const diff = deadline - now;
      if (diff <= 0) return;

      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Пожалуйста, введите ФИО';
    if (!formData.email.trim()) newErrors.email = 'Пожалуйста, введите email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Введите корректный email';
    if (!formData.phone.trim()) newErrors.phone = 'Пожалуйста, введите телефон';
    if (!formData.program) newErrors.program = 'Выберите программу';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const programLabels = {
    it: 'Информационные технологии',
    economics: 'Бухгалтерский учет и аудит',
    law: 'Право и социальное обеспечение',
    design: 'Дизайн',
    translation: 'Переводческое дело',
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    const submission = {
      id: Date.now(),
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      program: programLabels[formData.program] || formData.program,
      message: formData.message.trim(),
      date: new Date().toISOString(),
      status: 'new',
    };

    try {
      const submissions = getFromStorage(STORAGE_KEYS.SUBMISSIONS, []);
      submissions.unshift(submission);
      saveToStorage(STORAGE_KEYS.SUBMISSIONS, submissions);
      showToast('Заявка отправлена!', 'Ожидайте обработки', 'success');
      setFormData({ fullName: '', email: '', phone: '', program: '', message: '' });
    } catch {
      showToast('Ошибка при отправке', 'Попробуйте позже', 'error');
    }

    setSubmitting(false);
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
              Поступление <span>в Колледж</span>
            </h1>
            <p className="hero-description" style={{ opacity: 1 }}>
              Начните свой путь к успешной карьере уже сегодня
            </p>
          </div>
        </div>
      </section>

      {/* Countdown */}
      <section className="section" style={{ background: 'var(--gray-50)', paddingTop: '3rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="section-label">Дедлайн</span>
            <h2 className="section-title">До окончания приема документов</h2>
          </div>
          <div className="countdown">
            <div className="countdown-item">
              <div className="countdown-value">{String(countdown.days).padStart(2, '0')}</div>
              <div className="countdown-label">Дней</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-value">{String(countdown.hours).padStart(2, '0')}</div>
              <div className="countdown-label">Часов</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-value">{String(countdown.minutes).padStart(2, '0')}</div>
              <div className="countdown-label">Минут</div>
            </div>
            <div className="countdown-item">
              <div className="countdown-value">{String(countdown.seconds).padStart(2, '0')}</div>
              <div className="countdown-label">Секунд</div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Процесс</span>
            <h2 className="section-title">Как поступить</h2>
          </div>

          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3 className="step-title">Подача заявки</h3>
              <p className="step-description">Заполните онлайн-форму или обратитесь в приемную комиссию</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3 className="step-title">Документы</h3>
              <p className="step-description">Предоставьте аттестат, удостоверение и фотографии</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3 className="step-title">Зачисление</h3>
              <p className="step-description">Получите уведомление о зачислении</p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="card">
              <div className="card-content">
                <h3 className="card-title" style={{ textAlign: 'center' }}>Онлайн заявка</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">ФИО *</label>
                    <input
                      type="text"
                      className={`form-input ${errors.fullName ? 'error' : ''}`}
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Введите ваше полное имя"
                    />
                    {errors.fullName && <div className="form-error visible">{errors.fullName}</div>}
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
                    <label className="form-label">Телефон *</label>
                    <input
                      type="tel"
                      className={`form-input ${errors.phone ? 'error' : ''}`}
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+996 XXX XXX XXX"
                    />
                    {errors.phone && <div className="form-error visible">{errors.phone}</div>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Выберите программу *</label>
                    <select
                      className={`form-select ${errors.program ? 'error' : ''}`}
                      name="program"
                      value={formData.program}
                      onChange={handleChange}
                    >
                      <option value="">-- Выберите программу --</option>
                      <option value="it">Информационные технологии</option>
                      <option value="economics">Бухгалтерский учет и аудит</option>
                      <option value="law">Право и социальное обеспечение</option>
                      <option value="design">Дизайн</option>
                      <option value="translation">Переводческое дело</option>
                    </select>
                    {errors.program && <div className="form-error visible">{errors.program}</div>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Сообщение</label>
                    <textarea
                      className="form-textarea"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Дополнительная информация..."
                    />
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={submitting}>
                    {submitting ? 'Отправка...' : 'Отправить заявку'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Admission;
