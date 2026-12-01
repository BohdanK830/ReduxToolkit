// src/components/TodoItem.tsx
import type { Task, Priority } from "../types";

interface TodoItemProps {
  task: Task;
  onToggleTask: (id: number | string) => void;
  onDeleteTask: (id: number | string) => void;
}

const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Низький",
  normal: "Звичайний",
  high: "Високий",
};

// Обчислюємо поточну дату на рівні модуля для чистоти рендеру (react/purity)
const TODAY_STRING = new Date().toISOString().slice(0, 10);

export function TodoItem({ task, onToggleTask, onDeleteTask }: TodoItemProps) {
  const isOverdue = Boolean(
    !task.completed && (task.isOverdue || (task.date && task.date < TODAY_STRING))
  );

  const itemClasses = [
    "todo-item",
    `todo-item--${task.priority}`,
    task.completed ? "todo-item--completed" : "",
    isOverdue ? "todo-item--overdue" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <li className={itemClasses}>
      <label
        className="todo-item__checkbox-label"
        title={task.completed ? "Позначити як невиконане" : "Позначити як виконане"}
      >
        <input
          type="checkbox"
          className="todo-item__checkbox"
          checked={task.completed}
          aria-label={`Позначити "${task.text}" як ${
            task.completed ? "невиконане" : "виконане"
          }`}
          onChange={() => onToggleTask(task.id)}
        />
      </label>

      <div className="todo-item__content">
        <p className="todo-item__text">{task.text}</p>
        <div className="todo-item__meta">
          <span
            className={`todo-item__badge todo-item__badge--${task.priority}`}
          >
            {PRIORITY_LABELS[task.priority]}
          </span>
          {task.date && (
            <span
              className={`todo-item__date ${
                isOverdue ? "todo-item__date--overdue" : ""
              }`}
            >
              📅 {task.date}
              {isOverdue && (
                <span className="todo-item__overdue-alert">⚠️ Прострочено</span>
              )}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        className="todo-item__delete-btn"
        title="Видалити завдання"
        aria-label={`Видалити завдання "${task.text}"`}
        onClick={() => onDeleteTask(task.id)}
      >
        🗑️
      </button>
    </li>
  );
}
