import { useState, useEffect } from "react";
import "./App.css";

function ActivityCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div className="container">
      <h1>Activity Counter</h1>

      <h2 className={count === 0 ? "zero" : "active"}>
        {count}
      </h2>

      {count === 0 ? (
        <p>No Activities Completed</p>
      ) : (
        <p>Activities Completed: {count}</p>
      )}

      <button onClick={() => setCount(count + 1)}>
        Increment (+)
      </button>

      <button onClick={() => setCount(Math.max(0, count - 1))}>
        Decrement (-)
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}

export default ActivityCounter;