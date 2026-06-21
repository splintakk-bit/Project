import { useState } from 'react';
import { authenticateAdmin } from '../utils/storage';

const AdminLogin = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      const success = authenticateAdmin(username, password);
      if (success) {
        onLogin();
      } else {
        setError('Неверное имя пользователя или пароль');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <h2>Вход в админ-панель</h2>
        <p className="admin-login-subtitle">Введите учетные данные для доступа</p>

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="form-group">
            <label htmlFor="username">Имя пользователя</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Введите имя пользователя"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Пароль</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Введите пароль"
              required
            />
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </form>

        <div className="admin-login-hint">
          <p>Для демо: <strong>admin</strong> / <strong>jagu2026</strong></p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
