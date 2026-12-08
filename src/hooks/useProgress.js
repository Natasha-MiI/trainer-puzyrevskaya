import { useEffect, useState } from "react";

const KEY = "trainer:progress";

export function useProgress() {
  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY)) ?? { attempts: [] };
    } catch {
      return { attempts: [] };
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(progress));
  }, [progress]);

  function addAttempt(taskId, ok) {
    setProgress((p) => ({
      ...p,
      attempts: [...p.attempts, { taskId, ok, at: new Date().toISOString() }],
    }));
  }

  function reset() {
    setProgress({ attempts: [] });
  }

  return { progress, addAttempt, reset };
}
