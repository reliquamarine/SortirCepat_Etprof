import React, { useEffect, useState } from 'react';
import { AlertCircle, AlertTriangle, X } from 'lucide-react';

export default function InstantFeedbackToast({ feedback }) {
  const [visible, setVisible] = useState(true);

  // Durasi kemunculan dioptimasi ke 2.8 detik agar terbaca dengan nyaman
  // tanpa menghambat kelanjutan permainan atau merugikan timer 60 detik.
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  if (!feedback || !visible) return null;

  return (
    <div
      className={`instant-toast ${feedback.isTrap ? 'toast-trap' : 'toast-wrong'}`}
      role="alert"
    >
      <div className="toast-icon">
        {feedback.isTrap ? (
          <AlertTriangle size={20} className="text-amber-600" />
        ) : (
          <AlertCircle size={20} className="text-red-600" />
        )}
      </div>

      <div className="toast-content">
        <div className="toast-title-row">
          <span
            className="toast-category-badge"
            style={{
              backgroundColor: feedback.categoryBgColor,
              borderColor: feedback.categoryBorderColor,
              color: feedback.categoryColor,
            }}
          >
            {feedback.categoryTag} • {feedback.categoryName}
          </span>
          <span className="toast-item-name">{feedback.item.name}</span>
        </div>
        <p className="toast-reason">{feedback.shortFeedback}</p>
      </div>

      <button
        type="button"
        className="toast-dismiss-btn"
        onClick={() => setVisible(false)}
        title="Tutup pesan"
        aria-label="Tutup pesan"
      >
        <X size={14} />
      </button>
    </div>
  );
}
