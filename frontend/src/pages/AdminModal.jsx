import React, { useEffect } from 'react';
import './AdminDashboard.css';

const AdminModal = ({ isOpen, onClose, imageSrc }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay active" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <img src={imageSrc} alt="Full size" className="modal-image" />
        <div className="modal-nav">
          <button className="nav-btn prev" onClick={() => {}}>←</button>
          <button className="nav-btn next" onClick={() => {}}>→</button>
        </div>
      </div>
    </div>
  );
};

export default AdminModal;
