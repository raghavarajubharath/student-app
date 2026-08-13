function ErrorMessage({ message = 'Unable to fetch student data.' }) {
  return (
    <div className="state-panel state-error" role="alert">
      <span className="error-glyph" aria-hidden="true">!</span>
      <p>{message}</p>
    </div>
  );
}

export default ErrorMessage;
