export default function DeleteModal({
  isOpen,
  title,
  message,
  onClose,
  onConfirm,
  confirmText = "Yes",
  cancelText = "No",
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>{title}</h3>
        <p>{message}</p>

        <div className="modal-actions">
          <button className="btn outline-btn" onClick={onClose}>
            {cancelText}
          </button>

          <button className="btn" onClick={onConfirm}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}