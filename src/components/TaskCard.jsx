import { useState } from "react";
import { useProgressContext } from "../context/ProgressContext";
import { checkNumeric, checkText, checkRadix } from "../lib/check";
import TaskHeader from "./TaskHeader";
import HintBlock from "./HintBlock";

export default function TaskCard({ task }) {
  const { addAttempt } = useProgressContext();
  const [answer, setAnswer] = useState("");
  const [solutionNote, setSolutionNote] = useState("");
  const [result, setResult] = useState(null);
  const [attempts, setAttempts] = useState(0);

  if (!task || !task.id || !task.title) {
    return null;
  }

  const stateClass = result ? (result.ok ? "correct" : "wrong") : "";
  const outOfTries = attempts >= 3 && !(result && result.ok);
  const isLocked = Boolean(result && result.ok) || outOfTries;

  // Собираем медиа из task.media, а также картинку, видео к Задаче 1 и аудио к Задаче 2 (все из public/video/)
  const combinedMedia = [...(task.media || [])];

  if (task.image && !combinedMedia.some((m) => m.type === "image")) {
    combinedMedia.push({
      type: "image",
      src: task.image,
      alt: task.title,
      place: "statement",
    });
  }

  if (task.id === 1 && !combinedMedia.some((m) => m.type === "video")) {
    combinedMedia.push({
      type: "video",
      src: "video/demo.mp4",
      mime: "video/mp4",
      caption: "Видеоразбор задачи № 1",
      track: {
        src: "video/demo.vtt",
        kind: "subtitles",
        srclang: "ru",
        label: "Русские субтитры",
        default: true,
      },
      place: "solution",
    });
  }

  if (task.id === 2 && !combinedMedia.some((m) => m.type === "audio")) {
    combinedMedia.push({
      type: "audio",
      src: "video/audio.mp3",
      caption: "Озвучка условия задачи № 2",
      place: "statement",
    });
  }

  const statementMedia = combinedMedia.filter(
    (item) => !item.place || item.place === "statement"
  );

  function handleSubmit(event) {
    event.preventDefault();
    if (isLocked) return;

    let res;
    if (task.answer?.type === "radix") {
      res = checkRadix(answer, task.answer.value, task.answer.radix);
    } else if (task.answer?.type === "text" || typeof task.answer?.value === "string") {
      res = checkText(answer, task.answer.value);
    } else {
      res = checkNumeric(answer, task.answer?.value, task.answer?.tolerance ?? 0.01);
    }

    setResult(res);

    if (res.reason !== "not-a-number") {
      setAttempts((n) => n + 1);
      addAttempt(task.id, res.ok);
    }
  }

  function handleReset() {
    if (isLocked) return;
    setAnswer("");
    setSolutionNote("");
    setResult(null);
  }

  return (
    <article
      className={`card ${stateClass}`.trim()}
      id={`task-${task.id}`}
      data-id={task.id}
      data-topic={task.topic}
      data-level={task.level}
    >
      <TaskHeader id={task.id} title={task.title} level={task.level} />

      <p className="statement">{task.statement}</p>

      {statementMedia.map((item, idx) => {
        if (item.type === "picture") {
          return (
            <figure className="media" key={`media-${idx}`}>
              <picture>
                {item.sources?.map((srcItem, sIdx) => (
                  <source key={sIdx} srcSet={srcItem.srcset} type={srcItem.type} />
                ))}
                <img
                  src={item.src}
                  alt={item.alt || ""}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                />
              </picture>
              {item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          );
        }

        if (item.type === "video") {
          return (
            <figure className="media" key={`media-${idx}`}>
              <video
                controls={item.controls !== false}
                width={item.width}
                poster={item.poster}
                preload={item.preload}
              >
                <source src={item.src} type={item.mime} />
                {item.track && (
                  <track
                    src={item.track.src}
                    kind={item.track.kind}
                    srcLang={item.track.srclang}
                    label={item.track.label}
                    default={item.track.default}
                  />
                )}
                {item.fallbackText || "Ваш браузер не поддерживает видео."}
              </video>
              {item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          );
        }

        if (item.type === "audio") {
          return (
            <figure className="media" key={`media-${idx}`}>
              <audio controls src={item.src} preload={item.preload}>
                {item.fallbackText || "Ваш браузер не поддерживает аудио."}
              </audio>
              {item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          );
        }

        return (
          <figure className="media" key={`media-${idx}`}>
            <img
              src={item.src}
              alt={item.alt || ""}
              width={item.width}
              height={item.height}
              loading="lazy"
            />
            {item.caption && <figcaption>{item.caption}</figcaption>}
          </figure>
        );
      })}

      <form className="answer-form" onSubmit={handleSubmit}>
        <label htmlFor={`ans-${task.id}`}>Ваш ответ:</label>
        <input
          id={`ans-${task.id}`}
          type="text"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          disabled={isLocked}
          placeholder="Введите ответ"
          required
        />

        <label htmlFor={`note-${task.id}`}>Ход решения (необязательно):</label>
        <textarea
          id={`note-${task.id}`}
          rows={2}
          value={solutionNote}
          onChange={(e) => setSolutionNote(e.target.value)}
          disabled={isLocked}
          placeholder="Кратко запишите вычисления"
        />

        <div className="form-actions" style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
          <button type="submit" disabled={isLocked}>
            Проверить
          </button>
          <button type="button" onClick={handleReset} disabled={isLocked}>
            Очистить
          </button>
        </div>
      </form>

      {result && (
        <p className={`feedback ${result.ok ? "ok" : "bad"}`} role="status">
          {result.message}
          {!result.ok && result.reason !== "not-a-number" && (
            <> {outOfTries ? "Попытки исчерпаны." : `Осталось попыток: ${3 - attempts}.`}</>
          )}
        </p>
      )}

      <HintBlock
        hint={task.hint}
        solution={task.solution}
        media={combinedMedia}
      />
    </article>
  );
}