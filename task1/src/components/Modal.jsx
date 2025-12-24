import '../styles/modal.css';

export const Modal = ({ isOpen, title, children, onClose, footer, size = 'medium' }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal modal-${size}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
};

export const DeleteConfirmationModal = ({ isOpen, title, message, onConfirm, onCancel, isLoading }) => {
  return (
    <Modal
      isOpen={isOpen}
      title={title || 'Confirm Delete'}
      onClose={onCancel}
      footer={
        <div className="modal-actions">
          <button className="btn btn-secondary" onClick={onCancel} disabled={isLoading}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={isLoading}>
            {isLoading ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      }
      size="small"
    >
      <p>{message}</p>
    </Modal>
  );
};
