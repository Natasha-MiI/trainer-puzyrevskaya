import { useNavigate } from "react-router-dom";
import Filters from "../components/Filters";
import TaskList from "../components/TaskList";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import Panel from "../components/Panel";
import { useTasks } from "../hooks/useTasks";
import { useFilteredTasks } from "../hooks/useFilteredTasks";
import { useProgressContext } from "../context/ProgressContext";
import { exportAttemptsToCsv } from "../lib/exportCsv";

export default function TasksPage() {
  const navigate = useNavigate();
  const { tasks, loading, error } = useTasks("data/tasks.json");
  const { progress } = useProgressContext();
  const {
    filterSubject, filterTopic, filterLevel, searchQuery,
    setFilterSubject, setFilterTopic, setFilterLevel, setSearchQuery,
    resetFilters, uniqueTopics, filteredTasks,
  } = useFilteredTasks(tasks);

  const handleRandomTask = () => {
    const pool = filteredTasks.length > 0 ? filteredTasks : tasks;
    if (pool.length === 0) return;
    const random = pool[Math.floor(Math.random() * pool.length)];
    navigate(`/tasks/${random.id}`);
  };

  return (
    <>
      <p>
        Тренажёр для учащихся <strong>10 класса</strong>. Решайте задачи,
        проверяйте ответы, следите за своим прогрессом.
      </p>

      <Panel id="tasks" title="Задачи">
        <Filters
          topics={uniqueTopics}
          filterSubject={filterSubject}
          filterTopic={filterTopic}
          filterLevel={filterLevel}
          searchQuery={searchQuery}
          onSubjectChange={setFilterSubject}
          onTopicChange={setFilterTopic}
          onLevelChange={setFilterLevel}
          onSearchChange={setSearchQuery}
          onRandomTask={handleRandomTask}
          onReset={resetFilters}
        />

        <div style={{ margin: "12px 0" }}>
          <button
            type="button"
            onClick={() => exportAttemptsToCsv(tasks, progress.attempts)}
            disabled={progress.attempts.length === 0}
          >
            Экспорт результатов в CSV
          </button>
        </div>

        {loading && <Loader />}
        <ErrorMessage message={error} />
        {!loading && !error && <TaskList tasks={filteredTasks} />}
      </Panel>
    </>
  );
}