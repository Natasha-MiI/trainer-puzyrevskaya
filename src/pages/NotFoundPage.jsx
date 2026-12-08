import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="panel">
      <h2>404 — Страница не найдена</h2>
      <p>Запрошенный адрес не существует в тренажёре.</p>
      <Link to="/">Вернуться на главную страницу</Link>
    </div>
  );
}