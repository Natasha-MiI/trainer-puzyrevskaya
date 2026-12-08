import { useState, useEffect } from "react";
import Panel from "../components/Panel";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useTasks } from "../hooks/useTasks";
import { useProgressContext } from "../context/ProgressContext";
import { checkNumeric, checkText, checkRadix } from "../lib/check";
import { formatTime } from "../lib/format";

function pickRandomTasks(tasks, count = 5) {
  const copy = [...tasks];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export default function TestPage() {
  const { tasks, loading, error } = useTasks("data/tasks.json");
  const { addAttempt } = useProgressContext();

  const [testTasks, setTestTasks] = useState([]);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [results, setResults] = useState([]);
  const [seconds, setSeconds] = useState(0);

  const startNewTest = () => {
    setTestTasks(pickRandomTasks(tasks, 5));
    setAnswers({});
    setResults([]);
    setFinished(false);
    setSeconds(0);
  };

  useEffect(() => {
    if (tasks.length > 0 && testTasks.length === 0) {
      startNewTest();
    }
  }, [tasks]);

  useEffect(() => {
    if (finished || testTasks.length === 0) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [finished, testTasks.length]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  const handleFinish = (e) => {
    e.preventDefault();
    const checked = testTasks.map((task) => {
      const userVal = answers[task.id] || "";
      let res;
      if (task.answer?.type === "radix") {
        res = checkRadix(userVal, task.answer.value, task.answer.radix);
      } else if (task.answer?.type === "text" || typeof task.answer?.value === "string") {
        res = checkText(userVal, task.answer.value);
      } else {
        res = checkNumeric(userVal, task.answer?.value, task.answer?.tolerance ?? 0.01);
      }
      addAttempt(task.id, res.ok);
      return { task, userVal, ok: res.ok, message: res.message };
    });

    setResults(checked);
    setFinished(true);
  };

  const correctCount = results.filter((r) => r.ok).length;
  const grade =
    correctCount === 5 ? 5 : correctCount === 4 ? 4 : correctCount === 3 ? 3 : 2;

  return (
    <Panel id="test" title="Контрольная работа">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", marginBottom: "15px" }}>
        <p style={{ margin: 0 }}>
          Решите 5 случайных задач без подсказок. Время: <strong>{formatTime(seconds)}</strong>
        </p>
        <button type="button" onClick={startNewTest}>
          Новый вариант контрольной
        </button>
      </div>

      {!finished ? (
        <form onSubmit={handleFinish}>
          {testTasks.map((task, idx) => (
            <article key={task.id} className="card" style={{ marginBottom: "15px" }}>
              <h3>Задание {idx + 1}. {task.title}</h3>
              <p>{task.statement}</p>
              <label htmlFor={`test-ans-${task.id}`}>Ответ: </label>
              <input
                id={`test-ans-${task.id}`}
                type="text"
                value={answers[task.id] || ""}
                onChange={(e) =>
                  setAnswers((prev) => ({ ...prev, [task.id]: e.target.value }))
                }
                placeholder="Введите ответ"
              />
            </article>
          ))}
          <button type="submit">Завершить контрольную</button>
        </form>
      ) : (
        <div className="test-summary">
          <h3>
            Итог контрольной: верно {correctCount} из {testTasks.length} (Оценка: {grade}, время: {formatTime(seconds)})
          </h3>
          {results.map((item, idx) => (
            <article
              key={item.task.id}
              className={`card ${item.ok ? "correct" : "wrong"}`}
              style={{ marginBottom: "12px" }}
            >
              <h4>
                Задание {idx + 1}: {item.ok ? "Верно" : "Неверно"}
              </h4>
              <p>{item.task.statement}</p>
              <p>Ваш ответ: <strong>{item.userVal || "—"}</strong> | Правильный ответ: <strong>{item.task.answer?.value}</strong></p>
              {item.task.solution && <p><small>Разбор: {item.task.solution}</small></p>}
            </article>
          ))}
        </div>
      )}
    </Panel>
  );
}