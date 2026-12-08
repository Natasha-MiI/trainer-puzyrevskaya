export default function Filters({
  topics,
  filterSubject,
  filterTopic,
  filterLevel,
  searchQuery,
  onSubjectChange,
  onTopicChange,
  onLevelChange,
  onSearchChange,
  onRandomTask,
  onReset,
}) {
  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="filter-subject">
        Предмет:{" "}
        <select
          id="filter-subject"
          value={filterSubject}
          onChange={(e) => onSubjectChange(e.target.value)}
        >
          <option value="">Все</option>
          <option value="informatics">Информатика</option>
        </select>
      </label>

      <label htmlFor="filter-topic">
        Тема:{" "}
        <select
          id="filter-topic"
          value={filterTopic}
          onChange={(e) => onTopicChange(e.target.value)}
        >
          <option value="">Все темы</option>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </label>

      <label htmlFor="filter-level">
        Сложность:{" "}
        <select
          id="filter-level"
          value={filterLevel}
          onChange={(e) => onLevelChange(e.target.value)}
        >
          <option value="">Любая</option>
          <option value="1">Лёгкий</option>
          <option value="2">Средний</option>
          <option value="3">Сложный</option>
        </select>
      </label>

      <label htmlFor="filter-search">
        Поиск по условию:{" "}
        <input
          id="filter-search"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Введите текст..."
        />
      </label>

      <button type="button" onClick={onRandomTask}>
        Случайная задача 🎲
      </button>

      <button type="button" onClick={onReset}>
        Сбросить
      </button>
    </form>
  );
}