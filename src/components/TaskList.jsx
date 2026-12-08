import TaskCard from "./TaskCard";
import ErrorBoundary from "./ErrorBoundary";

export default function TaskList({ tasks }) {
  if (!tasks || tasks.length === 0) {
    return (
      <p id="empty" className="empty-message">
        Задач нет
      </p>
    );
  }

  return (
    <div className="cards" id="cards">
      {tasks.map((task) => (
        <ErrorBoundary key={task.id}>
          <TaskCard task={task} />
        </ErrorBoundary>
      ))}
    </div>
  );
}