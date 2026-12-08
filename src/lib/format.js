export function formatTime(totalSeconds) {
  const safe = Math.max(0, Number(totalSeconds) || 0);
  const mins = String(Math.floor(safe / 60)).padStart(2, "0");
  const secs = String(safe % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export function formatLevel(level) {
  const levels = {
    1: "Лёгкий",
    2: "Средний",
    3: "Сложный",
  };
  return levels[Number(level)] || "Не указан";
}
