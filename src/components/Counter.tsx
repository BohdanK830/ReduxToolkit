// src/components/Counter.tsx
import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <section className="simple-counter" aria-label="Лічильник">
      <h2 className="simple-counter__title">Лічильник</h2>
      <p className="simple-counter__value">{count}</p>

      <div className="simple-counter__buttons">
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--plus"
          onClick={() => setCount((prev) => prev + 1)}
        >
          +1
        </button>
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--minus"
          onClick={() => setCount((prev) => prev - 1)}
        >
          -1
        </button>
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--plus"
          onClick={() => setCount((prev) => prev + 2)}
        >
          +2
        </button>
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--minus"
          onClick={() => setCount((prev) => prev - 2)}
        >
          -2
        </button>
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--plus"
          onClick={() => setCount((prev) => prev + 3)}
        >
          +3
        </button>
        <button
          type="button"
          className="simple-counter__btn simple-counter__btn--minus"
          onClick={() => setCount((prev) => prev - 3)}
        >
          -3
        </button>
      </div>
    </section>
  );
}
