import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Не удалось загрузить задачи");
        }
        return response.json();
      })
      .then((data) => {
        const preparedTasks = data.map((task) => ({
          id: task.id,
          text: task.title,
          completed: task.completed,
        }));

        setTasks(preparedTasks);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }

  if (loading) {
    return <p>Загрузка данных...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main>
      <div style={{ marginBottom: "12px" }}>
        <Link to="/about">Подробнее о проекте</Link>
      </div>

      <TaskForm addTask={addTask} />

      {tasks.length === 0 ? (
        <p>Список задач пуст</p>
      ) : (
        <TaskList tasks={tasks} deleteTask={deleteTask} />
      )}
    </main>
  );
}

export default TasksPage;
