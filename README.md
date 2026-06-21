# 🎓 ЖАК - Digital College Platform (React)

Современная React-платформа Жалал-Абадского колледжа ЖАГУ им. Б. Осмонова.

## 🚀 Быстрый старт

```bash
cd jagu-college
npm install
npm run dev
```

Откройте: http://localhost:5173

## 📁 Структура проекта

```
jagu-college/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Навигация + dark mode
│   │   ├── Footer.jsx          # Футер с контактами
│   │   ├── Modal.jsx           # Модальные окна
│   │   └── Toast.jsx           # Уведомления
│   ├── pages/
│   │   ├── Home.jsx            # Главная
│   │   ├── About.jsx           # О колледже
│   │   ├── Programs.jsx        # Программы обучения
│   │   ├── Teachers.jsx        # Преподаватели
│   │   ├── Students.jsx        # Студенческая жизнь
│   │   ├── News.jsx            # Новости
│   │   ├── Gallery.jsx         # Галерея
│   │   ├── Admission.jsx       # Поступление
│   │   └── Contact.jsx         # Контакты
│   ├── data/
│   │   ├── programs.js         # 6 программ (реальные данные)
│   │   ├── teachers.js         # 8 преподавателей
│   │   └── news.js             # 6 новостей
│   ├── utils/
│   │   └── helpers.js          # Утилиты
│   ├── App.jsx                 # Роутинг
│   ├── main.jsx                # Entry point
│   └── index.css               # Дизайн-система
├── index.html
├── package.json
└── vite.config.js
```

## 📄 Реальные данные

### Контактная информация

- **Адрес:** г. Жалал-Абад, ул. Розы Азимова, 49
- **Email:** jaku@jagu.edu.kg, rector@jagu.edu.kg
- **Телефон:** +(996) 773 18 79 18
- **Сайт:** https://jagu.edu.kg

### Программы обучения (6 направлений)

1. Информационные технологии (09.02.07)
2. Бухгалтерский учет, анализ и аудит (38.02.01)
3. Право и организация социального обеспечения (40.02.01)
4. Дизайн (по отраслям) (54.02.01)
5. Переводческое дело (45.02.01)
6. Экономика и бухгалтерский учет (38.02.01)

## 🎨 Технологии

- **React 18** - UI library
- **React Router 6** - роутинг
- **Vite** - build tool
- **CSS3** - Grid, Flexbox, Variables
- **Dark Mode** - localStorage persistence

## 🌐 Деплой

```bash
npm run build
npm run preview
```

Или загрузите `dist/` на Netlify/Vercel/GitHub Pages.
