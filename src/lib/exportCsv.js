export function exportAttemptsToCsv(tasks = [], attempts = []) {
  if (!attempts || attempts.length === 0) return;

  const taskMap = new Map(tasks.map((t) => [String(t.id), t]));
  const columns = ["№ попытки", "ID задачи", "Тема", "Название", "Результат", "Дата и время"];

  const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;

  const rows = [
    columns,
    ...attempts.map((a, idx) => {
      const task = taskMap.get(String(a.taskId));
      return [
        idx + 1,
        a.taskId,
        task?.topic || "Системы счисления",
        task?.title || `Задача ${a.taskId}`,
        a.ok ? "Верно" : "Неверно",
        a.at ? new Date(a.at).toLocaleString("ru-RU") : "",
      ];
    }),
  ];

  const csvContent =
    "\uFEFF" + rows.map((row) => row.map(escapeCsv).join(";")).join("\r\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "trainer_results.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}