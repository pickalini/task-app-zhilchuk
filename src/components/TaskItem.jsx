function TaskItem({ task, deleteTask }) {
  return (
    <li className="task-item">
      <div className="task-content">
        <span className="task-text">{task.text}</span>

        <span className="task-status">
          {task.completed ? "Выполнено" : "Не выполнено"}
        </span>
      </div>

      <button onClick={() => deleteTask(task.id)}>Удалить</button>
    </li>
  );
}

export default TaskItem;
