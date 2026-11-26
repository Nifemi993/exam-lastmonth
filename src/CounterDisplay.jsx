function CounterDisplay({ count }) {
  return (
    <div>
      <h2 className={count === 0 ? "zero" : "active"}>
        {count}
      </h2>

      {count === 0 ? (
        <p>No Activities Completed</p>
      ) : (
        <p>Activities Completed: {count}</p>
      )}
    </div>
  );
}

export default CounterDisplay;