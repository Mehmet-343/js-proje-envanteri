window.TaskForm = function ({ onSave, editingTask, onCancelEdit }) {
  const [title, setTitle] = React.useState("");
  const [category, setCategory] = React.useState("Okul");
  const [priority, setPriority] = React.useState("Normal");

  React.useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setCategory(editingTask.category);
      setPriority(editingTask.priority);
    } else {
      setTitle("");
      setCategory("Okul");
      setPriority("Normal");
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ title, category, priority });
    if (!editingTask) {
      setTitle("");
      setCategory("Okul");
      setPriority("Normal");
    }
  };

  return React.createElement(
    "form",
    { className: "task-form", onSubmit: handleSubmit },
    React.createElement("input", {
      type: "text",
      placeholder: "Ne yapılacak?",
      value: title,
      onChange: (e) => setTitle(e.target.value),
      required: true,
    }),
    React.createElement(
      "select",
      { value: category, onChange: (e) => setCategory(e.target.value) },
      React.createElement("option", { value: "Okul" }, "Okul"),
      React.createElement("option", { value: "Yazılım" }, "Yazılım"),
      React.createElement("option", { value: "Kişisel" }, "Kişisel"),
      React.createElement("option", { value: "Diğer" }, "Diğer")
    ),
    React.createElement(
      "select",
      { value: priority, onChange: (e) => setPriority(e.target.value) },
      React.createElement("option", { value: "Düşük" }, "Düşük"),
      React.createElement("option", { value: "Normal" }, "Normal"),
      React.createElement("option", { value: "Acil" }, "Acil")
    ),
    React.createElement(
      "button",
      { type: "submit", className: "btn-save" },
      editingTask ? "Kaydet" : "Ekle"
    ),
    editingTask &&
      React.createElement(
        "button",
        { type: "button", className: "btn-cancel", onClick: onCancelEdit },
        "Vazgeç"
      )
  );
};