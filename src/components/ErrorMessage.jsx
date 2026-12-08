export default function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <p className="error-message" role="alert">
      Ошибка: {message}
    </p>
  );
}
