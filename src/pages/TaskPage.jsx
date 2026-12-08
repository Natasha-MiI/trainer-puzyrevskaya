import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useTasks } from "../hooks/useTasks";
import { generateVariantTask } from "../lib/generator";

export default function TaskPage() {
  const { id } = useParams();
  const { tasks, loading, error } = useTasks("data/tasks.json");
  const [customTask, setCustomTask] = useState(null);
  const [variantKey, setVariantKey] = useState(0);

  useEffect(() => {
    setCustomTask(null);
    setVariantKey(0);
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  const index = tasks.findIndex((t) => String(t.id) === String(id));
  const baseTask = index !== -1 ? tasks[index] : null;

  if (!baseTask) {
    return (
      <div className="panel">
        <h2>Задача № {id} не найдена</h2>
        <p>Проверьте номер задачи в адресной строке или вернитесь к общему списку.</p>
        <Link to="/">← Вернуться ко всем задачам</Link>
      </div>
    );
  }

  const activeTask = customTask || baseTask;
  const prevTask = index > 0 ? tasks[index - 1] : null;
  const nextTask = index < tasks.length - 1 ? tasks[index + 1] : null;

  const handleNewVariant = () => {
    setCustomTask(generateVariantTask(baseTask));
    setVariantKey((k) => k + 1);
  };

  return (
    <div className="single-task-page">
      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginBottom: "15px", alignItems: "center" }}>
        <Link to="/">← Все задачи</Link>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button type="button" onClick={handleNewVariant}>
            Новый вариант 🎲
          </button>
          {customTask && (
            <button type="button" onClick={() => { setCustomTask(null); setVariantKey((k) => k + 1); }}>
              Исходная задача
            </button>
          )}
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          {prevTask && <Link to={`/tasks/${prevTask.id}`}>← Задача {prevTask.id}</Link>}
          {nextTask && <Link to={`/tasks/${nextTask.id}`}>Задача {nextTask.id} →</Link>}
        </div>
      </div>

      <TaskCard key={`${activeTask.id}-${variantKey}`} task={activeTask} />
    </div>
  );
}