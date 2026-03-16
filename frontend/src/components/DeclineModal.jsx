import React, { useState } from 'react';

const DeclineModal = ({ isOpen, onClose, onConfirm }) => {
  const [reason, setReason] = useState('');

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (!reason.trim()) return;
    onConfirm(reason.trim());
    setReason('');
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card fade-in-up">
        <h3>Decline Application</h3>
        <textarea
          className="textarea"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={4}
          placeholder="Reason is required"
        />
        <div className="table-actions" style={{ marginTop: '12px' }}>
          <button className="btn btn-primary" onClick={handleConfirm}>Confirm</button>
          <button className="btn" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default DeclineModal;
