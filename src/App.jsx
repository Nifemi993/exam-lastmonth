import { useState } from "react";
import "./App.css";
import TaskItem from "./TaskItem";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Study JavaScript", completed: false },
    { id: 2, title: "Practise React", completed: false },
    { id: 3, title: "Complete assignment", completed: true },
    { id: 4, title: "Read HTML notes", completed: false }
  ]);

  function toggleTask(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return { ...task, completed: !task.completed };
      }

      return task;
    });

    setTasks(updatedTasks);
  }

  function editTask(id) {
    const newTitle = prompt("Enter new task title:");

    if (newTitle && newTitle.trim() !== "") {
      const updatedTasks = tasks.map((task) => {
        if (task.id === id) {
          return { ...task, title: newTitle };
        }

        return task;
      });

      setTasks(updatedTasks);
    }
  }

  function deleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }

  return (
    <div className="container">
      <h1>Student Task Manager</h1>

      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={toggleTask}
          onEdit={editTask}
          onDelete={deleteTask}
        />
      ))}
    </div>
  );
}

export default App;