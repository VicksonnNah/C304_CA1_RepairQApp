// Shown when a list has nothing to display
function EmptyState({ icon, title, message }) {
  return (
    <div className="empty-state">
      <span className="empty-icon" aria-hidden="true">
        {icon}
      </span>
      <p className="empty-title">{title}</p>
      {message && <p className="empty-message">{message}</p>}
    </div>
  );
}

export default EmptyState;
