export default function Panel({ id, title, children }) {
  return (
    <section id={id} className="panel">
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}