export default function ProgressBar({ value = 0, max = 100 }) {
  const safeMax = max > 0 ? max : 1;
  const percent = Math.round((value / safeMax) * 100);

  return (
    <p>
      Прогресс по задачам:{" "}
      <progress value={value} max={safeMax}>
        {percent}%
      </progress>{" "}
      <span>({percent}%)</span>
    </p>
  );
}
