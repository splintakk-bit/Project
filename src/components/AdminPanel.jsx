import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFromStorage, saveToStorage, STORAGE_KEYS, logoutAdmin } from '../utils/storage';
import { news as defaultNews } from '../data/news';
import { programs as defaultPrograms } from '../data/programs';
import { teachers as defaultTeachers } from '../data/teachers';
import { newsCategories } from '../data/news';
import { categories as programCategories } from '../data/programs';
import { departments } from '../data/teachers';
import AdminLogin from './AdminLogin';
import './AdminPanel.css';
import { useToast } from './Toast';

const defaultAboutInfo = {
  title: 'Жалал-Абадский колледж ЖАГУ',
  subtitle: 'им. Б. Осмонова',
  mission: 'Обеспечение качественного образования, подготовка высококвалифицированных специалистов, способных применять полученные знания на практике и вносить вклад в развитие региона.',
  vision: 'Стать ведущим учебным заведением в Жалал-Абадской области, обеспечивающим доступное и качественное среднее профессиональное образование.',
  address: 'г. Жалал-Абад, ул. Розы Азимова, 49',
  phone: '+996 (3722) 2-XX-XX',
  email: 'jaku@jagu.edu.kg',
  history: [
    { year: '2000', event: 'Основание Жалал-Абадского колледжа ЖАГУ' },
    { year: '2005', event: 'Открытие новых образовательных программ' },
    { year: '2010', event: 'Модернизация материально-технической базы' },
    { year: '2015', event: 'Расширение партнерских отношений с работодателями' },
    { year: '2020', event: 'Внедрение современных образовательных технологий' },
    { year: '2026', event: 'Запуск админ-панели для управления контентом' }
  ]
};

const AdminPanel = () => {
  const navigate = useNavigate();
  const showToast = useToast();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('news');
  const [news, setNews] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [aboutInfo, setAboutInfo] = useState({});
  const [editingItem, setEditingItem] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({});
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const auth = getFromStorage(STORAGE_KEYS.ADMIN_AUTH, null);
    if (auth && auth.isAuthenticated) {
      setIsAuthenticated(true);
    }
    loadData();
  }, []);

  const loadData = () => {
    setNews(getFromStorage(STORAGE_KEYS.NEWS, defaultNews));
    setPrograms(getFromStorage(STORAGE_KEYS.PROGRAMS, defaultPrograms));
    setTeachers(getFromStorage(STORAGE_KEYS.TEACHERS, defaultTeachers));
    setAboutInfo(getFromStorage(STORAGE_KEYS.ABOUT_INFO, defaultAboutInfo));
    setSubmissions(getFromStorage(STORAGE_KEYS.SUBMISSIONS, []));
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    showToast('Добро пожаловать в админ-панель!', 'success');
  };

  const handleLogout = () => {
    logoutAdmin();
    setIsAuthenticated(false);
    showToast('Вы вышли из админ-панели', 'info');
    navigate('/');
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  // ===== NEWS CRUD =====
  const handleNewsDelete = (id) => {
    if (confirm('Вы уверены, что хотите удалить эту новость?')) {
      const updatedNews = news.filter(n => n.id !== id);
      setNews(updatedNews);
      saveToStorage(STORAGE_KEYS.NEWS, updatedNews);
      showToast('Новость удалена', 'success');
    }
  };

  const handleNewsEdit = (item) => {
    setEditingItem(item);
    setFormData({ ...item });
    setShowForm(true);
  };

  const handleNewsNew = () => {
    setEditingItem(null);
    setFormData({
      id: Date.now(),
      title: '',
      excerpt: '',
      content: '',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c476?w=800&h=500&fit=crop',
      date: new Date().toISOString().split('T')[0],
      category: 'События',
      author: 'Администрация',
      featured: false
    });
    setShowForm(true);
  };

  const handleNewsSave = () => {
    if (!formData.title || !formData.excerpt || !formData.content) {
      showToast('Заполните все обязательные поля', 'error');
      return;
    }

    let updatedNews;
    if (editingItem) {
      updatedNews = news.map(n => n.id === editingItem.id ? { ...n, ...formData } : n);
    } else {
      updatedNews = [...news, formData];
    }
    setNews(updatedNews);
    saveToStorage(STORAGE_KEYS.NEWS, updatedNews);
    setShowForm(false);
    setEditingItem(null);
    setFormData({});
    showToast(editingItem ? 'Новость обновлена' : 'Новость создана', 'success');
  };

  // ===== PROGRAMS CRUD =====
  const handleProgramDelete = (id) => {
    if (confirm('Вы уверены, что хотите удалить эту программу?')) {
      const updatedPrograms = programs.filter(p => p.id !== id);
      setPrograms(updatedPrograms);
      saveToStorage(STORAGE_KEYS.PROGRAMS, updatedPrograms);
      showToast('Программа удалена', 'success');
    }
  };

  const handleProgramEdit = (item) => {
    setEditingItem(item);
    setFormData({ ...item });
    setShowForm(true);
  };

  const handleProgramNew = () => {
    setEditingItem(null);
    setFormData({
      id: Date.now(),
      title: '',
      category: 'IT',
      duration: '',
      degree: 'Среднее профессиональное образование',
      description: '',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
      subjects: [],
      career: [],
      studentsCount: 0,
      featured: false,
      code: ''
    });
    setShowForm(true);
  };

  const handleProgramSave = () => {
    if (!formData.title || !formData.description) {
      showToast('Заполните все обязательные поля', 'error');
      return;
    }

    let updatedPrograms;
    if (editingItem) {
      updatedPrograms = programs.map(p => p.id === editingItem.id ? { ...p, ...formData } : p);
    } else {
      updatedPrograms = [...programs, formData];
    }
    setPrograms(updatedPrograms);
    saveToStorage(STORAGE_KEYS.PROGRAMS, updatedPrograms);
    setShowForm(false);
    setEditingItem(null);
    setFormData({});
    showToast(editingItem ? 'Программа обновлена' : 'Программа создана', 'success');
  };

  // ===== TEACHERS CRUD =====
  const handleTeacherDelete = (id) => {
    if (confirm('Вы уверены, что хотите удалить этого преподавателя?')) {
      const updatedTeachers = teachers.filter(t => t.id !== id);
      setTeachers(updatedTeachers);
      saveToStorage(STORAGE_KEYS.TEACHERS, updatedTeachers);
      showToast('Преподаватель удален', 'success');
    }
  };

  const handleTeacherEdit = (item) => {
    setEditingItem(item);
    setFormData({ ...item });
    setShowForm(true);
  };

  const handleTeacherNew = () => {
    setEditingItem(null);
    setFormData({
      id: Date.now(),
      name: '',
      position: '',
      department: 'Информационные технологии',
      specialization: '',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop',
      experience: 0,
      email: '',
      phone: '',
      bio: ''
    });
    setShowForm(true);
  };

  const handleTeacherSave = () => {
    if (!formData.name || !formData.position) {
      showToast('Заполните ФИО и Должность', 'error');
      return;
    }

    let updatedTeachers;
    if (editingItem) {
      updatedTeachers = teachers.map(t => t.id === editingItem.id ? { ...t, ...formData } : t);
    } else {
      updatedTeachers = [...teachers, formData];
    }
    setTeachers(updatedTeachers);
    saveToStorage(STORAGE_KEYS.TEACHERS, updatedTeachers);
    setShowForm(false);
    setEditingItem(null);
    setFormData({});
    showToast(editingItem ? 'Преподаватель обновлен' : 'Преподаватель добавлен', 'success');
  };

  // ===== ABOUT INFO =====
  const handleAboutSave = () => {
    saveToStorage(STORAGE_KEYS.ABOUT_INFO, aboutInfo);
    showToast('Информация о колледже сохранена', 'success');
  };

  const handleSubmissionProcess = (id) => {
    const updated = submissions.map(s =>
      s.id === id ? { ...s, status: 'processed' } : s
    );
    setSubmissions(updated);
    saveToStorage(STORAGE_KEYS.SUBMISSIONS, updated);
    showToast('Заявка отмечена как обработанная', 'success');
  };

  const handleSubmissionDelete = (id) => {
    if (!confirm('Удалить заявку?')) return;
    const updated = submissions.filter(s => s.id !== id);
    setSubmissions(updated);
    saveToStorage(STORAGE_KEYS.SUBMISSIONS, updated);
    showToast('Заявка удалена', 'success');
  };

  // ===== RENDER =====
  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <h1>Админ-панель</h1>
          <button className="btn btn-ghost" onClick={handleLogout}>
            Выйти
          </button>
        </div>

        <div className="admin-tabs">
          <button className={`admin-tab ${activeTab === 'news' ? 'active' : ''}`} onClick={() => { setActiveTab('news'); setShowForm(false); }}>
            Новости
          </button>
          <button className={`admin-tab ${activeTab === 'programs' ? 'active' : ''}`} onClick={() => { setActiveTab('programs'); setShowForm(false); }}>
            Программы
          </button>
          <button className={`admin-tab ${activeTab === 'teachers' ? 'active' : ''}`} onClick={() => { setActiveTab('teachers'); setShowForm(false); }}>
            Преподаватели
          </button>
          <button className={`admin-tab ${activeTab === 'about' ? 'active' : ''}`} onClick={() => { setActiveTab('about'); setShowForm(false); }}>
            О колледже
          </button>
          <button className={`admin-tab ${activeTab === 'submissions' ? 'active' : ''}`} onClick={() => { setActiveTab('submissions'); setShowForm(false); }}>
            Заявки
            {submissions.filter(s => s.status === 'new').length > 0 && (
              <span className="admin-badge-count">{submissions.filter(s => s.status === 'new').length}</span>
            )}
          </button>
        </div>

        {/* NEWS TAB */}
        {activeTab === 'news' && !showForm && (
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>Управление новостями</h2>
              <button className="btn btn-primary" onClick={handleNewsNew}>
                + Добавить новость
              </button>
            </div>
            <div className="admin-item-list">
              {news.sort((a, b) => new Date(b.date) - new Date(a.date)).map(item => (
                <div key={item.id} className="admin-item">
                  <div className="admin-item-content">
                    <h3>{item.title}</h3>
                    <p>{item.excerpt}</p>
                    <div>
                      <span className="admin-badge">{item.category}</span>
                      {item.featured && <span className="admin-badge featured">Рекомендуемое</span>}
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.date}</span>
                    </div>
                  </div>
                  <div className="admin-item-actions">
                    <button className="btn btn-ghost btn-sm" onClick={() => handleNewsEdit(item)}>
                      Изменить
                    </button>
                    <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => handleNewsDelete(item.id)}>
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NEWS FORM */}
        {activeTab === 'news' && showForm && (
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>{editingItem ? 'Редактировать новость' : 'Создать новость'}</h2>
              <button className="btn btn-ghost" onClick={() => { setShowForm(false); setEditingItem(null); }}>
                ← Назад к списку
              </button>
            </div>
            <div className="admin-form">
              <div className="form-group">
                <label>Заголовок *</label>
                <input type="text" value={formData.title || ''} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="Введите заголовок" />
              </div>
              <div className="form-group">
                <label>Краткое описание *</label>
                <textarea value={formData.excerpt || ''} onChange={e => setFormData({ ...formData, excerpt: e.target.value })} placeholder="Краткое описание (2-3 строки)" rows="3" />
              </div>
              <div className="form-group">
                <label>Полный текст *</label>
                <textarea value={formData.content || ''} onChange={e => setFormData({ ...formData, content: e.target.value })} placeholder="Полный текст новости" rows="8" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Категория</label>
                  <select value={formData.category || ''} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                    {newsCategories.filter(c => c !== 'Все').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Дата</label>
                  <input type="date" value={formData.date || ''} onChange={e => setFormData({ ...formData, date: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>URL изображения</label>
                <input type="text" value={formData.image || ''} onChange={e => setFormData({ ...formData, image: e.target.value })} placeholder="https://..." />
              </div>
              <div className="form-group">
                <label>Автор</label>
                <input type="text" value={formData.author || ''} onChange={e => setFormData({ ...formData, author: e.target.value })} placeholder="Автор новости" />
              </div>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input type="checkbox" checked={formData.featured || false} onChange={e => setFormData({ ...formData, featured: e.target.checked })} />
                  Рекомендуемая новость
                </label>
              </div>
              <div className="admin-form-actions">
                <button className="btn btn-ghost" onClick={() => { setShowForm(false); setEditingItem(null); }}>
                  Отмена
                </button>
                <button className="btn btn-primary" onClick={handleNewsSave}>
                  {editingItem ? 'Сохранить изменения' : 'Создать новость'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PROGRAMS TAB */}
        {activeTab === 'programs' && !showForm && (
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>Управление программами</h2>
              <button className="btn btn-primary" onClick={handleProgramNew}>
                + Добавить программу
              </button>
            </div>
            <div className="admin-item-list">
              {programs.map(item => (
                <div key={item.id} className="admin-item">
                  <div className="admin-item-content">
                    <h3>{item.title}</h3>
                    <p>{item.description.substring(0, 150)}...</p>
                    <div>
                      <span className="admin-badge">{item.category}</span>
                      {item.featured && <span className="admin-badge featured">Рекомендуемое</span>}
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}> | {item.studentsCount} студентов</span>
                    </div>
                  </div>
                  <div className="admin-item-actions">
                    <button className="btn btn-ghost btn-sm" onClick={() => handleProgramEdit(item)}>
                      Изменить
                    </button>
                    <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => handleProgramDelete(item.id)}>
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROGRAMS FORM */}
        {activeTab === 'programs' && showForm && (
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>{editingItem ? 'Редактировать программу' : 'Создать программу'}</h2>
              <button className="btn btn-ghost" onClick={() => { setShowForm(false); setEditingItem(null); }}>
                ← Назад к списку
              </button>
            </div>
            <div className="admin-form">
              <div className="form-group">
                <label>Название программы *</label>
                <input type="text" value={formData.title || ''} onChange={e => setFormData({ ...formData, title: e.target.value })} placeholder="Введите название" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Категория</label>
                  <select value={formData.category || ''} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                    {programCategories.filter(c => c !== 'Все').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Код программы</label>
                  <input type="text" value={formData.code || ''} onChange={e => setFormData({ ...formData, code: e.target.value })} placeholder="Например: 09.02.07" />
                </div>
              </div>
              <div className="form-group">
                <label>Описание *</label>
                <textarea value={formData.description || ''} onChange={e => setFormData({ ...formData, description: e.target.value })} placeholder="Полное описание программы" rows="5" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Продолжительность</label>
                  <input type="text" value={formData.duration || ''} onChange={e => setFormData({ ...formData, duration: e.target.value })} placeholder="Например: 3 года 10 месяцев" />
                </div>
                <div className="form-group">
                  <label>Количество студентов</label>
                  <input type="number" value={formData.studentsCount || 0} onChange={e => setFormData({ ...formData, studentsCount: parseInt(e.target.value) || 0 })} />
                </div>
              </div>
              <div className="form-group">
                <label>URL изображения</label>
                <input type="text" value={formData.image || ''} onChange={e => setFormData({ ...formData, image: e.target.value })} placeholder="https://..." />
              </div>
              <div className="form-group">
                <label>Предметы (через запятую)</label>
                <input type="text" value={(formData.subjects || []).join(', ')} onChange={e => setFormData({ ...formData, subjects: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} placeholder="Программирование, Веб-разработка, ..." />
              </div>
              <div className="form-group">
                <label>Карьера (через запятую)</label>
                <input type="text" value={(formData.career || []).join(', ')} onChange={e => setFormData({ ...formData, career: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} placeholder="Разработчик, Аналитик, ..." />
              </div>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input type="checkbox" checked={formData.featured || false} onChange={e => setFormData({ ...formData, featured: e.target.checked })} />
                  Рекомендуемая программа
                </label>
              </div>
              <div className="admin-form-actions">
                <button className="btn btn-ghost" onClick={() => { setShowForm(false); setEditingItem(null); }}>
                  Отмена
                </button>
                <button className="btn btn-primary" onClick={handleProgramSave}>
                  {editingItem ? 'Сохранить изменения' : 'Создать программу'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TEACHERS TAB */}
        {activeTab === 'teachers' && !showForm && (
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>Управление преподавателями</h2>
              <button className="btn btn-primary" onClick={handleTeacherNew}>
                + Добавить преподавателя
              </button>
            </div>
            <div className="admin-item-list">
              {teachers.map(item => (
                <div key={item.id} className="admin-item">
                  <div className="admin-item-content">
                    <h3>{item.name}</h3>
                    <p><strong>{item.position}</strong> - {item.department}</p>
                    <p>{item.specialization} {item.experience ? `| Опыт: ${item.experience} лет` : ''}</p>
                  </div>
                  <div className="admin-item-actions">
                    <button className="btn btn-ghost btn-sm" onClick={() => handleTeacherEdit(item)}>
                      Изменить
                    </button>
                    <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => handleTeacherDelete(item.id)}>
                      Удалить
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TEACHERS FORM */}
        {activeTab === 'teachers' && showForm && (
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>{editingItem ? 'Редактировать преподавателя' : 'Добавить преподавателя'}</h2>
              <button className="btn btn-ghost" onClick={() => { setShowForm(false); setEditingItem(null); }}>
                ← Назад к списку
              </button>
            </div>
            <div className="admin-form">
              <div className="form-group">
                <label>ФИО *</label>
                <input type="text" value={formData.name || ''} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="Полное имя" />
              </div>
              <div className="form-group">
                <label>Должность *</label>
                <input type="text" value={formData.position || ''} onChange={e => setFormData({ ...formData, position: e.target.value })} placeholder="Например: Преподаватель" />
              </div>
              <div className="form-group">
                <label>Кафедра</label>
                <select value={formData.department || ''} onChange={e => setFormData({ ...formData, department: e.target.value })}>
                  {departments.filter(d => d !== 'Все').map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Специализация</label>
                <input type="text" value={formData.specialization || ''} onChange={e => setFormData({ ...formData, specialization: e.target.value })} placeholder="Основные направления" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Опыт (лет)</label>
                  <input type="number" value={formData.experience || 0} onChange={e => setFormData({ ...formData, experience: parseInt(e.target.value) || 0 })} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={formData.email || ''} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="email@example.com" />
                </div>
              </div>
              <div className="form-group">
                <label>Телефон</label>
                <input type="tel" value={formData.phone || ''} onChange={e => setFormData({ ...formData, phone: e.target.value })} placeholder="+996 ..." />
              </div>
              <div className="form-group">
                <label>URL фотографии</label>
                <input type="text" value={formData.image || ''} onChange={e => setFormData({ ...formData, image: e.target.value })} placeholder="https://..." />
              </div>
              <div className="form-group">
                <label>Биография</label>
                <textarea value={formData.bio || ''} onChange={e => setFormData({ ...formData, bio: e.target.value })} placeholder="Краткая биография" rows="4" />
              </div>
              <div className="admin-form-actions">
                <button className="btn btn-ghost" onClick={() => { setShowForm(false); setEditingItem(null); }}>
                  Отмена
                </button>
                <button className="btn btn-primary" onClick={handleTeacherSave}>
                  {editingItem ? 'Сохранить изменения' : 'Добавить преподавателя'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ABOUT TAB */}
        {activeTab === 'about' && (
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>Информация о колледже</h2>
              <button className="btn btn-primary" onClick={handleAboutSave}>
                Сохранить изменения
              </button>
            </div>
            <div className="about-form">
              <div className="form-group">
                <label>Название колледжа</label>
                <input type="text" value={aboutInfo.title || ''} onChange={e => setAboutInfo({ ...aboutInfo, title: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Подзаголовок</label>
                <input type="text" value={aboutInfo.subtitle || ''} onChange={e => setAboutInfo({ ...aboutInfo, subtitle: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Миссия</label>
                <textarea value={aboutInfo.mission || ''} onChange={e => setAboutInfo({ ...aboutInfo, mission: e.target.value })} rows="4" />
              </div>
              <div className="form-group">
                <label>Видение</label>
                <textarea value={aboutInfo.vision || ''} onChange={e => setAboutInfo({ ...aboutInfo, vision: e.target.value })} rows="4" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Адрес</label>
                  <input type="text" value={aboutInfo.address || ''} onChange={e => setAboutInfo({ ...aboutInfo, address: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Телефон</label>
                  <input type="tel" value={aboutInfo.phone || ''} onChange={e => setAboutInfo({ ...aboutInfo, phone: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={aboutInfo.email || ''} onChange={e => setAboutInfo({ ...aboutInfo, email: e.target.value })} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUBMISSIONS TAB */}
        {activeTab === 'submissions' && (
          <div className="admin-section">
            <div className="admin-section-header">
              <h2>Заявки на поступление</h2>
            </div>
            {submissions.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                Пока нет заявок
              </p>
            ) : (
              <div className="admin-submissions-list">
                {submissions.map(sub => (
                  <div key={sub.id} className={`admin-submission ${sub.status}`}>
                    <div className="admin-submission-header">
                      <div className="admin-submission-meta">
                        <span className="admin-submission-name">{sub.fullName}</span>
                        <span className={`admin-submission-status status-${sub.status}`}>
                          {sub.status === 'new' ? 'Новая' : 'Обработано'}
                        </span>
                      </div>
                      <div className="admin-submission-actions">
                        {sub.status === 'new' && (
                          <button className="btn btn-sm btn-primary" onClick={() => handleSubmissionProcess(sub.id)}>
                            Обработано
                          </button>
                        )}
                        <button className="btn btn-sm btn-danger" onClick={() => handleSubmissionDelete(sub.id)}>
                          Удалить
                        </button>
                      </div>
                    </div>
                    <div className="admin-submission-details">
                      <div className="admin-submission-field">
                        <span className="admin-submission-label">Email:</span>
                        <span>{sub.email}</span>
                      </div>
                      <div className="admin-submission-field">
                        <span className="admin-submission-label">Телефон:</span>
                        <span>{sub.phone}</span>
                      </div>
                      <div className="admin-submission-field">
                        <span className="admin-submission-label">Программа:</span>
                        <span>{sub.program}</span>
                      </div>
                      <div className="admin-submission-field">
                        <span className="admin-submission-label">Дата:</span>
                        <span>{new Date(sub.date).toLocaleString('ru-RU')}</span>
                      </div>
                      {sub.message && (
                        <div className="admin-submission-field">
                          <span className="admin-submission-label">Сообщение:</span>
                          <span>{sub.message}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;