// ===== Member B: short confirmation message after an action =====
// Shared so other pages can reuse it.
// It stays on screen until the user closes it or the next action replaces it.
function Toast({ message, onClose }) {
  return (
    <div className="toast" role="status">
      <span>✓ {message}</span>
      <button
        type="button"
        className="toast-close"
        aria-label="Close message"
        onClick={onClose}
      >
        ×
      </button>
    </div>
  );
}

export default Toast;
