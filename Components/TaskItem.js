window.TaskItem = function ({ task, onToggle, onEdit, onDelete }) {
  return React.createElement(
    "div",
    { className: `task-row ${task.completed ? "is-done" : ""}` },
    React.createElement(
      "label",
      { className: "task-check" },
      React.createElement("input", {
        type: "checkbox",
        checked: task.completed,
        onChange: () => onToggle(task.id),
      }),
      React.createElement(
        "div",
        { className: "task-text" },
        React.createElement("span", { className: "task-title" }, task.title),
        React.createElement(
          "div",
          { className: "task-sub" },
          React.createElement("span", { className: "tag" }, task.category),
          React.createElement(
            "span",
            { className: `tag prio-${task.priority.toLowerCase()}` },
            task.priority
          ),
          React.createElement("span", { className: "task-date" }, task.createdAt)
        )
      )
    ),
    React.createElement(
      "div",
      { className: "row-actions" },
      React.createElement(
        "button",
        { className: "btn-link", onClick: () => onEdit(task) },
        "Düzenle"
      ),
      React.createElement(
        "button",
        { className: "btn-link danger", onClick: () => onDelete(task.id) },
        "Sil"
      )
    )
  );
};