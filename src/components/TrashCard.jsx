import React, { useState, useRef } from 'react';
import ItemIcon from './ItemIcon';

export default function TrashCard({
  item,
  onChooseCategory,
  feedbackState, // 'correct' | 'wrong' | null
}) {
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const cardRef = useRef(null);

  // Touch & Mouse Drag Handlers for swipeable card physics
  const handlePointerDown = (e) => {
    // Only primary button
    if (e.button !== undefined && e.button !== 0) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
    };
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setDragOffset({ x: dx, y: dy });
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const { x, y } = dragOffset;
    const THRESHOLD = 80;

    // Determine category based on swipe direction:
    // Left swipe -> Organik
    // Right swipe -> Residu
    // Downward swipe -> Daur Ulang
    if (x < -THRESHOLD && Math.abs(x) > Math.abs(y) * 0.8) {
      onChooseCategory('organik');
    } else if (x > THRESHOLD && Math.abs(x) > Math.abs(y) * 0.8) {
      onChooseCategory('residu');
    } else if (y > THRESHOLD && y > Math.abs(x) * 0.8) {
      onChooseCategory('daur_ulang');
    }

    setDragOffset({ x: 0, y: 0 });
  };

  // Calculate dynamic rotation and tint based on drag offset
  const rotation = dragOffset.x * 0.08;
  const isLeft = dragOffset.x < -40;
  const isRight = dragOffset.x > 40;
  const isDown = dragOffset.y > 40;

  // HTML5 Drag and Drop handler for dropping onto bins
  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', item.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="trash-card-wrapper">
      <div
        ref={cardRef}
        className={`trash-card ${feedbackState ? `feedback-${feedbackState}` : ''} ${
          isDragging ? 'is-dragging' : ''
        } ${isLeft ? 'tilt-left' : ''} ${isRight ? 'tilt-right' : ''} ${
          isDown ? 'tilt-down' : ''
        }`}
        style={{
          transform: isDragging
            ? `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${rotation}deg)`
            : undefined,
          transition: isDragging ? 'none' : 'transform 0.25s ease, box-shadow 0.25s ease',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        draggable
        onDragStart={handleDragStart}
      >
        {/* Dynamic Swipe Direction Hint Badge */}
        {isLeft && (
          <div className="swipe-direction-badge badge-organik">
            ← Masuk Organik
          </div>
        )}
        {isRight && (
          <div className="swipe-direction-badge badge-residu">
            Masuk Residu/B3 →
          </div>
        )}
        {isDown && (
          <div className="swipe-direction-badge badge-daur-ulang">
            ↓ Masuk Daur Ulang
          </div>
        )}

        {/* Item Icon Illustration Box */}
        <div className="card-illustration-box">
          <div className="card-icon-circle">
            <ItemIcon name={item.icon} size={64} className="card-item-svg" />
          </div>
        </div>

        {/* Item Info */}
        <div className="card-info">
          <h3 className="card-item-name">{item.name}</h3>
          <p className="card-item-clue">{item.clue}</p>
        </div>

        {/* Card Footer Clue / Drag Hint */}
        <div className="card-footer-hint">
          <span className="drag-hint-text">
            👆 Geser kartu atau pilih tong di bawah
          </span>
        </div>
      </div>
    </div>
  );
}
