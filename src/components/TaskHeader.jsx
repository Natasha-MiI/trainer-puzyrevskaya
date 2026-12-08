export default function TaskHeader({ id, title, level }) {
  const levelNames = { 1: "Лёгкий", 2: "Средний", 3: "Сложный" };
  const levelClasses = { 1: "easy", 2: "medium", 3: "hard" };

  return (
    <div className="task-header">
      <h3>Задача {id}. {title}</h3>
      <span className={`level-badge ${levelClasses[level] || ""}`}>
        {levelNames[level] || "Неизвестный"}
      </span>
    </div>
  );
}
