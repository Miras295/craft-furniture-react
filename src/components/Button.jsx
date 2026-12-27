export function Button({ text, variant = 'primary', isDisabled = false, onClick }) {
  return (
    <button
      type="button"
      className={`btn btn--${variant}`}
      disabled={isDisabled}
      onClick={onClick}
    >
      {text}
    </button>
  );
}