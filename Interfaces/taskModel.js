window.createTaskObject = function (title, category, priority = "Normal") {
  return {
    id: Date.now().toString(),
    title: title.trim(),
    category: category || "Okul",
    priority,
    completed: false,
    createdAt: new Date().toLocaleDateString("tr-TR"),
  };
};

window.INITIAL_TASKS = [
  {
    id: "101",
    title: "Algoritma dersi için akış şemalarını tamamla",
    category: "Okul",
    priority: "Acil",
    completed: true,
    createdAt: "08.12.2026",
  },
  {
    id: "102",
    title: "GitHub reposuna proje ekran görüntüsünü ekle",
    category: "Yazılım",
    priority: "Normal",
    completed: false,
    createdAt: "09.12.2026",
  },
  {
    id: "103",
    title: "Haftalık ders notlarını temize çek",
    category: "Kişisel",
    priority: "Düşük",
    completed: false,
    createdAt: "09.12.2026",
  },
];