import { useState, useEffect, useCallback } from "react";

export function useTasks(url = "data/tasks.json") {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTasks = useCallback(async (signal) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(url, { signal });
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
      const data = await response.json();
      setTasks(Array.isArray(data) ? data : data.tasks || []);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Не удалось загрузить задачи.");
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, [url]);

  useEffect(() => {
    const controller = new AbortController();
    loadTasks(controller.signal);
    return () => controller.abort();
  }, [loadTasks]);

  const reload = useCallback(() => {
    loadTasks();
  }, [loadTasks]);

  return { tasks, loading, error, reload };
}