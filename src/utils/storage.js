// Ключи для localStorage
export const STORAGE_KEYS = {
  NEWS: 'jagu_news',
  PROGRAMS: 'jagu_programs',
  TEACHERS: 'jagu_teachers',
  ABOUT_INFO: 'jagu_about_info',
  ADMIN_AUTH: 'jagu_admin_auth',
  AUTHOR_PHOTO: 'jagu_author_photo',
  SUBMISSIONS: 'jagu_submissions'
};

// Получить данные из localStorage
export const getFromStorage = (key, fallback = []) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return fallback;
  }
};

// Сохранить данные в localStorage
export const saveToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Error saving to localStorage (${key}):`, error);
    return false;
  }
};

// Инициализация localStorage данными из статических файлов при первом запуске
export const initializeStorage = (news, programs, teachers, aboutInfo) => {
  if (!localStorage.getItem(STORAGE_KEYS.NEWS)) {
    saveToStorage(STORAGE_KEYS.NEWS, news);
  }
  if (!localStorage.getItem(STORAGE_KEYS.PROGRAMS)) {
    saveToStorage(STORAGE_KEYS.PROGRAMS, programs);
  }
  if (!localStorage.getItem(STORAGE_KEYS.TEACHERS)) {
    saveToStorage(STORAGE_KEYS.TEACHERS, teachers);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ABOUT_INFO)) {
    saveToStorage(STORAGE_KEYS.ABOUT_INFO, aboutInfo);
  }
};

// Авторизация администратора
export const adminCredentials = {
  username: 'admin',
  password: 'jagu2026'
};

export const isAdminAuthenticated = () => {
  try {
    const auth = JSON.parse(localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH));
    return auth && auth.isAuthenticated === true;
  } catch {
    return false;
  }
};

export const authenticateAdmin = (username, password) => {
  if (username === adminCredentials.username && password === adminCredentials.password) {
    localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, JSON.stringify({ isAuthenticated: true }));
    return true;
  }
  return false;
};

export const logoutAdmin = () => {
  localStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
};