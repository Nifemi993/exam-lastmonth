function TaskItem(props) {
  return (
    <div className={props.task.completed ? "completed" : "pending"}>
      <h3>{props.task.title}</h3>

      <p>
        Status: {props.task.completed ? "Completed" : "Pending"}
      </p>

      <button onClick={() => props.onToggle(props.task.id)}>
        {props.task.completed ? "Undo" : "Complete"}
      </button>

      <button onClick={() => props.onEdit(props.task.id)}>
        Edit
      </button>

      <button onClick={() => props.onDelete(props.task.id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskItem;