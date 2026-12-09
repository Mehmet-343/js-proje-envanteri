window.HomePage = function () {
  const STORAGE_KEY = "yapilacaklar_listesi_v1";

  const [tasks, setTasks] = React.useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : window.INITIAL_TASKS;
  });

  const [editingTask, setEditingTask] = React.useState(null);
  const [filter, setFilter] = React.useState("all");

  React.useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const handleSaveTask = ({ title, category, priority }) => {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id ? { ...t, title, category, priority } : t
        )
      );
      setEditingTask(null);
    } else {
      const newTask = window.createTaskObject(title, category, priority);
      setTasks((prev) => [newTask, ...prev]);
    }
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTask && editingTask.id === id) setEditingTask(null);
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return React.createElement(
    "div",
    { className: "page-wrap" },
    React.createElement(
      "div",
      { className: "top-bar" },
      React.createElement("h1", null, "Yapılacaklar"),
      React.createElement(
        "span",
        { className: "counter" },
        `${completedCount} / ${tasks.length} tamamlandı`
      )
    ),
    React.createElement(window.TaskForm, {
      onSave: handleSaveTask,
      editingTask: editingTask,
      onCancelEdit: () => setEditingTask(null),
    }),
    React.createElement(
      "div",
      { className: "tabs" },
      React.createElement(
        "button",
        { className: filter === "all" ? "tab active" : "tab", onClick: () => setFilter("all") },
        "Hepsi"
      ),
      React.createElement(
        "button",
        { className: filter === "active" ? "tab active" : "tab", onClick: () => setFilter("active") },
        "Bekleyenler"
      ),
      React.createElement(
        "button",
        { className: filter === "completed" ? "tab active" : "tab", onClick: () => setFilter("completed") },
        "Bitenler"
      )
    ),
    React.createElement(
      "div",
      { className: "list-box" },
      filteredTasks.length === 0
        ? React.createElement("p", { className: "empty-msg" }, "Burada henüz kayıt yok.")
        : filteredTasks.map((task) =>
            React.createElement(window.TaskItem, {
              key: task.id,
              task: task,
              onToggle: handleToggleTask,
              onEdit: setEditingTask,
              onDelete: handleDeleteTask,
            })
          )
    )
  );
};