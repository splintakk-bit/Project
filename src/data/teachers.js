export const teachers = [];

export const departments = [
  "Все",
  "Руководство",
  "ПОВТАС",
  "БАС",
  "Иностранные языки",
  "Право",
  "Дизайн",
  "Информационные технологии",
  "Экономика"
];

export const getTeachers = (filters = {}) => {
  let filtered = [...teachers];
  
  if (filters.department && filters.department !== "Все") {
    filtered = filtered.filter(t => t.department === filters.department);
  }
  
  if (filters.search) {
    const search = filters.search.toLowerCase();
    filtered = filtered.filter(t => 
      t.name.toLowerCase().includes(search) || 
      t.specialization.toLowerCase().includes(search)
    );
  }
  
  return filtered;
};

export const getTeacherById = (id) => {
  return teachers.find(t => t.id === parseInt(id));
};
