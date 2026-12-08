import { useMemo } from "react";
import ProgressBar from "./ProgressBar";
import { calculateStats, calculateTopicStats } from "../lib/tasks";
import { exportAttemptsToCsv } from "../lib/exportCsv";
import { useProgressContext } from "../context/ProgressContext";

export default function StatsPanel({ tasks }) {
  const { progress, reset } = useProgressContext();
  const attempts = progress.attempts;

  const stats = useMemo(() => calculateStats(tasks, attempts), [tasks, attempts]);
  const topicStats = useMemo(() => calculateTopicStats(tasks, attempts), [tasks, attempts]);

  const handleReset = () => {
    if (window.confirm("Сбросить все результаты и попытки?")) {
      reset();
    }
  };

  return (
    <div className="stats-panel">
      <div className="stats-summary">
        <p>
          Решено задач: <strong>{stats.solvedCount}</strong> из {stats.totalTasks}
        </p>
        <p>
          Всего попыток: <strong>{stats.totalAttempts}</strong>
        </p>
        <p>
          Доля верных ответов: <strong>{stats.correctShare}%</strong>
        </p>
        <ProgressBar value={stats.solvedCount} max={stats.totalTasks} />
      </div>

      {topicStats.length > 0 && (
        <table className="topic-stats">
          <caption>Результаты по темам</caption>
          <thead>
            <tr>
              <th scope="col">Тема</th>
              <th scope="col">Решено</th>
              <th scope="col">Всего</th>
              <th scope="col">Доля решённых</th>
            </tr>
          </thead>
          <tbody>
            {topicStats.map((stat) => (
              <tr key={stat.topic}>
                <th scope="row">{stat.topic}</th>
                <td>{stat.solved}</td>
                <td>{stat.total}</td>
                <td>{stat.share}%</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">Итого</th>
              <td>{stats.solvedCount}</td>
              <td>{stats.totalTasks}</td>
              <td>{stats.overallShare}%</td>
            </tr>
          </tfoot>
        </table>
      )}

      <div style={{ marginTop: "15px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => exportAttemptsToCsv(tasks, attempts)}
          disabled={attempts.length === 0}
        >
          Экспортировать в CSV
        </button>
        <button type="button" onClick={handleReset}>
          Сбросить результаты
        </button>
      </div>
    </div>
  );
}
