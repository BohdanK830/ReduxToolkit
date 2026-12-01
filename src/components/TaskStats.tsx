// src/components/TaskStats.tsx
import type { FilterStatus } from "../types";

interface TaskStatsProps {
  total: number;
  completed: number;
  currentFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
}

export function TaskStats({
  total,
  completed,
  currentFilter,
  onFilterChange,
}: TaskStatsProps) {
  const active = Math.max(0, total - completed);
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="counter" aria-label="Статистика завдань та фільтри">
      <div className="counter__grid">
        <button
          type="button"
          className={`counter__card counter__card--total ${
            currentFilter === "all" ? "counter__card--selected" : ""
          }`}
          aria-pressed={currentFilter === "all"}
          onClick={() => onFilterChange("all")}
          title="Показати всі завдання"
        >
          <span className="counter__label">Всього</span>
          <span className="counter__value">{total}</span>
        </button>

        <button
          type="button"
          className={`counter__card counter__card--active ${
            currentFilter === "active" ? "counter__card--selected" : ""
          }`}
          aria-pressed={currentFilter === "active"}
          onClick={() => onFilterChange("active")}
          title="Показати тільки активні"
        >
          <span className="counter__label">В процесі</span>
          <span className="counter__value">{active}</span>
        </button>

        <button
          type="button"
          className={`counter__card counter__card--completed ${
            currentFilter === "completed" ? "counter__card--selected" : ""
          }`}
          aria-pressed={currentFilter === "completed"}
          onClick={() => onFilterChange("completed")}
          title="Показати тільки виконані"
        >
          <span className="counter__label">Виконано</span>
          <span className="counter__value">{completed}</span>
        </button>
      </div>

      <div className="counter__progress">
        <div className="counter__progress-info">
          <span className="counter__progress-label">Прогрес виконання</span>
          <span className="counter__progress-value">{percentage}%</span>
        </div>
        <div className="counter__progress-bar">
          <div
            className="counter__progress-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </section>
  );
}
