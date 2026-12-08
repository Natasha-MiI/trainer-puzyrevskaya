import StatsPanel from "../components/StatsPanel";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import Panel from "../components/Panel";
import { useTasks } from "../hooks/useTasks";

export default function StatsPage() {
  const { tasks, loading, error } = useTasks("data/tasks.json");

  return (
    <Panel id="stats" title="Мои результаты">
      {loading && <Loader />}
      <ErrorMessage message={error} />
      {!loading && !error && <StatsPanel tasks={tasks} />}
    </Panel>
  );
}