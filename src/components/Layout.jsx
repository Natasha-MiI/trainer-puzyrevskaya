import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import Timer from "./Timer";
import { useThemeContext } from "../context/ThemeContext";
import { useTasks } from "../hooks/useTasks";

export default function Layout() {
  const [showTimer, setShowTimer] = useState(true);
  const { theme, toggleTheme } = useThemeContext();
  const { tasks } = useTasks("data/tasks.json");

  const navLinkStyle = ({ isActive }) => ({
    fontWeight: isActive ? "bold" : "normal",
    textDecoration: isActive ? "underline" : "none",
  });

  return (
    <div className="layout">
      <header>
        <a href="#main-content" className="skip-link">Перейти к содержанию</a>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
          <h1 style={{ margin: 0 }}>Тренажёр по теме «Системы счисления»</h1>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
            <button type="button" onClick={toggleTheme}>
              Тема: {theme === "light" ? "Светлая ☀️" : "Тёмная 🌙"}
            </button>
            <button type="button" onClick={() => setShowTimer((s) => !s)}>
              {showTimer ? "Скрыть таймер" : "Показать таймер"}
            </button>
            {showTimer && <Timer />}
          </div>
        </div>
      </header>

      <nav aria-label="Основная навигация">
        <h2>Разделы тренажёра</h2>
        <ul>
          <li><NavLink to="/" end style={navLinkStyle}>Задачи</NavLink></li>
          <li><NavLink to="/test" style={navLinkStyle}>Контрольная</NavLink></li>
          <li><NavLink to="/stats" style={navLinkStyle}>Мои результаты</NavLink></li>
          <li><NavLink to="/about" style={navLinkStyle}>О проекте</NavLink></li>
        </ul>

        {tasks.length > 0 && (
          <>
            <h3>Оглавление</h3>
            <ul>
              {tasks.map((task) => (
                <li key={task.id}>
                  <NavLink to={`/tasks/${task.id}`} style={navLinkStyle}>
                    {task.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </>
        )}
      </nav>

      <main id="main-content">
        <Outlet />
        <a href="#" className="to-top" title="Наверх" aria-label="Вернуться наверх" />
      </main>

      <footer>
        <p><small>Автор: Пузыревская Н. Л., группа МиИ-5117241, 2026</small></p>
      </footer>
    </div>
  );
}
