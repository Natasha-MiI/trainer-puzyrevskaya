import { useEffect, useState } from "react";
import { formatTime } from "../lib/format";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div className="timer" style={{ display: "flex", gap: "8px", alignItems: "center" }}>
      <span>Время: {formatTime(seconds)}</span>
      <button type="button" onClick={() => setRunning((r) => !r)}>
        {running ? "Пауза" : "Старт"}
      </button>
      <button
        type="button"
        onClick={() => {
          setRunning(false);
          setSeconds(0);
        }}
      >
        Сброс
      </button>
    </div>
  );
}