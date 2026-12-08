export default function HintBlock({ hint, solution, media = [] }) {
  const hintMedia = media.filter((item) => item.place === "hint");
  const solutionMedia = media.filter((item) => item.place === "solution");

  if (!hint && !solution && hintMedia.length === 0 && solutionMedia.length === 0) {
    return null;
  }

  return (
    <div className="hint-blocks">
      {(hint || hintMedia.length > 0) && (
        <details className="hint">
          <summary>Подсказка</summary>
          {hint && <p>{hint}</p>}
          {hintMedia.map((item, index) =>
            item.type === "image" ? (
              <figure key={`hint-${index}`}>
                <img
                  src={item.src}
                  alt={item.alt || ""}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                />
                {item.caption && <figcaption>{item.caption}</figcaption>}
              </figure>
            ) : null
          )}
        </details>
      )}

      {(solution || solutionMedia.length > 0) && (
        <details className="solution">
          <summary>Разбор решения</summary>
          {solution && <p>{solution}</p>}
          {solutionMedia.map((item, index) =>
            item.type === "video" ? (
              <figure key={`solution-${index}`}>
                <video
                  src={item.src}
                  controls={item.controls !== false}
                  style={{ width: "100%" }}
                  poster={item.poster}
                  preload="metadata"
                >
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
            ) : null
          )}
        </details>
      )}
    </div>
  );
}